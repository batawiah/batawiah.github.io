(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var menu = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  var mobile = window.matchMedia('(max-width: 1000px)');
  function closeMenu(returnFocus) {
    nav.classList.remove('is-open');
    menu.setAttribute('aria-expanded', 'false');
    if (returnFocus) menu.focus();
  }
  menu.addEventListener('click', function () {
    var open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) closeMenu(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  document.addEventListener('click', function (event) {
    if (menu.getAttribute('aria-expanded') === 'true' && !event.target.closest('.header-inner')) closeMenu(false);
  });
  function respondToViewport() { if (!mobile.matches) closeMenu(false); }
  if (mobile.addEventListener) mobile.addEventListener('change', respondToViewport);
  else if (mobile.addListener) mobile.addListener(respondToViewport);

  var copyButton = document.getElementById('copy-citation');
  var feedback = document.getElementById('citation-feedback');
  var citation = 'Atawiah, B., and Sun, Z. (2026). Filtered RKDG Methods: Fourier Analysis for the Second-Order Case. Journal of Scientific Computing, 109, Article 34. https://doi.org/10.1007/s10915-026-03437-y';
  if (copyButton && feedback) {
    copyButton.hidden = false;
    function fallbackCopy() {
      var text = document.createElement('textarea');
      text.value = citation;
      text.setAttribute('readonly', '');
      text.setAttribute('aria-label', 'Publication citation');
      text.style.cssText = 'position:fixed;top:0;left:0;width:2px;height:2px;opacity:0;';
      document.body.appendChild(text);
      text.select();
      var copied = false;
      try { copied = document.execCommand('copy'); } catch (error) { copied = false; }
      text.remove();
      return copied;
    }
    copyButton.addEventListener('click', async function () {
      var copied = false;
      copyButton.disabled = true;
      feedback.textContent = '';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(citation);
          copied = true;
        } else copied = fallbackCopy();
      } catch (error) { copied = fallbackCopy(); }
      feedback.textContent = copied ? 'Citation copied.' : 'Copy unavailable. Citation: ' + citation;
      copyButton.disabled = false;
      copyButton.focus({preventScroll: true});
    });
  }

  // Keep incoming links from the former one-page site useful.
  if (location.pathname === '/' || location.pathname.endsWith('/index.html')) {
    var previousSections = {
      '#research': 'research.html#research',
      '#research-overview': 'research.html',
      '#teaching': 'teaching.html#teaching',
      '#publications': 'publications.html#publications',
      '#highlights': 'publications.html#publications',
      '#talks': 'publications.html#talks',
      '#background': 'about.html#background',
      '#education': 'about.html#education',
      '#computing': 'about.html#computing',
      '#recognition': 'about.html#recognition',
      '#contact': 'contact.html'
    };
    if (previousSections[location.hash]) location.replace(previousSections[location.hash]);
  }
}());
