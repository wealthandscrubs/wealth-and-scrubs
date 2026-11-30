const limits = { shifts: 7, purchasing: 200, packing: 200 };

export function calculateSavings({ shifts, purchasing, packing }) {
  const values = { shifts, purchasing, packing };
  for (const [key, value] of Object.entries(values)) {
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > limits[key] || Math.abs(value * 100 - Math.round(value * 100)) > 0.000001) {
      throw new RangeError(`Invalid ${key}: use 0-${limits[key]} with up to two decimal places.`);
    }
  }

  // Integer cents and hundredths of a shift avoid early rounding of annual estimates.
  const shiftHundredths = Math.round(shifts * 100);
  const purchasingCents = Math.round(purchasing * 100);
  const packingCents = Math.round(packing * 100);
  const perShift = (purchasingCents - packingCents) / 100;
  const weekly = (purchasingCents - packingCents) * shiftHundredths / 10000 || 0;
  const annual = weekly * 52;
  return {
    perShift,
    weekly,
    annual,
    monthly: annual / 12,
    annualPurchasing: purchasingCents * shiftHundredths * 52 / 10000,
    annualPacking: packingCents * shiftHundredths * 52 / 10000
  };
}

function initializeCalculator(root) {
  const form = root.querySelector("form");
  const inputs = [...form.querySelectorAll('input[type="number"]')];
  const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
  const money = (value) => currency.format(Math.abs(value) < 0.005 ? 0 : value);
  const error = root.querySelector(".night-savings__error");
  const announcement = root.querySelector("[data-announcement]");
  let announcementTimer;

  function render() {
    clearTimeout(announcementTimer);
    announcement.textContent = "";
    const values = {};
    let invalid;
    for (const input of inputs) {
      input.setCustomValidity("");
      const value = input.valueAsNumber;
      const valid = Number.isFinite(value) && input.validity.valid;
      input.setAttribute("aria-invalid", String(!valid));
      if (!valid && !invalid) invalid = input;
      values[input.name] = value;
      if (valid) form.querySelector(`[data-range="${input.name}"]`).value = input.value;
    }

    if (invalid) {
      error.textContent = `${invalid.labels[0].textContent}: enter a value from 0 to ${limits[invalid.name]} with up to two decimal places.`;
      for (const output of root.querySelectorAll("[data-result]")) output.textContent = "--";
      for (const bar of root.querySelectorAll("[data-bar]")) bar.style.width = "0%";
      root.querySelector("[data-difference]").textContent = "Update the highlighted amount to see your estimate.";
      return;
    }

    error.textContent = "";
    const result = calculateSavings(values);
    for (const [key, value] of Object.entries(result)) root.querySelector(`[data-result="${key}"]`).textContent = money(value);
    const maximum = Math.max(result.annualPurchasing, result.annualPacking, 1);
    root.querySelector('[data-bar="purchasing"]').style.width = `${result.annualPurchasing / maximum * 100}%`;
    root.querySelector('[data-bar="packing"]').style.width = `${result.annualPacking / maximum * 100}%`;
    const difference = result.perShift < 0
      ? "Packing costs more with these amounts; negative savings show the extra cost."
      : result.annual === 0 ? "There is no annual cost difference with these amounts." : "Packing costs less with these amounts.";
    root.querySelector("[data-difference]").textContent = difference;
    announcementTimer = setTimeout(() => {
      announcement.textContent = `Estimated annual savings: ${money(result.annual)}. ${difference}`;
    }, 300);
  }

  form.addEventListener("input", (event) => {
    if (event.target.matches('input[type="range"]')) form.elements.namedItem(event.target.dataset.range).value = event.target.value;
    render();
  });
  form.addEventListener("submit", (event) => { event.preventDefault(); render(); });
  form.addEventListener("reset", () => requestAnimationFrame(render));
  root.querySelector("[data-calculator-ui]").hidden = false;
  render();
}

if (typeof document !== "undefined") {
  for (const root of document.querySelectorAll("[data-night-savings]")) initializeCalculator(root);
}
