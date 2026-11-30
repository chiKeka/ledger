// Manual Cloudflare Web Analytics for the public observatory only.
// The public site identifier is not an API credential.
(() => {
  const { origin, pathname, search, hash } = window.location;
  const publicPaths = ['/', '/observatory', '/observatory.html'];
  if (origin !== 'https://ledger.brunochikeka.com' || !publicPaths.includes(pathname) ||
      search || hash || navigator.globalPrivacyControl === true ||
      navigator.doNotTrack === '1' || window.doNotTrack === '1' ||
      document.querySelector('script[data-cf-beacon]')) return;
  const beacon = document.createElement('script');
  beacon.type = 'module';
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.setAttribute('data-cf-beacon', JSON.stringify({
    token: '4ab501027c194a8495af2ab024175231',
    spa: false
  }));
  document.body.appendChild(beacon);
})();
