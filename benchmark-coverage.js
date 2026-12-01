/* The complete comparison remains available when JavaScript is disabled. */
(() => {
  const region = document.getElementById('benchmark-coverage');
  if (!region) return;

  const button = region.querySelector('#coverage-toggle');
  const label = button?.querySelector('span');
  const count = region.querySelector('#coverage-count');
  const repairNote = region.querySelector('#coverage-repair-note');
  const rows = [...region.querySelectorAll('#coverage-rows > tr')];
  if (!button || !label || !count || !rows.length) return;

  let expanded = false;
  const render = () => {
    rows.forEach(row => {
      row.hidden = !expanded && row.dataset.featured !== 'true';
    });
    const visibleCount = rows.filter(row => !row.hidden).length;
    count.textContent = expanded
      ? `${rows.length} benchmarks`
      : `${visibleCount} of ${rows.length} benchmarks`;
    label.textContent = expanded
      ? 'Show selected benchmarks'
      : `Show all ${rows.length} benchmarks`;
    button.setAttribute('aria-expanded', String(expanded));
    if (repairNote) repairNote.hidden = !expanded;
  };

  button.addEventListener('click', () => {
    expanded = !expanded;
    render();
  });
  render();
  button.hidden = false;
})();
