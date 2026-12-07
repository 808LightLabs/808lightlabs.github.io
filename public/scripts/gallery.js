document.querySelectorAll('[data-gallery]').forEach((g) => {
  const items = [...g.querySelectorAll('[data-item]')];
  const thumbs = [...g.querySelectorAll('[data-thumb]')];
  const pos = g.querySelector('[data-pos]');
  let k = 0;

  const show = (i) => {
    if (!items.length) return;
    k = (i + items.length) % items.length;
    items.forEach((el, j) => {
      el.hidden = j !== k;
      const v = el.querySelector('video');
      if (v) {
        if (j === k) v.play().catch(() => {});
        else v.pause();
      }
    });
    thumbs.forEach((t, j) => t.setAttribute('aria-pressed', String(j === k)));
    if (pos) pos.textContent = `${k + 1} / ${items.length}`;
  };

  g.querySelector('[data-prev]')?.addEventListener('click', () => show(k - 1));
  g.querySelector('[data-next]')?.addEventListener('click', () => show(k + 1));
  thumbs.forEach((t, j) => t.addEventListener('click', () => show(j)));
  if (items.length < 2) {
    g.querySelectorAll('[data-prev],[data-next],[data-thumbs]').forEach((e) => e.remove());
  }
  show(0);
});
