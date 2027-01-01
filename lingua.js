// Le pagine con due lingue: si vede quella del telefono, o quella scelta (#it, #en). Non si ricorda niente.
(() => {
  const h = document.documentElement;
  const quale = () => /^#(it|en)$/.exec(location.hash)?.[1] ?? (/^it/i.test(navigator.language || 'it') ? 'it' : 'en');
  const metti = () => {
    const l = quale();
    h.dataset.l = h.lang = l;
    document.querySelectorAll('.scelta a').forEach((a) => (a.lang === l ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    document.querySelectorAll('a[data-casa]').forEach((a) => (a.href = l === 'it' ? '/#it' : '/en/'));
    const t = document.querySelector(`section[lang=${l}]`)?.dataset.titolo;
    if (t) document.title = t;
    if (/^#(it|en)$/.test(location.hash)) scrollTo(0, 0);
  };
  h.dataset.l = quale();
  addEventListener('hashchange', metti);
  addEventListener('DOMContentLoaded', metti);
})();
