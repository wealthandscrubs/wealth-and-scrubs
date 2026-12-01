export const incomeLimits = { hourly: 10000, hours: 168, weeks: 52, expenses: 100000, tax: 100 };

export function calculateIncome(values) {
  for (const [name, maximum] of Object.entries(incomeLimits)) {
    const value = values[name];
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > maximum || Math.abs(value * 100 - Math.round(value * 100)) > 0.000001) {
      throw new RangeError(`Invalid ${name}: enter 0-${maximum} with up to two decimal places.`);
    }
  }

  // Keep the entered hundredths intact; round only when formatting currency.
  const hourlyCents = Math.round(values.hourly * 100);
  const hoursHundredths = Math.round(values.hours * 100);
  const weeksHundredths = Math.round(values.weeks * 100);
  const expenseCents = Math.round(values.expenses * 100);
  const gross = hourlyCents * hoursHundredths * weeksHundredths / 1000000;
  const expenses = expenseCents * weeksHundredths / 10000;
  const profit = gross - expenses;
  const reserve = Math.max(profit, 0) * Math.round(values.tax * 100) / 10000;
  const net = profit - reserve;
  return { gross, expenses, profit, reserve, net, monthly: net / 12, weekly: net / 52 };
}

function initializeIncomeCalculator(root) {
  const form = root.querySelector("form");
  const inputs = [...form.querySelectorAll('input[type="number"]')];
  const error = root.querySelector("#income-error");
  const announcement = root.querySelector("[data-income-announcement]");
  const interpretation = root.querySelector("[data-income-interpretation]");
  const netLabel = root.querySelector("[data-income-net-label]");
  const currency = new Intl.NumberFormat("en-US", {style: "currency", currency: "USD"});
  const money = value => currency.format(Math.abs(value) < 0.005 ? 0 : value);
  let announcementTimer;

  function render() {
    clearTimeout(announcementTimer);
    announcement.textContent = "";
    const values = {};
    let invalid;
    for (const input of inputs) {
      const value = input.valueAsNumber;
      const valid = Number.isFinite(value) && input.validity.valid;
      input.setAttribute("aria-invalid", String(!valid));
      if (!valid && !invalid) invalid = input;
      values[input.name] = value;
    }

    const resultNodes = root.querySelectorAll("[data-income-result], [data-income-chart]");
    const bars = root.querySelectorAll("[data-income-bar]");
    if (invalid) {
      error.textContent = `${invalid.labels[0].textContent}: enter 0 to ${incomeLimits[invalid.name]} with up to two decimal places.`;
      for (const output of resultNodes) output.textContent = "\u2014";
      for (const bar of bars) bar.style.width = "0%";
      netLabel.textContent = "After reserve";
      interpretation.textContent = "Complete the highlighted input to see your estimate.";
      return;
    }

    error.textContent = "";
    const result = calculateIncome(values);
    for (const output of resultNodes) {
      const key = output.dataset.incomeResult || output.dataset.incomeChart;
      output.textContent = money(result[key]);
    }
    const maximum = Math.max(result.gross, result.expenses, result.reserve, Math.abs(result.net), 1);
    for (const bar of bars) bar.style.width = `${Math.abs(result[bar.dataset.incomeBar]) / maximum * 100}%`;
    netLabel.textContent = result.net < 0 ? "Net loss" : "After reserve";
    interpretation.textContent = result.net < 0
      ? "Expenses exceed income in this estimate. The negative result is a loss; no tax reserve is set aside. The loss bar shows its size, not positive income."
      : result.net === 0 ? "No income remains after the entered expenses and reserve."
        : "An estimate after the entered expenses and reserve, not guaranteed take-home pay.";
    announcementTimer = setTimeout(() => {
      announcement.textContent = `Estimated annual net income ${money(result.net)}; average monthly ${money(result.monthly)}; average weekly ${money(result.weekly)}.${result.net < 0 ? " Expenses exceed income; no tax reserve." : ""}`;
    }, 300);
  }

  form.addEventListener("input", render);
  form.addEventListener("submit", event => {event.preventDefault(); render();});
  form.addEventListener("reset", () => requestAnimationFrame(render));
  root.querySelector("[data-income-ui]").hidden = false;
  render();
}

if (typeof document !== "undefined") {
  for (const root of document.querySelectorAll("[data-side-hustle-income]")) initializeIncomeCalculator(root);
}
