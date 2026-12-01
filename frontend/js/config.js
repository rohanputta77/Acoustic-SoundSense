/*
 * Frontend deployment settings.
 * Leave empty for local same-origin use. For a separate frontend host (such as
 * Vercel), set this to the backend's stable HTTPS origin, with no trailing slash.
 * Example: window.SOUNDSENSE_API_BASE = 'https://api.example.com';
 */
var isLocalBackend = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') && window.location.port === '3001';
window.SOUNDSENSE_API_BASE = isLocalBackend ? '' : (window.SOUNDSENSE_API_BASE || 'https://used-shared-theorem-tuesday.trycloudflare.com');

(function configureBackendRequests() {
  var base = String(window.SOUNDSENSE_API_BASE || '').replace(/\/+$/, '');
  if (!base) return;

  var browserFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    if (typeof input === 'string' && input.charAt(0) === '/' && input.indexOf('/api/') === 0) {
      input = base + input;
    }
    return browserFetch(input, init);
  };
})();
