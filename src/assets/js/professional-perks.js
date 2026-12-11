(() => {
  const root = document.querySelector('.professional-perks');
  if (!root) return;
  const header = document.querySelector('.site-header');
  if (header) {
    const updateOffset = () => root.style.setProperty('--perks-anchor-offset', `${Math.ceil(header.getBoundingClientRect().height) + 20}px`);
    updateOffset();
    new ResizeObserver(updateOffset).observe(header);
  }
  const search = root.querySelector('#perks-search');
  const cards = [...root.querySelectorAll('[data-perk]')];
  const buttons = [...root.querySelectorAll('button[data-category]')];
  let category = '';
  function filter() {
    const words = search.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    let count = 0;
    cards.forEach(card => {
      const text = card.dataset.search.toLocaleLowerCase();
      const show = (!category || card.dataset.category === category) && words.every(word => text.includes(word));
      card.hidden = !show;
      if (show) count++;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
    root.querySelector('#perks-count').textContent = `${count} verified ${count === 1 ? 'offer' : 'offers'}${category ? ` in ${category}` : ''}`;
    root.querySelector('#perks-empty').hidden = count !== 0;
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    category = category === button.dataset.category ? '' : button.dataset.category;
    filter();
  }));
  search.addEventListener('input', filter);
  root.querySelector('#perks-reset').addEventListener('click', () => { category = ''; search.value = ''; filter(); search.focus(); });
  root.querySelector('#perks-controls').hidden = false;
  root.querySelector('#perks-categories').hidden = false;
  filter();
})();
