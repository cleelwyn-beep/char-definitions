/* ==========================================================================
   Shared Base Scripts
   1. Smooth expand/collapse for <details class="box">
   2. Opening scene switcher (#openings)
   3. Music bar player (#player)
   4. Auto character count badge on index page ([data-char-count])
   ========================================================================== */

(function () {
  function init() {
    initSmoothDetails();
    initOpeningSwitcher();
    initMusicPlayer();
    initDirectoryCount();
  }

  // ----- 1. Smooth expand/collapse for <details> boxes -----
  function initSmoothDetails() {
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !Element.prototype.animate) return;

    document.querySelectorAll('details.box').forEach(function (el) {
      var summary = el.querySelector('summary');
      if (!summary) return;

      var anim = null;
      var isClosing = false;
      var isExpanding = false;

      summary.addEventListener('click', function (e) {
        e.preventDefault();
        el.style.overflow = 'hidden';
        if (isClosing || !el.open) {
          expand();
        } else if (isExpanding || el.open) {
          shrink();
        }
      });

      function expand() {
        isExpanding = true;
        var startHeight = el.getBoundingClientRect().height + 'px';
        if (anim) anim.cancel();
        el.classList.remove('closing');
        el.style.height = '';
        el.open = true;
        var endHeight = el.getBoundingClientRect().height + 'px';

        anim = el.animate({ height: [startHeight, endHeight] }, {
          duration: 360,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
        });
        anim.onfinish = function () { finish(true); };
        anim.oncancel = function () { isExpanding = false; };
      }

      function shrink() {
        isClosing = true;
        var startHeight = el.getBoundingClientRect().height + 'px';
        if (anim) anim.cancel();
        el.classList.add('closing');

        var cs = getComputedStyle(el);
        var sumCs = getComputedStyle(summary);
        var borderY = parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
        var endHeight = (summary.getBoundingClientRect().height - parseFloat(sumCs.borderBottomWidth) + borderY) + 'px';

        anim = el.animate({ height: [startHeight, endHeight] }, {
          duration: 280,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        });
        anim.onfinish = function () { finish(false); };
        anim.oncancel = function () {
          isClosing = false;
          el.classList.remove('closing');
        };
      }

      function finish(openState) {
        el.open = openState;
        anim = null;
        isClosing = false;
        isExpanding = false;
        el.style.height = '';
        el.style.overflow = '';
        el.classList.remove('closing');
      }
    });
  }

  // ----- 2. Opening switcher -----
  function initOpeningSwitcher() {
    var root = document.getElementById('openings');
    if (!root) return;

    var items = root.querySelectorAll('.opening');
    var count = document.getElementById('count');
    var prevBtn = document.getElementById('prev');
    var nextBtn = document.getElementById('next');
    var nav = root.querySelector('.nav');

    if (!items.length) {
      if (nav) nav.style.display = 'none';
      return;
    }

    var i = 0;
    function show(n) {
      i = (n + items.length) % items.length;
      items.forEach(function (el, k) {
        el.classList.toggle('show', k === i);
      });
      if (count) count.textContent = (i + 1) + ' / ' + items.length;
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { show(i - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { show(i + 1); });
    if (items.length < 2 && nav) nav.style.display = 'none';
    show(0);
  }

  // ----- 3. Music bar -----
  function initMusicPlayer() {
    var player = document.getElementById('player');
    var btn = document.getElementById('playBtn');
    var fill = document.getElementById('barFill');
    if (!player || !btn || !fill) return;

    var bar = fill.parentElement;
    var src = (player.getAttribute('data-src') || '').trim();
    var audio = null;

    function updateButtonState(isPlaying) {
      btn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
      btn.setAttribute('aria-label', isPlaying ? 'Pause music' : 'Play music');
    }

    if (src) {
      audio = new Audio(src);
      player.classList.add('real');
      audio.addEventListener('timeupdate', function () {
        if (audio.duration) {
          fill.style.width = (audio.currentTime / audio.duration * 100) + '%';
        }
      });
      audio.addEventListener('ended', function () {
        player.classList.remove('on');
        updateButtonState(false);
      });
      if (bar) {
        bar.addEventListener('click', function (e) {
          if (!audio.duration) return;
          var rect = bar.getBoundingClientRect();
          var ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
          audio.currentTime = ratio * audio.duration;
        });
      }
    }

    updateButtonState(false);

    btn.addEventListener('click', function () {
      var on = player.classList.toggle('on');
      updateButtonState(on);
      if (audio) {
        if (on) {
          var p = audio.play();
          if (p && typeof p.catch === 'function') {
            p.catch(function () {
              player.classList.remove('on');
              updateButtonState(false);
            });
          }
        } else {
          audio.pause();
        }
      }
    });
  }

  // ----- 4. Auto character counter on directory page -----
  function initDirectoryCount() {
    var badge = document.querySelector('[data-char-count]');
    if (!badge) return;
    var total = document.querySelectorAll('.char-grid .char-card').length;
    badge.textContent = total + (total === 1 ? ' Character' : ' Characters');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
