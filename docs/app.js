(function () {
  var sheet = document.getElementById('modelInfo');
  var open = document.getElementById('modelInfoBtn');
  var close = document.getElementById('modelInfoClose');
  function show() {
    sheet.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function hide() {
    sheet.hidden = true;
    document.body.style.overflow = '';
  }
  if (open && sheet) {
    open.addEventListener('click', show);
    close.addEventListener('click', hide);
    sheet.addEventListener('click', function (e) {
      if (e.target === sheet) hide();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') hide();
    });
  }

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var reveal = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (!reduce && 'IntersectionObserver' in window && reveal.length) {
    reveal.forEach(function (el) {
      el.classList.add('pre');
    });
    var io = new IntersectionObserver(
      function (rows) {
        rows.forEach(function (row) {
          if (!row.isIntersecting) return;
          row.target.classList.add('in');
          io.unobserve(row.target);
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
    );
    reveal.forEach(function (el) {
      io.observe(el);
    });
  }

  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var marks = links
    .map(function (a) {
      var target = document.querySelector(a.getAttribute('href'));
      return target ? { a: a, el: target } : null;
    })
    .filter(Boolean);
  function paintNav() {
    var line = window.innerHeight * 0.32;
    var active = null;
    marks.forEach(function (m) {
      if (m.el.getBoundingClientRect().top <= line) active = m.a;
    });
    marks.forEach(function (m) {
      m.a.classList.toggle('is-active', m.a === active);
    });
    var bar = document.getElementById('scrollBar');
    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
    }
  }
  var queued = false;
  window.addEventListener(
    'scroll',
    function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        queued = false;
        paintNav();
      });
    },
    { passive: true }
  );
  paintNav();

  var hint = document.getElementById('copyHint');
  var hintTimer = 0;
  Array.prototype.slice.call(document.querySelectorAll('.p-item')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.textContent.trim();
      var done = function () {
        btn.classList.add('copied');
        setTimeout(function () {
          btn.classList.remove('copied');
        }, 1400);
        if (hint) {
          hint.hidden = false;
          clearTimeout(hintTimer);
          hintTimer = setTimeout(function () {
            hint.hidden = true;
          }, 2600);
        }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {
          legacy(text);
          done();
        });
      } else {
        legacy(text);
        done();
      }
    });
  });
  function legacy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (e) {}
    ta.remove();
  }
})();
