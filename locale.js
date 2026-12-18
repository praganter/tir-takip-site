// Explicit locale paths must work even if the phone uses a different language.
(() => {
  const menu = document.querySelector('.language-menu');
  const links = [...menu.querySelectorAll('a[hreflang]')];
  const url = new URL(location.href);
  const params = new URLSearchParams(url.search);
  const requested = params.get('lang');
  params.delete('lang');
  for (const link of links) {
    const next = new URL(link.href);
    next.search = params;
    // / doubles as the default entry point. Make a deliberate Turkish choice
    // unambiguous in shared links and browsers that block local storage.
    if (link.hreflang === 'tr') next.searchParams.set('lang', 'tr');
    next.hash = url.hash;
    link.href = next.href;
  }
  if (url.pathname === '/' && !/bot|crawl|spider/i.test(navigator.userAgent)) {
    let saved;
    try { saved = localStorage.getItem('siteLocale') || localStorage.getItem('lang'); } catch {}
    const preferences = [requested, saved, ...(navigator.languages || [navigator.language]), 'en'];
    for (const language of preferences) {
      const code = language?.toLowerCase().split('-')[0];
      const preferred = links.find(link => link.hreflang === code);
      if (!preferred) continue;
      if (code !== 'tr') location.replace(preferred.href);
      break;
    }
  }
  menu.addEventListener('click', event => {
    const link = event.target.closest('a[hreflang]');
    if (!link) return;
    try { localStorage.setItem('siteLocale', link.hreflang); } catch {}
    menu.open = false;
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary').focus();
  });
  // Campaign codes stay on this site. No third-party requests or tracking.
  for (const link of document.querySelectorAll('a[href^="/campaign/"]')) {
    const target = new URL(link.href);
    for (const [key, value] of params) {
      if (/^utm_(source|medium|campaign|content|term)$/.test(key)) target.searchParams.set(key, value);
    }
    link.href = target.href;
  }
})();
