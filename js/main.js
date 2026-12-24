document.addEventListener('DOMContentLoaded', function () {
  var hamburger = document.getElementById('hamburgerBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  var closeBtn = document.getElementById('mmClose');

  function openMenu() {
    mobileMenu.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Close menu');
    document.documentElement.style.overflow = 'hidden';
  }
  function closeMenu() {
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open menu');
    document.documentElement.style.overflow = '';
  }
  if (hamburger) { hamburger.addEventListener('click', openMenu); }
  if (closeBtn) { closeBtn.addEventListener('click', closeMenu); }
  if (hamburger && mobileMenu) {
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && mobileMenu.classList.contains('open')) closeMenu();
    });
  }

  var faqItems = document.querySelectorAll('.faq-list [data-faq]');
  faqItems.forEach(function (item) {
    var q = item.querySelector('b');
    var a = item.querySelector('p');
    if (!q || !a) { return; }
    q.style.cursor = 'pointer';
  });
});

/* Mobile navigation focus; menu visibility and click handlers remain site-owned. */
(function () {
  function wireMenuFocus() {
    var trigger = document.querySelector("#hamburgerBtn");
    var drawer = document.querySelector("#mobileMenu");
    var close = document.querySelector("#mmClose");
    if (!trigger || !drawer || !close || !trigger.hasAttribute('data-menu-2a')) return;
    var on = false;
    function apply() {
      var open = trigger.getAttribute('aria-expanded') === 'true';
      drawer.inert = !open;
      if (open !== on) {
        if (open) close.focus({preventScroll:true});
        else if (trigger.getClientRects().length) trigger.focus({preventScroll:true});
        on = open;
      }
    }
    apply();
    new MutationObserver(apply).observe(trigger, {attributes:true,attributeFilter:['aria-expanded']});
    document.addEventListener('keydown', function (event) {
      if (!on || event.key !== 'Tab') return;
      var links = Array.from(drawer.querySelectorAll('a[href],button:not([disabled]),[tabindex="0"]')).filter(function (node) {
        return node.getClientRects().length && getComputedStyle(node).visibility !== 'hidden';
      });
      if (!links.length) return;
      var first = links[0], last = links[links.length-1], active = document.activeElement;
      if (event.shiftKey && (active === first || !drawer.contains(active))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (active === last || !drawer.contains(active))) { event.preventDefault(); first.focus(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireMenuFocus);
  else wireMenuFocus();
})();
