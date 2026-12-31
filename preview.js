/* Only for the preview copy. It marks every page as a preview and reads the current information from the official site. */
(() => {
  const OFFICIAL = 'https://gbdma-gb.github.io/';
  const real = window.fetch.bind(window);
  window.fetch = (u, o) => real(typeof u === 'string' && /^(data|ur)\.json/.test(u) ? OFFICIAL + u : u, o);

  const css = document.createElement('style');
  css.textContent = `
#pv { position: sticky; top: 0; z-index: 50; display: flex; flex-wrap: wrap; justify-content: center; gap: 2px 18px; padding: 9px 14px; background: #ffc533; color: #1b1300; font: 600 15px/1.35 system-ui, sans-serif; text-align: center; direction: ltr; }
#pv a { color: #1b1300; font-weight: 700; }
.nav { top: var(--pv, 40px) !important; }
.room { height: calc(100dvh - 167px - var(--pv, 40px)) !important; }
@media (max-width: 900px) { .room { height: auto !important; } .mapw { height: calc(100dvh - 229px - var(--tabs) - var(--pv, 40px)) !important; } }`;
  document.head.append(css);

  addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('div');
    b.id = 'pv';
    b.dataset.en = '';
    b.setAttribute('role', 'note');
    b.innerHTML = `<span data-en>Preview only. This is not the official website.</span><span data-en lang="ur" dir="rtl">یہ صرف نمونہ ہے، سرکاری ویب سائٹ نہیں۔</span><a data-en href="${OFFICIAL}">Go to the official website</a>`;
    document.body.prepend(b);
    new ResizeObserver(() => document.documentElement.style.setProperty('--pv', b.offsetHeight + 'px')).observe(b);
    const mark = () => { if (!document.title.startsWith('Preview')) document.title = 'Preview: ' + document.title; };
    mark();
    new MutationObserver(mark).observe(document.querySelector('title'), { childList: true });
  });
})();
