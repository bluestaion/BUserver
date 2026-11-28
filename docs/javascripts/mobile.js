(function () {
  function initMobileEnhancements() {
    // 1. Server IP One-Tap Copy Button
    document.querySelectorAll('[data-copy-ip]').forEach(function (btn) {
      if (btn.dataset.bound === '1') return;
      btn.dataset.bound = '1';

      btn.addEventListener('click', function () {
        var ip = btn.getAttribute('data-copy-ip') || 'buserver.mcv.kr';
        var hint = btn.querySelector('.bu-ip-hint');
        var originalText = hint ? hint.textContent : '복사';

        function showCopied() {
          btn.classList.add('is-copied');
          if (hint) hint.textContent = '복사됨!';
          clearTimeout(btn._copyTimer);
          btn._copyTimer = setTimeout(function () {
            btn.classList.remove('is-copied');
            if (hint) hint.textContent = originalText;
          }, 1800);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(ip).then(showCopied).catch(fallbackCopy);
        } else {
          fallbackCopy();
        }

        function fallbackCopy() {
          var ta = document.createElement('textarea');
          ta.value = ip;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(ta);
          showCopied();
        }
      });
    });

    // 2. Detect Wide Tables & Add Sticky 1st Column + Mobile Swipe Hint
    function updateWideTables() {
      var isMobile = window.innerWidth <= 768;
      document.querySelectorAll('.md-typeset__scrollwrap').forEach(function (wrap) {
        var table = wrap.querySelector('table');
        if (!table) return;

        var colCount = table.querySelectorAll('thead th').length;
        var overflows = wrap.scrollWidth > wrap.clientWidth + 6;

        // Apply sticky 1st column only when table actually overflows on mobile & has 4+ columns
        if (isMobile && overflows && colCount >= 4) {
          wrap.classList.add('bu-table-wide');
        } else {
          wrap.classList.remove('bu-table-wide');
        }

        // Manage subtle scroll hint pill above overflowing tables
        var prev = wrap.previousElementSibling;
        var hint = (prev && prev.classList.contains('bu-scroll-hint')) ? prev : null;

        if (isMobile && overflows) {
          if (!hint) {
            hint = document.createElement('div');
            hint.className = 'bu-scroll-hint';
            hint.textContent = '← 좌우로 밀어 표 전체 보기 →';
            wrap.parentNode.insertBefore(hint, wrap);

            wrap.addEventListener('scroll', function () {
              if (wrap.scrollLeft > 12) {
                hint.classList.add('is-scrolled');
              } else {
                hint.classList.remove('is-scrolled');
              }
            }, { passive: true });
          }
          hint.classList.add('is-visible');
        } else if (hint) {
          hint.classList.remove('is-visible');
        }
      });
    }

    updateWideTables();

    // Re-evaluate when switching tabs or resizing/rotating phone
    document.querySelectorAll('.tabbed-set > input').forEach(function (input) {
      if (input.dataset.mobileTabBound === '1') return;
      input.dataset.mobileTabBound = '1';
      input.addEventListener('change', function () {
        requestAnimationFrame(updateWideTables);
      });
    });

    if (!window._buResizeBound) {
      window._buResizeBound = true;
      var resizeTimer;
      window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(updateWideTables, 150);
      });
    }
  }

  // Compatible with MkDocs Material instant navigation (document$) and standard load
  if (typeof document$ !== 'undefined' && document$.subscribe) {
    document$.subscribe(initMobileEnhancements);
  } else {
    document.addEventListener('DOMContentLoaded', initMobileEnhancements);
  }
})();
