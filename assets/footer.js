'use strict';
(() => {
  const footer = document.getElementById('site-footer');
  if (!footer) return;
  const behavior = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const top = () => window.scrollTo({top: 0, behavior: behavior()});

  function contact() {
    const home = document.getElementById('home');
    if (!home.classList.contains('active')) window.switchTab('home');
    history.replaceState(null, '', '#contact');
    document.getElementById('contact').scrollIntoView({block: 'start', behavior: behavior()});
  }

  footer.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.hasAttribute('data-footer-contact')) {
      event.preventDefault();
      contact();
    } else if (link.hasAttribute('data-footer-top')) {
      event.preventDefault();
      top();
    } else if (link.dataset.footerCourse) {
      event.preventDefault();
      window.switchTab('intro');
      window.switchCourseTab(link.dataset.footerCourse);
      top();
    } else if (link.dataset.footerTab) {
      event.preventDefault();
      window.switchTab(link.dataset.footerTab);
      top();
    }
  });

  function scrollToAnchor() {
    if (location.hash === '#site-footer') footer.scrollIntoView({block: 'start'});
    if (location.hash === '#contact') contact();
  }

  function ready() {
    footer.querySelector('[data-footer-year]').textContent = new Date().getFullYear();
    scrollToAnchor();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready, {once: true});
  else ready();
  window.addEventListener('load', scrollToAnchor, {once: true});
  window.addEventListener('hashchange', scrollToAnchor);
})();
