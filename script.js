// Edu Partners — landing page interactions

document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Sticky mobile CTA — show once the hero (with the main price ticket) scrolls out of view
  var hero = document.querySelector('.hero');
  var stickyCta = document.getElementById('stickyCta');
  if (hero && stickyCta && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        stickyCta.classList.toggle('is-visible', !entry.isIntersecting);
      });
    }, { threshold: 0 });
    observer.observe(hero);
  }

  // Only one item open at a time within each accordion (syllabus and the
  // competencies list are independent groups, so opening one doesn't
  // collapse the other).
  document.querySelectorAll('.course-index').forEach(function (group) {
    var items = group.querySelectorAll('.course-index__item');
    items.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (item.open) {
          items.forEach(function (other) {
            if (other !== item) other.open = false;
          });
        }
      });
    });
  });

  // Registration form — submitted entirely from JS via fetch (no page reload).
  // A static page can't send e-mail by itself (browsers have no mail API), so
  // the JS posts to FormSubmit's AJAX endpoint, which relays it to
  // micek.michal@seznam.cz and returns JSON we can react to right here.
  var form = document.getElementById('regForm');
  if (form) {
    var statusEl = document.getElementById('regFormStatus');
    var btn = form.querySelector('button[type="submit"]');
    var ajaxEndpoint = form.getAttribute('data-ajax-endpoint');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (btn) {
        btn.textContent = 'Odesílám…';
        btn.disabled = true;
      }
      if (statusEl) {
        statusEl.textContent = '';
        statusEl.classList.remove('is-success', 'is-error');
      }

      var data = new FormData(form);

      fetch(ajaxEndpoint, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: data
      })
        .then(function (res) {
          if (!res.ok) { throw new Error('Odeslání se nezdařilo.'); }
          return res.json();
        })
        .then(function () {
          form.reset();
          if (btn) { btn.textContent = 'Odesláno ✓'; }
          if (statusEl) {
            statusEl.textContent = 'Děkujeme! Ozveme se vám do 24 hodin.';
            statusEl.classList.add('is-success');
          }
        })
        .catch(function () {
          if (btn) { btn.textContent = 'Odeslat'; btn.disabled = false; }
          if (statusEl) {
            statusEl.textContent = 'Něco se nepovedlo. Zkuste to prosím znovu, nebo nám napište na podpora@edu-partners.cz.';
            statusEl.classList.add('is-error');
          }
        });
    });
  }
});
