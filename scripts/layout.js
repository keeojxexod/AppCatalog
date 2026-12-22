/**
 * AppCatalog - Global Layout Scripts (Theme Toggle, Mobile Nav, Admin Link)
 */
(function () {
  // Site base path (e.g. /AppCatalog) from the app-base meta tag injected by the layout
  const BASE = (document.querySelector('meta[name="app-base"]')?.content || '/').replace(/\/+$/, '');
  const withBase = (p) => (p.startsWith('/') ? BASE + p : p);
  const homePath = BASE + '/';
  function updateThemeUI(isDark) {
    const mobileLabel = document.getElementById('mobile-theme-label');
    if (mobileLabel) {
      mobileLabel.textContent = isDark ? 'Light theme' : 'Dark theme';
    }
  }

  function setupThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle-btn');
    const mobileToggleBtn = document.getElementById('mobile-theme-toggle-btn');

    const handleToggle = () => {
      const isDark = document.documentElement.classList.contains('dark');
      if (isDark) {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
        updateThemeUI(false);
      } else {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
        updateThemeUI(true);
      }
    };

    if (toggleBtn) {
      toggleBtn.onclick = handleToggle;
    }
    if (mobileToggleBtn) {
      mobileToggleBtn.onclick = (e) => {
        e.stopPropagation();
        handleToggle();
        const menu = document.getElementById('mobile-nav-dropdown-menu');
        const menuBtn = document.getElementById('mobile-nav-dropdown-btn');
        if (menu) menu.classList.add('hidden');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
      };
    }

    const isCurrentlyDark = document.documentElement.classList.contains('dark');
    updateThemeUI(isCurrentlyDark);
  }

  function setupMobileNav() {
    const btn = document.getElementById('mobile-nav-dropdown-btn');
    const menu = document.getElementById('mobile-nav-dropdown-menu');
    if (!btn || !menu) return;

    btn.onclick = (e) => {
      e.stopPropagation();
      const isHidden = menu.classList.contains('hidden');
      if (isHidden) {
        menu.classList.remove('hidden');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        menu.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
      }
    };

    document.addEventListener('click', (e) => {
      if (!btn.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function checkAdmin() {
    const host = window.location.hostname;
    if (host === '127.0.0.1' || host === 'localhost' || host === '::1') {
      const link = document.getElementById('header-admin-link');
      if (link) link.classList.remove('hidden');
    }
  }

  function setupGlobalFiltersButton() {
    const mobileMenuBtn = document.getElementById('global-mobile-menu-btn');
    const resultsGrid = document.getElementById('results-grid');
    if (!mobileMenuBtn || resultsGrid) return;

    const sidebar = document.getElementById('catalog-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const closeBtn = document.getElementById('close-sidebar-btn');
    if (!sidebar) return;

    const scrollLock = window.AppCatalogScrollLock;

    const openDrawer = () => {
      sidebar.classList.remove('-translate-x-full', 'invisible', 'pointer-events-none');
      if (backdrop) backdrop.classList.remove('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
      if (scrollLock) scrollLock.lock();
    };

    const closeDrawer = () => {
      sidebar.classList.add('-translate-x-full', 'invisible', 'pointer-events-none');
      if (backdrop) backdrop.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      if (scrollLock) scrollLock.unlock();
    };

    const toggleDrawer = () => {
      const isOpen = !sidebar.classList.contains('-translate-x-full');
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    };

    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileMenuBtn.onclick = toggleDrawer;
    if (closeBtn) closeBtn.onclick = closeDrawer;
    if (backdrop) backdrop.onclick = closeDrawer;

    // Escape key to close drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const isOpen = !sidebar.classList.contains('-translate-x-full');
        if (isOpen) {
          closeDrawer();
        }
      }
    });

    // Force-close drawer on breakpoint change (lg = 1024px)
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleBreakpointChange = (e) => {
      if (e.matches) {
        const isOpen = !sidebar.classList.contains('-translate-x-full');
        if (isOpen) {
          closeDrawer();
        }
      }
    };
    if (mq.addEventListener) {
      mq.addEventListener('change', handleBreakpointChange);
    } else if (mq.addListener) {
      mq.addListener(handleBreakpointChange);
    }

    // Navigate to catalog only when user actually chooses a filter
    const navigateWithParam = (key, val) => {
      const params = new URLSearchParams();
      if (val) params.set(key, val);
      window.location.href = withBase(`/catalog/?${params.toString()}`);
    };

    const searchInput = sidebar.querySelector('#catalog-search-input');
    if (searchInput) {
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && searchInput.value.trim()) {
          navigateWithParam('q', searchInput.value.trim());
        }
      });
    }

    sidebar.querySelectorAll('.category-checkbox').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.dataset.category) navigateWithParam('category', cb.dataset.category);
      });
    });

    const pricingBtn = sidebar.querySelector('#pricing-dropdown-btn');
    const pricingMenu = sidebar.querySelector('#pricing-dropdown-menu');
    if (pricingBtn && pricingMenu) {
      pricingBtn.onclick = (e) => {
        e.stopPropagation();
        pricingMenu.classList.toggle('hidden');
      };
      pricingMenu.querySelectorAll('.custom-dropdown-item').forEach((item) => {
        item.addEventListener('click', () => {
          const val = item.dataset.value;
          if (val && val !== 'all') {
            navigateWithParam('pricing', val);
          } else {
            pricingMenu.classList.add('hidden');
          }
        });
      });
    }

    sidebar.querySelectorAll('.platform-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (chip.dataset.platform) navigateWithParam('platforms', chip.dataset.platform);
      });
    });

    sidebar.querySelectorAll('.storage-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (chip.dataset.storage) navigateWithParam('storage', chip.dataset.storage);
      });
    });

    sidebar.querySelectorAll('.feature-checkbox').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.dataset.feature) navigateWithParam(cb.dataset.feature, 'true');
      });
    });
  }

  function initLayout() {
    setupThemeToggle();
    setupMobileNav();
    setupGlobalFiltersButton();
    checkAdmin();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLayout);
  } else {
    initLayout();
  }
  document.addEventListener('astro:page-load', initLayout);
})();
