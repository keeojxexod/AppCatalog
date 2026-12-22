/**
 * AppCatalog - Interactive Client Filter Engine
 * Self-contained, zero-dependency client script.
 */
(function () {
  // Site base path (e.g. /AppCatalog) from the app-base meta tag injected by the layout
  const BASE = (document.querySelector('meta[name="app-base"]')?.content || '/').replace(/\/+$/, '');
  const withBase = (p) => (p.startsWith('/') ? BASE + p : p);
  const homePath = BASE + '/';
  const CATEGORY_MAP = {
    'tasks': 'Tasks',
    'projects': 'Projects',
    'notes': 'Notes',
    'knowledge-base': 'Knowledge Base',
    'journaling': 'Journaling',
    'planning': 'Planning',
    'calendar': 'Calendar',
    'habits': 'Habits',
    'tracking': 'Tracking',
    'bookmarks': 'Bookmarks',
    'reading': 'Reading',
    'research': 'Research',
    'mind-mapping': 'Mind Mapping',
    'whiteboard': 'Whiteboard',
    'databases': 'Databases',
    'spreadsheets': 'Spreadsheets',
    'collaboration': 'Collaboration',
    'automation': 'Automation',
  };

  function getCategoryLabel(id) {
    if (!id) return '';
    const clean = id.toLowerCase().trim();
    if (CATEGORY_MAP[clean]) return CATEGORY_MAP[clean];
    return clean.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function initCatalog() {
    const homeView = document.getElementById('home-view');
    const resultsView = document.getElementById('results-view');
    const resultsGrid = document.getElementById('results-grid');
    const resultsCount = document.getElementById('results-count');
    const noResultsBox = document.getElementById('no-results-box');
    const activeTagsBar = document.getElementById('active-tags-bar');
    const activeFilterChipsList = document.getElementById('active-filter-chips-list');
    const popularTagsBar = document.getElementById('popular-tags-bar');
    const popularTagsList = document.getElementById('popular-tags-list');

    if (!resultsGrid) return;
    const cards = Array.from(resultsGrid.querySelectorAll('.result-app-card'));

    // Controls
    const searchInput = document.getElementById('catalog-search-input');
    const searchClearBtn = document.getElementById('search-clear-btn');
    const categoryCheckboxes = document.querySelectorAll('.category-checkbox');
    const platformChips = document.querySelectorAll('.platform-chip');
    const storageChips = document.querySelectorAll('.storage-chip');
    const featureCheckboxes = document.querySelectorAll('.feature-checkbox');

    // Hidden dropdown inputs
    const pricingHiddenInput = document.getElementById('filter-pricing');
    const sortHiddenInput = document.getElementById('results-sort');

    // Reset buttons
    const sidebarResetBtn = document.getElementById('sidebar-reset-btn');
    const clearResultsFiltersBtn = document.getElementById('clear-results-filters-btn');
    const emptyResetFiltersBtn = document.getElementById('empty-reset-filters-btn');
    const homeViewAllBtn = document.getElementById('home-view-all-btn');
    const headerLogoLink = document.getElementById('header-logo-link');
    const headerHomeLink = document.getElementById('header-home-link');

    // Mobile drawer
    const mobileMenuBtn = document.getElementById('global-mobile-menu-btn');
    const headerFilterCount = document.getElementById('header-filter-count');
    const closeSidebarBtn = document.getElementById('close-sidebar-btn');
    const catalogSidebar = document.getElementById('catalog-sidebar');
    const sidebarBackdrop = document.getElementById('sidebar-backdrop');

    // Category cards on home view
    const homeCategoryTriggers = document.querySelectorAll('.home-category-trigger');

    let isExplicitExploreMode = false;
    const state = {
      query: '',
      selectedTags: new Set(),
      selectedCategories: new Set(),
      pricing: 'all',
      selectedStorage: new Set(),
      selectedPlatforms: new Set(),
      features: {
        offline: false,
        opensource: false,
        ai: false,
      },
      sort: 'featured',
    };

    function isAnyFilterActive() {
      return (
        isExplicitExploreMode ||
        !!state.query ||
        state.selectedTags.size > 0 ||
        state.selectedCategories.size > 0 ||
        state.pricing !== 'all' ||
        state.selectedStorage.size > 0 ||
        state.selectedPlatforms.size > 0 ||
        Object.values(state.features).some(Boolean)
      );
    }

    function countActiveFilterItems() {
      let count = 0;
      if (state.query) count++;
      count += state.selectedTags.size;
      count += state.selectedCategories.size;
      if (state.pricing !== 'all') count++;
      count += state.selectedStorage.size;
      count += state.selectedPlatforms.size;
      count += Object.values(state.features).filter(Boolean).length;
      return count;
    }

    function updateUrlParams() {
      const params = new URLSearchParams();
      if (state.query) params.set('q', state.query);
      if (state.selectedTags.size > 0) {
        params.set('tag', Array.from(state.selectedTags).join(','));
      }
      if (state.selectedCategories.size > 0) {
        params.set('category', Array.from(state.selectedCategories).join(','));
      }
      if (state.pricing !== 'all') params.set('pricing', state.pricing);
      if (state.selectedStorage.size > 0) {
        params.set('storage', Array.from(state.selectedStorage).join(','));
      }
      if (state.selectedPlatforms.size > 0) {
        params.set('platforms', Array.from(state.selectedPlatforms).join(','));
      }
      for (const [feat, active] of Object.entries(state.features)) {
        if (active) params.set(feat, 'true');
      }
      if (state.sort !== 'featured') params.set('sort', state.sort);

      const qs = params.toString();
      const newUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
      window.history.replaceState({}, '', newUrl);
    }

    function parseUrlParams() {
      const params = new URLSearchParams(window.location.search);
      let foundAny = false;

      const q = params.get('q');
      if (q) {
        state.query = q.trim().toLowerCase();
        if (searchInput) searchInput.value = q;
        foundAny = true;
      }

      const tagParam = params.get('tag');
      if (tagParam) {
        const tagList = tagParam.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean);
        state.selectedTags = new Set(tagList);
        foundAny = true;
      }

      const catParam = params.get('category');
      if (catParam) {
        const catList = catParam.split(',').map((c) => c.trim().toLowerCase()).filter(Boolean);
        state.selectedCategories = new Set(catList);
        foundAny = true;
      }

      const pricing = params.get('pricing');
      if (pricing && ['free', 'freemium', 'paid'].includes(pricing)) {
        state.pricing = pricing;
        if (pricingHiddenInput) pricingHiddenInput.value = pricing;
        updateCustomDropdownUI('pricing', pricing);
        foundAny = true;
      }

      const storageParam = params.get('storage');
      if (storageParam) {
        const stList = storageParam.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
        state.selectedStorage = new Set(stList);
        foundAny = true;
      }

      const plats = params.get('platforms');
      if (plats) {
        plats.split(',').forEach((p) => state.selectedPlatforms.add(p.trim().toLowerCase()));
        foundAny = true;
      }

      const featureKeys = ['offline', 'opensource', 'ai'];
      for (const fk of featureKeys) {
        if (params.get(fk) === 'true') {
          state.features[fk] = true;
          foundAny = true;
        }
      }

      const sortParam = params.get('sort');
      if (sortParam && ['featured', 'date-desc', 'title-asc', 'title-desc'].includes(sortParam)) {
        state.sort = sortParam;
        if (sortHiddenInput) sortHiddenInput.value = sortParam;
        updateCustomDropdownUI('sort', sortParam);
      }

      if (foundAny) {
        isExplicitExploreMode = true;
      }
    }

    function setupCustomDropdowns() {
      const dropdownConfigs = [
        {
          id: 'pricing',
          btnId: 'pricing-dropdown-btn',
          menuId: 'pricing-dropdown-menu',
          labelId: 'pricing-dropdown-label',
          hiddenInputId: 'filter-pricing',
          onChange: (val) => {
            state.pricing = val;
            applyFilters();
          },
        },
        {
          id: 'sort',
          btnId: 'sort-dropdown-btn',
          menuId: 'sort-dropdown-menu',
          labelId: 'sort-dropdown-label',
          hiddenInputId: 'results-sort',
          onChange: (val) => {
            state.sort = val;
            applyFilters();
          },
        },
      ];

      dropdownConfigs.forEach((cfg) => {
        const btn = document.getElementById(cfg.btnId);
        const menu = document.getElementById(cfg.menuId);
        const hiddenInput = document.getElementById(cfg.hiddenInputId);
        if (!btn || !menu) return;

        btn.onclick = (e) => {
          e.stopPropagation();
          const isExpanded = btn.getAttribute('aria-expanded') === 'true';
          closeAllDropdowns();
          if (!isExpanded) {
            menu.classList.remove('hidden');
            btn.setAttribute('aria-expanded', 'true');
          }
        };

        const items = menu.querySelectorAll('.custom-dropdown-item');
        items.forEach((item) => {
          item.onclick = () => {
            const val = item.dataset.value || 'all';
            if (hiddenInput) hiddenInput.value = val;
            updateCustomDropdownUI(cfg.id, val);
            closeAllDropdowns();
            cfg.onChange(val);
          };
        });
      });

      document.addEventListener('click', closeAllDropdowns);
    }

    function closeAllDropdowns() {
      document.querySelectorAll('.custom-dropdown-menu').forEach((menu) => {
        menu.classList.add('hidden');
      });
      document.querySelectorAll('.custom-dropdown-trigger').forEach((btn) => {
        btn.setAttribute('aria-expanded', 'false');
      });
    }

    function updateCustomDropdownUI(dropdownId, value) {
      const menu = document.getElementById(`${dropdownId}-dropdown-menu`);
      const label = document.getElementById(`${dropdownId}-dropdown-label`);
      if (!menu || !label) return;

      const items = menu.querySelectorAll('.custom-dropdown-item');
      items.forEach((item) => {
        if (item.dataset.value === value) {
          item.classList.add('selected');
          label.textContent = item.textContent ? item.textContent.trim() : value;
        } else {
          item.classList.remove('selected');
        }
      });
    }

    function updateSidebarCheckboxes() {
      categoryCheckboxes.forEach((cb) => {
        const cat = cb.dataset.category || '';
        cb.checked = state.selectedCategories.has(cat);
      });

      platformChips.forEach((btn) => {
        const plat = btn.dataset.platform || '';
        if (state.selectedPlatforms.has(plat)) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });

      storageChips.forEach((btn) => {
        const st = btn.dataset.storage || '';
        if (state.selectedStorage.has(st)) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });

      featureCheckboxes.forEach((cb) => {
        const feat = cb.dataset.feature;
        if (feat && state.features[feat] !== undefined) {
          cb.checked = state.features[feat];
        }
      });
    }

    function applyFilters() {
      const anyActive = isAnyFilterActive();

      const isStandaloneCatalog = !homeView && Boolean(resultsView);
      if (anyActive || isStandaloneCatalog) {
        if (homeView) homeView.classList.add('hidden');
        if (resultsView) resultsView.classList.remove('hidden');
      } else {
        if (homeView) homeView.classList.remove('hidden');
        if (resultsView) resultsView.classList.add('hidden');
      }

      let visibleCount = 0;
      const matchedCards = [];

      cards.forEach((card) => {
        const cardTitle = card.dataset.title || '';
        const cardDesc = card.dataset.description || '';
        const cardCats = (card.dataset.categories || '').split(' ');
        const cardPricing = card.dataset.pricing || '';
        const cardStorage = card.dataset.storage || '';
        const cardPlatforms = card.dataset.platforms || '';
        const cardTags = (card.dataset.tags || '').toLowerCase().split(' ').filter(Boolean);
        const cardOffline = card.dataset.offline === 'true';
        const cardOpenSource = card.dataset.opensource === 'true';
        const cardAi = card.dataset.ai === 'true';

        let matchQuery = true;
        if (state.query) {
          const cleanQuery = state.query.replace(/^#/, '').trim();
          const searchable = `${cardTitle} ${cardDesc} ${cardCats.join(' ')} ${cardPlatforms} ${cardTags.join(' ')}`;
          matchQuery = searchable.includes(cleanQuery);
        }

        let matchTag = true;
        if (state.selectedTags.size > 0) {
          matchTag = Array.from(state.selectedTags).every((t) => cardTags.includes(t));
        }

        let matchCat = true;
        if (state.selectedCategories.size > 0) {
          matchCat = Array.from(state.selectedCategories).some((selCat) => cardCats.includes(selCat));
        }

        let matchPricing = true;
        if (state.pricing !== 'all') {
          matchPricing = cardPricing.toLowerCase() === state.pricing.toLowerCase();
        }

        let matchStorage = true;
        if (state.selectedStorage.size > 0) {
          const cardStorages = cardStorage.toLowerCase().split(' ').map((s) => s.trim()).filter(Boolean);
          matchStorage = Array.from(state.selectedStorage).some((st) => cardStorages.includes(st.toLowerCase()));
        }

        let matchPlatforms = true;
        if (state.selectedPlatforms.size > 0) {
          matchPlatforms = Array.from(state.selectedPlatforms).every((p) => cardPlatforms.includes(p));
        }

        let matchFeatures = true;
        if (state.features.offline && !cardOffline) matchFeatures = false;
        if (state.features.opensource && !cardOpenSource) matchFeatures = false;
        if (state.features.ai && !cardAi) matchFeatures = false;

        const isVisible = matchQuery && matchTag && matchCat && matchPricing && matchStorage && matchPlatforms && matchFeatures;

        if (isVisible) {
          card.classList.remove('hidden');
          matchedCards.push(card);
          visibleCount++;
        } else {
          card.classList.add('hidden');
        }
      });

      sortCards(matchedCards);
      matchedCards.forEach((c) => resultsGrid.appendChild(c));

      if (resultsCount) resultsCount.textContent = String(visibleCount);

      if (noResultsBox) {
        if (visibleCount === 0) {
          noResultsBox.classList.remove('hidden');
        } else {
          noResultsBox.classList.add('hidden');
        }
      }

      const activeCount = countActiveFilterItems();
      if (headerFilterCount) {
        if (activeCount > 0) {
          headerFilterCount.textContent = String(activeCount);
          headerFilterCount.classList.remove('hidden');
          headerFilterCount.classList.add('inline-flex');
        } else {
          headerFilterCount.classList.add('hidden');
          headerFilterCount.classList.remove('inline-flex');
        }
      }

      if (searchClearBtn) {
        if (state.query) {
          searchClearBtn.classList.remove('hidden');
        } else {
          searchClearBtn.classList.add('hidden');
        }
      }

      renderActiveFilterChips();
      renderPopularTags(matchedCards);
      updateSidebarCheckboxes();
      updateUrlParams();
    }

    function renderPopularTags(matchedCards) {
      if (!popularTagsBar || !popularTagsList) return;
      popularTagsList.innerHTML = '';

      if (!matchedCards || matchedCards.length === 0) {
        popularTagsBar.classList.add('hidden');
        return;
      }

      const tagCounts = new Map();
      matchedCards.forEach((card) => {
        const raw = (card.dataset.tags || '').toLowerCase().split(' ').filter(Boolean);
        const uniquePerCard = new Set(raw);
        uniquePerCard.forEach((t) => {
          tagCounts.set(t, (tagCounts.get(t) || 0) + 1);
        });
      });

      const topTags = Array.from(tagCounts.entries())
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, 10);

      if (topTags.length === 0) {
        popularTagsBar.classList.add('hidden');
        return;
      }

      popularTagsBar.classList.remove('hidden');
      topTags.forEach(([tag, count]) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isActive = state.selectedTags.has(tag);
        btn.className = `tag-pill text-xs cursor-pointer flex items-center gap-1.5 ${isActive ? 'active' : ''}`;
        btn.innerHTML = `<span>#${tag}</span><span class="opacity-60 text-xs">${count}</span>`;
        btn.addEventListener('click', () => {
          if (state.selectedTags.has(tag)) {
            state.selectedTags.delete(tag);
          } else {
            state.selectedTags.add(tag);
          }
          applyFilters();
        });
        popularTagsList.appendChild(btn);
      });
    }

    function sortCards(cardsToSort) {
      cardsToSort.sort((a, b) => {
        if (state.sort === 'featured') {
          const featA = a.dataset.featured === 'true' ? 1 : 0;
          const featB = b.dataset.featured === 'true' ? 1 : 0;
          if (featB !== featA) return featB - featA;
          const dateA = a.dataset.date || '';
          const dateB = b.dataset.date || '';
          return dateB.localeCompare(dateA) || (a.dataset.title || '').localeCompare(b.dataset.title || '');
        } else if (state.sort === 'date-desc') {
          const dateA = a.dataset.date || '';
          const dateB = b.dataset.date || '';
          return dateB.localeCompare(dateA) || (a.dataset.title || '').localeCompare(b.dataset.title || '');
        } else if (state.sort === 'title-asc') {
          return (a.dataset.title || '').localeCompare(b.dataset.title || '');
        } else if (state.sort === 'title-desc') {
          return (b.dataset.title || '').localeCompare(a.dataset.title || '');
        }
        return 0;
      });
    }

    function renderActiveFilterChips() {
      if (!activeFilterChipsList) return;
      activeFilterChipsList.innerHTML = '';
      let hasFilters = false;

      if (state.query) {
        hasFilters = true;
        addActiveChip(`Search: "${state.query}"`, () => {
          state.query = '';
          if (searchInput) searchInput.value = '';
          applyFilters();
        });
      }

      state.selectedTags.forEach((tag) => {
        hasFilters = true;
        addActiveChip(`Tag: #${tag}`, () => {
          state.selectedTags.delete(tag);
          applyFilters();
        });
      });

      state.selectedCategories.forEach((cat) => {
        hasFilters = true;
        const label = getCategoryLabel(cat);
        addActiveChip(`Category: ${label}`, () => {
          state.selectedCategories.delete(cat);
          applyFilters();
        });
      });

      if (state.pricing !== 'all') {
        hasFilters = true;
        const pricingDisplay = state.pricing.charAt(0).toUpperCase() + state.pricing.slice(1);
        addActiveChip(`Price: ${pricingDisplay}`, () => {
          state.pricing = 'all';
          if (pricingHiddenInput) pricingHiddenInput.value = 'all';
          updateCustomDropdownUI('pricing', 'all');
          applyFilters();
        });
      }

      const storageDisplayMap = {
        cloud: 'Cloud',
        local: 'Local',
        'local-first': 'Local-first',
        'self-hosted': 'Self-hosted',
        hybrid: 'Hybrid',
      };
      state.selectedStorage.forEach((st) => {
        hasFilters = true;
        const stLabel = storageDisplayMap[st.toLowerCase()] || st;
        addActiveChip(`Storage: ${stLabel}`, () => {
          state.selectedStorage.delete(st);
          applyFilters();
        });
      });

      const platformDisplayMap = {
        web: 'Web',
        windows: 'Windows',
        macos: 'macOS',
        linux: 'Linux',
        ios: 'iOS',
        android: 'Android',
      };
      state.selectedPlatforms.forEach((plat) => {
        hasFilters = true;
        const platLabel = platformDisplayMap[plat.toLowerCase()] || plat;
        addActiveChip(`Platform: ${platLabel}`, () => {
          state.selectedPlatforms.delete(plat);
          applyFilters();
        });
      });

      const featureLabels = {
        offline: 'Offline',
        opensource: 'Open Source',
        ai: 'AI',
      };
      for (const [feat, active] of Object.entries(state.features)) {
        if (active) {
          hasFilters = true;
          addActiveChip(featureLabels[feat], () => {
            state.features[feat] = false;
            applyFilters();
          });
        }
      }

      if (!hasFilters) {
        if (activeTagsBar) activeTagsBar.classList.add('hidden');
      } else {
        if (activeTagsBar) activeTagsBar.classList.remove('hidden');
      }
    }

    function addActiveChip(label, onRemove) {
      if (!activeFilterChipsList) return;
      const chip = document.createElement('span');
      chip.className =
        'active-filter-chip inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-black text-white dark:bg-slate-800 dark:text-slate-100 text-xs font-bold border-2 border-black dark:border-slate-400 shadow-[2px_2px_0px_#000000] select-none';
      chip.innerHTML = `<span>${label}</span><button type="button" class="cursor-pointer hover:text-[#c6ff00] font-black text-sm leading-none ml-0.5" aria-label="Remove filter">&times;</button>`;
      const btn = chip.querySelector('button');
      if (btn) btn.addEventListener('click', onRemove);
      activeFilterChipsList.appendChild(chip);
    }

    function resetAllFilters() {
      state.query = '';
      state.selectedTags.clear();
      if (searchInput) searchInput.value = '';
      state.selectedCategories.clear();
      state.pricing = 'all';
      if (pricingHiddenInput) pricingHiddenInput.value = 'all';
      updateCustomDropdownUI('pricing', 'all');
      state.selectedStorage.clear();
      state.selectedPlatforms.clear();
      state.features = {
        offline: false,
        opensource: false,
        ai: false,
      };
      state.sort = 'featured';
      if (sortHiddenInput) sortHiddenInput.value = 'featured';
      updateCustomDropdownUI('sort', 'featured');

      isExplicitExploreMode = false;
      applyFilters();
    }

    let searchDebounceTimer;
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = window.setTimeout(() => {
          state.query = e.target.value.trim().toLowerCase();
          applyFilters();
        }, 150);
      });
    }

    if (searchClearBtn) {
      searchClearBtn.addEventListener('click', () => {
        state.query = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        applyFilters();
      });
    }

    categoryCheckboxes.forEach((cb) => {
      cb.addEventListener('change', () => {
        const cat = cb.dataset.category;
        if (!cat) return;
        if (cb.checked) {
          state.selectedCategories.add(cat);
        } else {
          state.selectedCategories.delete(cat);
        }
        applyFilters();
      });
    });

    platformChips.forEach((btn) => {
      btn.addEventListener('click', () => {
        const plat = btn.dataset.platform;
        if (!plat) return;
        if (state.selectedPlatforms.has(plat)) {
          state.selectedPlatforms.delete(plat);
        } else {
          state.selectedPlatforms.add(plat);
        }
        applyFilters();
      });
    });

    storageChips.forEach((btn) => {
      btn.addEventListener('click', () => {
        const st = btn.dataset.storage;
        if (!st) return;
        if (state.selectedStorage.has(st)) {
          state.selectedStorage.delete(st);
        } else {
          state.selectedStorage.add(st);
        }
        applyFilters();
      });
    });

    featureCheckboxes.forEach((cb) => {
      cb.addEventListener('change', () => {
        const feat = cb.dataset.feature;
        if (feat && state.features[feat] !== undefined) {
          state.features[feat] = cb.checked;
          applyFilters();
        }
      });
    });

    homeCategoryTriggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.categoryTarget;
        if (!cat) return;
        state.selectedCategories.clear();
        state.selectedCategories.add(cat);
        isExplicitExploreMode = true;
        applyFilters();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    if (sidebarResetBtn) sidebarResetBtn.addEventListener('click', resetAllFilters);
    if (clearResultsFiltersBtn) clearResultsFiltersBtn.addEventListener('click', resetAllFilters);
    if (emptyResetFiltersBtn) emptyResetFiltersBtn.addEventListener('click', resetAllFilters);

    if (homeViewAllBtn) {
      homeViewAllBtn.addEventListener('click', () => {
        isExplicitExploreMode = true;
        applyFilters();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    if (headerLogoLink) {
      headerLogoLink.addEventListener('click', (e) => {
        if (window.location.pathname === homePath || window.location.pathname === '/') {
          e.preventDefault();
          resetAllFilters();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }

    if (headerHomeLink) {
      headerHomeLink.addEventListener('click', (e) => {
        if (window.location.pathname === homePath || window.location.pathname === '/') {
          e.preventDefault();
          resetAllFilters();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }

    const scrollLock = window.AppCatalogScrollLock;

    function openSidebar() {
      if (catalogSidebar) {
        catalogSidebar.classList.remove('-translate-x-full', 'invisible', 'pointer-events-none');
      }
      if (sidebarBackdrop) sidebarBackdrop.classList.remove('hidden');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'true');
      if (scrollLock) scrollLock.lock();
    }

    function closeSidebar() {
      if (catalogSidebar) {
        catalogSidebar.classList.add('-translate-x-full', 'invisible', 'pointer-events-none');
      }
      if (sidebarBackdrop) sidebarBackdrop.classList.add('hidden');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
      if (scrollLock) scrollLock.unlock();
    }

    function toggleSidebar() {
      const isOpen = catalogSidebar && !catalogSidebar.classList.contains('-translate-x-full');
      if (isOpen) {
        closeSidebar();
      } else {
        openSidebar();
      }
    }

    if (mobileMenuBtn) {
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileMenuBtn.addEventListener('click', toggleSidebar);
    }
    if (closeSidebarBtn) closeSidebarBtn.addEventListener('click', closeSidebar);
    if (sidebarBackdrop) sidebarBackdrop.addEventListener('click', closeSidebar);

    // Escape key to close drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const isOpen = catalogSidebar && !catalogSidebar.classList.contains('-translate-x-full');
        if (isOpen) {
          closeSidebar();
        }
      }
    });

    // Force-close drawer on breakpoint change (lg = 1024px)
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleBreakpointChange = (e) => {
      if (e.matches) {
        // Switched to desktop: force-close drawer if open
        const isOpen = catalogSidebar && !catalogSidebar.classList.contains('-translate-x-full');
        if (isOpen) {
          closeSidebar();
        }
      }
    };
    if (mq.addEventListener) {
      mq.addEventListener('change', handleBreakpointChange);
    } else if (mq.addListener) {
      mq.addListener(handleBreakpointChange);
    }

    const shouldOpenFilters = new URLSearchParams(window.location.search).get('openFilters') === '1';

    setupCustomDropdowns();
    parseUrlParams();
    applyFilters();

    if (shouldOpenFilters) {
      openSidebar();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCatalog);
  } else {
    initCatalog();
  }
  document.addEventListener('astro:page-load', initCatalog);
})();
