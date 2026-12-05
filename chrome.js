(() => {
  const R = document.documentElement, V = /^p[123]$/;
  let p = new URLSearchParams(location.search).get('p');
  try { if (V.test(p) && top === self) localStorage.p = p; if (!V.test(p)) p = localStorage.p; } catch (e) {}
  R.dataset.p = V.test(p) ? p : 'p1';
  const k = () => R.style.setProperty('--k', Math.min(R.clientWidth / 1440, 1.2));
  addEventListener('DOMContentLoaded', k);
  addEventListener('resize', k);
})();
