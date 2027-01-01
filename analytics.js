// Cloudflare's public Web Analytics site token identifies this hostname.
if (location.hostname === 'petervuu.github.io') {
  const beacon = document.createElement('script');
  beacon.type = 'module';
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.dataset.cfBeacon = JSON.stringify({ token: '52a4eeeb51814d6ba9add5c5fe9d800b' });
  document.head.append(beacon);
}
