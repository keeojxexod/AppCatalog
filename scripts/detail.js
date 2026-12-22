/**
 * AppCatalog - Application Detail Page Scripts (Lightbox Gallery, Back Link & Admin Shortcuts)
 */
(function () {
  // Site base path (e.g. /AppCatalog) from the app-base meta tag injected by the layout
  const BASE = (document.querySelector('meta[name="app-base"]')?.content || '/').replace(/\/+$/, '');
  const withBase = (p) => (p.startsWith('/') ? BASE + p : p);
  const homePath = BASE + '/';
  function initDetailPage() {
    // 1. Preserve search query for back-to-catalog link
    const backBtn = document.getElementById('back-to-catalog-link');
    if (backBtn) {
      const currentSearch = window.location.search;
      if (currentSearch) {
        backBtn.href = withBase('/' + currentSearch);
      }
      backBtn.onclick = function (e) {
        if (currentSearch) {
          e.preventDefault();
          window.location.href = withBase('/' + currentSearch);
        } else if (document.referrer && document.referrer.includes(window.location.origin)) {
          try {
            const refUrl = new URL(document.referrer);
            if ((refUrl.pathname === homePath || refUrl.pathname === '/') && refUrl.search) {
              e.preventDefault();
              window.location.href = refUrl.pathname + refUrl.search;
            }
          } catch {
            // fallback
          }
        }
      };
    }

    // 2. Admin shortcut button for localhost / 127.0.0.1
    const host = window.location.hostname;
    if (host === '127.0.0.1' || host === 'localhost' || host === '::1') {
      const editBtn = document.getElementById('admin-app-edit-btn');
      if (editBtn) {
        editBtn.classList.remove('hidden');
        editBtn.classList.add('inline-flex');
      }
    }

    // 3. Screenshot Lightbox Gallery
    const dataEl = document.getElementById('lightbox-data');
    if (!dataEl) return;

    let items = [];
    try {
      items = JSON.parse(dataEl.dataset.screenshots || '[]');
    } catch {
      items = [];
    }

    if (!items.length) return;

    let currentIndex = 0;
    const scrollLock = window.AppCatalogScrollLock;
    const lightbox = document.getElementById('lightbox');
    const backdrop = document.getElementById('lightbox-backdrop');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const imgEl = document.getElementById('lightbox-img');
    const captionEl = document.getElementById('lightbox-caption');
    const counterEl = document.getElementById('lightbox-counter');
    const origLink = document.getElementById('lightbox-orig');
    const triggers = document.querySelectorAll('.screenshot-trigger');
    const thumbBtns = document.querySelectorAll('.lightbox-thumb');

    function updateThumbnails() {
      if (!thumbBtns.length) return;
      thumbBtns.forEach((tb, i) => {
        if (i === currentIndex) {
          tb.classList.add('border-[#c6ff00]', 'ring-2', 'ring-[#c6ff00]', 'opacity-100', 'scale-105');
          tb.classList.remove('opacity-60', 'border-white/60');
        } else {
          tb.classList.remove('border-[#c6ff00]', 'ring-2', 'ring-[#c6ff00]', 'opacity-100', 'scale-105');
          tb.classList.add('opacity-60', 'border-white/60');
        }
      });
    }

    function updateView() {
      if (!imgEl || !items[currentIndex]) return;
      const current = items[currentIndex];

      imgEl.src = current.url;
      imgEl.alt = current.caption || `Screenshot ${currentIndex + 1}`;

      if (captionEl) {
        captionEl.textContent = current.caption || `Screenshot ${currentIndex + 1} of ${items.length}`;
      }
      if (counterEl) {
        counterEl.textContent = `${currentIndex + 1} / ${items.length}`;
      }
      if (origLink) {
        origLink.href = current.url;
      }

      updateThumbnails();
    }

    function open(index) {
      if (index >= 0 && index < items.length) {
        currentIndex = index;
      } else {
        currentIndex = 0;
      }

      updateView();

      if (lightbox) {
        lightbox.classList.remove('hidden');
        lightbox.classList.add('flex');
        if (scrollLock) scrollLock.lock();
      }
    }

    function close() {
      if (lightbox) {
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        if (scrollLock) scrollLock.unlock();
      }
    }

    function prev() {
      currentIndex = (currentIndex - 1 + items.length) % items.length;
      updateView();
    }

    function next() {
      currentIndex = (currentIndex + 1) % items.length;
      updateView();
    }

    // Attach click handlers to screenshot triggers
    triggers.forEach((btn) => {
      btn.onclick = function (e) {
        e.preventDefault();
        const idx = parseInt(btn.getAttribute('data-index') || '0', 10);
        open(idx);
      };
    });

    // Attach click handlers to thumbnail buttons in gallery
    thumbBtns.forEach((tb) => {
      tb.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        const idx = parseInt(tb.getAttribute('data-thumb-index') || '0', 10);
        open(idx);
      };
    });

    if (closeBtn) {
      closeBtn.onclick = function (e) {
        e.preventDefault();
        close();
      };
    }

    if (backdrop) {
      backdrop.onclick = function () {
        close();
      };
    }

    if (prevBtn) {
      prevBtn.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        prev();
      };
    }

    if (nextBtn) {
      nextBtn.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        next();
      };
    }

    // Keyboard navigation (Escape, ArrowLeft, ArrowRight)
    document.onkeydown = function (e) {
      if (!lightbox || lightbox.classList.contains('hidden')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        next();
      }
    };

    // Mobile touch swipe gestures
    let touchStartX = 0;
    let touchEndX = 0;

    if (lightbox) {
      lightbox.addEventListener(
        'touchstart',
        function (e) {
          touchStartX = e.changedTouches[0].screenX;
        },
        { passive: true }
      );

      lightbox.addEventListener(
        'touchend',
        function (e) {
          touchEndX = e.changedTouches[0].screenX;
          const diff = touchEndX - touchStartX;
          if (Math.abs(diff) > 50) {
            if (diff > 0) {
              prev(); // swipe right -> previous
            } else {
              next(); // swipe left -> next
            }
          }
        },
        { passive: true }
      );
    }
  }

  // Run on initial load and on Astro client-side navigation
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDetailPage);
  } else {
    initDetailPage();
  }
  document.addEventListener('astro:page-load', initDetailPage);
})();
