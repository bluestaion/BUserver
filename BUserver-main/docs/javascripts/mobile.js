(function () {
  var toastTimer = null;

  function showToast(msg) {
    var el = document.getElementById('bu-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'bu-toast';
      el.className = 'bu-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-show');
    }, 1800);
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      onDone();
    }
  }

  function initWikiUX() {
    // 1. Clickable Top Header Title -> Navigate Home (or Smooth Scroll Top if already Home)
    var headerTitle = document.querySelector('.md-header__title');
    if (headerTitle && headerTitle.dataset.homeBound !== '1') {
      headerTitle.dataset.homeBound = '1';
      headerTitle.setAttribute('role', 'link');
      headerTitle.setAttribute('tabindex', '0');
      headerTitle.setAttribute('title', '홈으로 이동');

      function goHome() {
        var logo = document.querySelector('.md-header__button.md-logo');
        if (!logo) return;
        var targetUrl = new URL(logo.href, window.location.href);
        var currentPath = window.location.pathname.replace(/index\.html$/, '');
        var targetPath = targetUrl.pathname.replace(/index\.html$/, '');
        if (currentPath === targetPath) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          logo.click();
        }
      }

      headerTitle.addEventListener('click', goHome);
      headerTitle.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          goHome();
        }
      });
    }

    // 2. Server IP One-Tap Copy Button (Hero)
    document.querySelectorAll('[data-copy-ip]').forEach(function (btn) {
      if (btn.dataset.bound === '1') return;
      btn.dataset.bound = '1';

      btn.addEventListener('click', function () {
        var ip = btn.getAttribute('data-copy-ip') || 'buserver.mcv.kr';
        var hint = btn.querySelector('.bu-ip-hint');
        var originalText = hint ? hint.textContent : '복사';

        copyText(ip, function () {
          btn.classList.add('is-copied');
          if (hint) hint.textContent = '복사됨!';
          showToast('서버 주소가 복사되었습니다: ' + ip);
          clearTimeout(btn._copyTimer);
          btn._copyTimer = setTimeout(function () {
            btn.classList.remove('is-copied');
            if (hint) hint.textContent = originalText;
          }, 1800);
        });
      });
    });

    // 3. Inline Commands (/명령어) & Server Address Click-to-Copy
    document.querySelectorAll('.md-typeset code').forEach(function (codeEl) {
      if (codeEl.dataset.copyBound === '1') return;
      if (codeEl.closest('pre')) return; // Skip fenced code blocks
      var raw = (codeEl.textContent || '').trim();
      var isCommand = /^\/[가-힣a-zA-Z]/.test(raw);
      var isServerIp = raw === 'buserver.mcv.kr';
      if (!isCommand && !isServerIp) return;

      codeEl.dataset.copyBound = '1';
      codeEl.classList.add('bu-copyable');
      codeEl.setAttribute('title', '클릭하여 복사');

      codeEl.addEventListener('click', function (e) {
        e.stopPropagation();
        // Strip placeholder arguments like <가격> or <닉네임> for immediate chat paste
        var toCopy = raw.replace(/\s*<[^>]+>\s*$/g, '').trim();
        copyText(toCopy, function () {
          showToast('복사됨: ' + toCopy);
        });
      });
    });

    // 4. Section Permalink (#) Click -> Copy Direct Section URL
    document.querySelectorAll('.md-typeset a.headerlink').forEach(function (anchor) {
      if (anchor.dataset.copyBound === '1') return;
      anchor.dataset.copyBound = '1';
      anchor.setAttribute('title', '이 문단 링크 복사');

      anchor.addEventListener('click', function () {
        var fullUrl = new URL(anchor.getAttribute('href'), window.location.href).href;
        copyText(fullUrl, function () {
          showToast('문단 링크가 복사되었습니다');
        });
      });
    });

    // 5. External Links Open in New Tab Automatically
    document.querySelectorAll('a[href^="http://"], a[href^="https://"]').forEach(function (link) {
      try {
        var url = new URL(link.href);
        if (url.hostname !== window.location.hostname) {
          link.setAttribute('target', '_blank');
          link.setAttribute('rel', 'noopener noreferrer');
        }
      } catch (e) {}
    });

    // 6. Detect Wide Tables & Add Sticky 1st Column + Mobile Swipe Hint
    function updateWideTables() {
      var isMobile = window.innerWidth <= 768;
      document.querySelectorAll('.md-typeset__scrollwrap').forEach(function (wrap) {
        var table = wrap.querySelector('table');
        if (!table) return;

        var colCount = table.querySelectorAll('thead th').length;
        var overflows = wrap.scrollWidth > wrap.clientWidth + 6;

        if (isMobile && overflows && colCount >= 4) {
          wrap.classList.add('bu-table-wide');
        } else {
          wrap.classList.remove('bu-table-wide');
        }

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
    document$.subscribe(initWikiUX);
  } else {
    document.addEventListener('DOMContentLoaded', initWikiUX);
  }
})();
