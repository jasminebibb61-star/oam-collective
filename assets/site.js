(() => {
  const measurementId = 'G-H4CG3962VQ';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('set', 'linker', {
    domains: ['jasminebibb.com', 'room-for-whats-next.jasmine-bibb61.chatgpt.site'],
  });
  window.gtag('js', new Date());
  window.gtag('config', measurementId);

  const googleTag = document.createElement('script');
  googleTag.async = true;
  googleTag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(googleTag);

  const button = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  if (button && nav) {
    button.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? 'Close' : 'Menu';
    });
  }
  document.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  document.addEventListener('click', (event) => {
    const target = event.target;
    const link = target instanceof Element ? target.closest('a[href*="room-for-whats-next"]') : null;
    if (!link) return;

    let placement = 'other';
    if (link.matches('.offer-banner')) placement = 'site_banner';
    else if (link.matches('.hero .button')) placement = 'women_hero';
    else if (link.matches('.step')) placement = 'women_pathway';
    else if (link.matches('.text-link')) placement = 'women_offerings';

    window.gtag('event', 'room_for_whats_next_click', {
      placement,
      link_url: link.href,
      transport_type: 'beacon',
    });
  });
})();

