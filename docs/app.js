(() => {
  const BATCH_SIZE = 120;

  const CAT_ICONS = {
    all: { family: 'SuperIcons', cp: 0xe002 },
    ui: { family: 'SuperIcons', cp: 0xe005 },
    arrows: { family: 'SuperIcons', cp: 0xe025 },
    comm: { family: 'SuperIcons', cp: 0xe00e },
    finance: { family: 'SuperIcons', cp: 0xe3f5 },
    media: { family: 'SuperIcons', cp: 0xe003 },
    files: { family: 'SuperIcons', cp: 0xe016 },
    devices: { family: 'SuperIcons', cp: 0xe004 },
    travel: { family: 'SuperIcons', cp: 0xe013 },
    users: { family: 'SuperIcons', cp: 0xe001 },
    time: { family: 'SuperIcons', cp: 0xe009 },
    health: { family: 'SuperIcons', cp: 0xe001 },
    brands: { family: 'BrandIcons', cp: 0xe3eb },
    flags: { flagCode: 'in' },
    other: { family: 'SuperIcons', cp: 0xe00b },
  };

  const PACK_LICENSES = [
    ['1', 'SuperIcons (Core)', '1.0.0', 'MIT', 'https://github.com/harshtapaniya/super_icons_plus'],
    ['2', 'Cupertino Icons', '2.0.0', 'MIT', 'https://pub.dev/packages/cupertino_icons'],
    ['3', 'Material Symbols', '0.51.0', 'Apache-2.0', 'https://fonts.google.com/icons'],
    ['4', 'Flag Icons (Flags)', '7.10.0', 'MIT', 'https://flagicons.lipis.dev/'],
    ['5', 'Bootstrap Icons', '1.13.2', 'MIT', 'https://icons.getbootstrap.com/'],
    ['6', 'BoxIcons', '2.1.4', 'MIT / SIL OFL-1.1 / CC-BY-4.0', 'https://boxicons.com/'],
    ['7', 'Clarity Icons', '1.2.4', 'MIT', 'https://clarity.design/'],
    ['8', 'Eva Icons', '1.1.3', 'MIT', 'https://akveo.github.io/eva-icons/'],
    ['9', 'Heroicons', '2.2.0', 'MIT', 'https://heroicons.com/'],
    ['10', 'Iconsax', '0.1.1', 'MIT', 'https://iconsax.io/'],
    ['11', 'Ionicons', '8.1.1', 'MIT', 'https://ionic.io/ionicons'],
    ['12', 'MingCute Icons', '2.9.72', 'Apache-2.0', 'https://www.mingcute.com/'],
    ['13', 'Lucide Icons', '1.96.0', 'ISC', 'https://lucide.dev/'],
    ['14', 'Font Awesome Free', '7.3.1', 'MIT / SIL OFL-1.1 / CC-BY-4.0', 'https://fontawesome.com/'],
    ['15', 'Tabler Icons', '3.62.0', 'MIT', 'https://tabler.io/icons'],
    ['16', 'Remix Icon', '4.9.1', 'Apache-2.0', 'https://remixicon.com/'],
    ['17', 'Phosphor Icons', '2.1.2', 'MIT', 'https://phosphoricons.com/'],
    ['18', 'Line Awesome', '2.1.0', 'MIT', 'https://icons8.com/line-awesome'],
    ['19', 'GitHub Octicons', '19.44.0', 'MIT', 'https://primer.style/octicons/'],
    ['20', 'Feather Icons', '4.29.2', 'MIT', 'https://feathericons.com/'],
    ['21', 'Ant Design Icons', '4.6.0', 'MIT', 'https://github.com/ant-design/ant-design-icons'],
    ['22', 'Brand Logos (Simple Icons)', '16.42.0', 'CC0-1.0', 'https://simpleicons.org/'],
  ];

  const state = {
    assetBase: '../assets',
    index: null,
    packShards: new Map(),
    allItems: [],
    filteredItems: [],
    renderedCount: 0,
    sidebarTab: 'categories',
    selectedPack: 'all',
    selectedCategory: 'all',
    query: '',
    iconSize: 30,
    iconColorMode: 'auto',
    darkTheme: true,
    selectedTileKey: null,
    loadedPackCount: 0,
    hasUserInteracted: false,
  };

  const els = {
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileCloseBtn: document.getElementById('mobileCloseBtn'),
    drawerBackdrop: document.getElementById('drawerBackdrop'),
    sidebar: document.getElementById('sidebar'),
    mobileCatBar: document.getElementById('mobileCatBar'),
    brandReset: document.getElementById('brandReset'),
    totalStatsLabel: document.getElementById('totalStatsLabel'),
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    kbdHint: document.getElementById('kbdHint'),
    tabCategories: document.getElementById('tabCategories'),
    tabPacks: document.getElementById('tabPacks'),
    categoryList: document.getElementById('categoryList'),
    packList: document.getElementById('packList'),
    packDropdownWrap: document.getElementById('packDropdownWrap'),
    packDropdownBtn: document.getElementById('packDropdownBtn'),
    packDropdownLabel: document.getElementById('packDropdownLabel'),
    packDropdownMenu: document.getElementById('packDropdownMenu'),
    activeHeading: document.getElementById('activeHeading'),
    resultsCountBadge: document.getElementById('resultsCountBadge'),
    clearFiltersChip: document.getElementById('clearFiltersChip'),
    sizeSlider: document.getElementById('sizeSlider'),
    sizeValue: document.getElementById('sizeValue'),
    customColorInput: document.getElementById('customColorInput'),
    customWheelSwatch: document.getElementById('customWheelSwatch'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeToggleLabel: document.getElementById('themeToggleLabel'),
    themeIconMoon: document.getElementById('themeIconMoon'),
    themeIconSun: document.getElementById('themeIconSun'),
    packSnippetBanner: document.getElementById('packSnippetBanner'),
    bannerClass: document.getElementById('bannerClass'),
    bannerDesc: document.getElementById('bannerDesc'),
    copyImportBtn: document.getElementById('copyImportBtn'),
    loadingBar: document.getElementById('loadingBar'),
    loadingFill: document.getElementById('loadingFill'),
    loadingText: document.getElementById('loadingText'),
    iconGrid: document.getElementById('iconGrid'),
    emptyState: document.getElementById('emptyState'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    loadMoreWrap: document.getElementById('loadMoreWrap'),
    loadMoreBtn: document.getElementById('loadMoreBtn'),
    inspector: document.getElementById('inspector'),
    inspectorClose: document.getElementById('inspectorClose'),
    inspectorPreview: document.getElementById('inspectorPreview'),
    ctxBtnPreview: document.getElementById('ctxBtnPreview'),
    ctxChipPreview: document.getElementById('ctxChipPreview'),
    insPack: document.getElementById('insPack'),
    insCat: document.getElementById('insCat'),
    insCodepoint: document.getElementById('insCodepoint'),
    insTitle: document.getElementById('insTitle'),
    insCopyPrimary: document.getElementById('insCopyPrimary'),
    insCopyStyled: document.getElementById('insCopyStyled'),
    insCopyExtra: document.getElementById('insCopyExtra'),
    insCodePrimary: document.getElementById('insCodePrimary'),
    insCodeStyled: document.getElementById('insCodeStyled'),
    insCodeExtra: document.getElementById('insCodeExtra'),
    licensesModal: document.getElementById('licensesModal'),
    licensesTableBody: document.getElementById('licensesTableBody'),
    closeLicensesBtn: document.getElementById('closeLicensesBtn'),
    openLicensesRailBtn: document.getElementById('openLicensesRailBtn'),
    openLicensesFooterBtn: document.getElementById('openLicensesFooterBtn'),
    openLicensesMitBtn: document.getElementById('openLicensesMitBtn'),
    toast: document.getElementById('toast'),
  };

  function resolveIconColor() {
    if (state.iconColorMode === 'auto') {
      return state.darkTheme ? '#F3F4F6' : '#111827';
    }
    return state.iconColorMode;
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2100);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('fallback');
      }
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch {}
      ta.remove();
    }
    showToast(label || `Copied: ${text}`);
  }

  async function detectAssetBase() {
    if (window.location.pathname.includes('/docs/')) return '../assets';
    try {
      const res = await fetch('./assets/fonts/SuperIcons.ttf', { method: 'HEAD' });
      if (res.ok) return './assets';
    } catch {}
    return '../assets';
  }

  function injectFontFaces(packs, assetBase) {
    const fontFamilies = new Set();
    for (const p of packs) {
      for (const fam of p.families || []) fontFamilies.add(fam);
    }
    const rules = [];
    for (const fam of fontFamilies) {
      rules.push(
        `@font-face { font-family: '${fam}'; src: url('${assetBase}/fonts/${fam}.ttf') format('truetype'); font-display: block; }`
      );
    }
    const style = document.createElement('style');
    style.textContent = rules.join('\n');
    document.head.appendChild(style);
  }

  function warmFontsForShard(shard) {
    if (!document.fonts || !shard || !shard.families) return;
    for (const fam of shard.families) {
      document.fonts.load(`30px '${fam}'`).catch(() => {});
    }
  }

  function openMobileDrawer(open) {
    els.sidebar.classList.toggle('open', open);
    els.drawerBackdrop.classList.toggle('hidden', !open);
    if (window.innerWidth <= 1024) {
      els.sidebar.setAttribute('aria-hidden', String(!open));
      els.sidebar.inert = !open;
    } else {
      els.sidebar.removeAttribute('aria-hidden');
      els.sidebar.inert = false;
    }
  }

  function toggleDropdown(force) {
    const open = force !== undefined ? force : els.packDropdownMenu.classList.contains('hidden');
    els.packDropdownMenu.classList.toggle('hidden', !open);
    els.packDropdownBtn.classList.toggle('open', open);
    els.packDropdownBtn.setAttribute('aria-expanded', String(open));
  }

  function makeCategoryMap() {
    const m = new Map();
    for (const c of state.index.categories) m.set(c.id, c);
    return m;
  }

  function setCategory(id) {
    state.hasUserInteracted = true;
    state.selectedCategory = id;
    if (id === 'flags' && state.selectedPack !== 'all' && state.selectedPack !== 'flags') {
      state.selectedPack = 'all';
    }
    openMobileDrawer(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
    rebuildSidebarAndDropdown();
    applyFilters(false);
  }

  function setPack(id) {
    state.hasUserInteracted = true;
    state.selectedPack = id;
    if (id === 'flags' && state.selectedCategory !== 'all' && state.selectedCategory !== 'flags') {
      state.selectedCategory = 'all';
    }
    toggleDropdown(false);
    openMobileDrawer(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
    rebuildSidebarAndDropdown();
    ensurePackLoaded(id).then(() => {
      const shard = state.packShards.get(id);
      if (shard) warmFontsForShard(shard);
      applyFilters(false);
    });
  }

  function switchSidebarTab(tab) {
    state.sidebarTab = tab;
    els.tabCategories.classList.toggle('active', tab === 'categories');
    els.tabPacks.classList.toggle('active', tab === 'packs');
    els.categoryList.classList.toggle('hidden', tab !== 'categories');
    els.packList.classList.toggle('hidden', tab !== 'packs');
  }

  function makeCatIconNode(id) {
    const cfg = CAT_ICONS[id] || CAT_ICONS.other;
    if (cfg.flagCode) {
      const img = document.createElement('img');
      img.src = `${state.assetBase}/flags/${cfg.flagCode}.svg`;
      img.alt = '';
      img.style.width = '16px';
      img.style.height = '12px';
      img.style.borderRadius = '2px';
      return img;
    }
    const span = document.createElement('span');
    span.className = 'nav-ico';
    span.style.fontFamily = `'${cfg.family}'`;
    span.textContent = String.fromCodePoint(cfg.cp);
    return span;
  }

  function rebuildSidebarAndDropdown() {
    if (!state.index) return;
    const total = state.index.totalAssets;

    const catFrag = document.createDocumentFragment();
    const makeCatBtn = (id, label, count) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `nav-item ${state.selectedCategory === id ? 'active' : ''}`;

      const left = document.createElement('span');
      left.className = 'nav-item-left';
      const txt = document.createElement('span');
      txt.textContent = label;
      left.append(makeCatIconNode(id), txt);

      const cnt = document.createElement('span');
      cnt.className = 'nav-count';
      cnt.textContent = count.toLocaleString();

      btn.append(left, cnt);
      btn.addEventListener('click', () => setCategory(id));
      return btn;
    };

    catFrag.appendChild(makeCatBtn('all', 'All Categories', total));
    for (const cat of state.index.categories) {
      catFrag.appendChild(makeCatBtn(cat.id, cat.name, cat.count));
    }
    els.categoryList.replaceChildren(catFrag);

    const mobFrag = document.createDocumentFragment();
    const makeMobChip = (id, label) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `m-chip ${state.selectedCategory === id ? 'active' : ''}`;
      b.textContent = label;
      b.addEventListener('click', () => setCategory(id));
      return b;
    };
    mobFrag.appendChild(makeMobChip('all', 'All'));
    for (const cat of state.index.categories) {
      mobFrag.appendChild(makeMobChip(cat.id, cat.name));
    }
    els.mobileCatBar.replaceChildren(mobFrag);

    const packFrag = document.createDocumentFragment();
    const ddFrag = document.createDocumentFragment();

    const makePackBtn = (id, label, count) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `nav-item ${state.selectedPack === id ? 'active' : ''}`;
      const left = document.createElement('span');
      left.className = 'nav-item-left';
      const txt = document.createElement('span');
      txt.textContent = label;
      left.appendChild(txt);
      const cnt = document.createElement('span');
      cnt.className = 'nav-count';
      cnt.textContent = count.toLocaleString();
      btn.append(left, cnt);
      btn.addEventListener('click', () => setPack(id));
      return btn;
    };

    const makeDdBtn = (id, label, count) => {
      const active = state.selectedPack === id;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'option';
      btn.ariaSelected = String(active);
      btn.className = `dd-item ${active ? 'active' : ''}`;
      const leftSpan = document.createElement('span');
      leftSpan.textContent = label;
      const rightSpan = document.createElement('span');
      rightSpan.className = 'dd-item-right';
      const cntSpan = document.createElement('span');
      cntSpan.textContent = count.toLocaleString();
      rightSpan.appendChild(cntSpan);
      if (active) {
        const chk = document.createElement('span');
        chk.textContent = '✓';
        rightSpan.appendChild(chk);
      }
      btn.append(leftSpan, rightSpan);
      btn.addEventListener('click', () => setPack(id));
      return btn;
    };

    packFrag.appendChild(makePackBtn('all', 'All 22 Packs', total));
    ddFrag.appendChild(makeDdBtn('all', 'All 22', total));

    let activePackLabel = 'All 22';
    for (const p of state.index.packs) {
      if (p.id === state.selectedPack) activePackLabel = p.className;
      packFrag.appendChild(makePackBtn(p.id, p.className, p.count));
      ddFrag.appendChild(makeDdBtn(p.id, p.className, p.count));
    }

    els.packList.replaceChildren(packFrag);
    els.packDropdownMenu.replaceChildren(ddFrag);
    els.packDropdownLabel.textContent = activePackLabel;
  }

  async function ensurePackLoaded(packId) {
    if (packId === 'all' || state.packShards.has(packId)) return;
    try {
      const res = await fetch(`data/packs/${packId}.json`);
      if (!res.ok) return;
      const shard = await res.json();
      ingestShard(shard);
    } catch {
      // ignore transient network errors
    }
  }

  function ingestShard(shard) {
    if (!shard || state.packShards.has(shard.id)) return;
    state.packShards.set(shard.id, shard);

    const packMeta = state.index.packs.find((p) => p.id === shard.id);
    const categories = state.index.categories;

    if (shard.type === 'flag') {
      for (const [prop, code, name, assetPath] of shard.items) {
        const searchKey = `${prop} ${code} ${name} flags flag`.toLowerCase();
        state.allItems.push({
          key: `flags:${prop}`,
          packId: 'flags',
          className: 'Flags',
          packTitle: packMeta ? packMeta.title : 'Country Flags',
          type: 'flag',
          prop,
          code,
          name,
          assetPath,
          catId: 'flags',
          catName: 'Country Flags',
          searchKey,
        });
      }
    } else {
      const fams = shard.families || [];
      for (const [prop, codepoint, famIdx, catIdx] of shard.items) {
        const cat = categories[catIdx] || categories[categories.length - 1];
        const fam = fams[famIdx] || '';
        const spaced = prop.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase();
        const searchKey = `${prop} ${spaced} ${shard.className} ${cat.name}`.toLowerCase();
        state.allItems.push({
          key: `${shard.id}:${prop}`,
          packId: shard.id,
          className: shard.className,
          packTitle: packMeta ? packMeta.title : shard.className,
          type: 'icon',
          prop,
          codepoint,
          fontFamily: fam,
          catId: cat.id,
          catName: cat.name,
          searchKey,
        });
      }
    }

    state.loadedPackCount = state.packShards.size;
    const pct = Math.round((state.loadedPackCount / state.index.packs.length) * 100);
    els.loadingFill.style.width = `${pct}%`;
    if (state.loadedPackCount >= state.index.packs.length) {
      els.loadingBar.classList.add('hidden');
    } else {
      els.loadingText.textContent = `Loading ${state.loadedPackCount} / ${state.index.packs.length} packs…`;
    }
  }

  async function loadAllPacksProgressively() {
    const priority = ['super_icons', 'brand_icons', 'flags', 'cupertino_icons_plus', 'iconsax', 'bootstrap_icons', 'eva_icons', 'lucide_icons'];
    const ordered = [
      ...priority,
      ...state.index.packs.map((p) => p.id).filter((id) => !priority.includes(id)),
    ];

    // Load SuperIcons + BrandIcons cleanly first for immediate initial paint without jank
    await Promise.all([ensurePackLoaded('super_icons'), ensurePackLoaded('brand_icons')]);
    applyFilters(false);

    // Yield smoothly between small waves so UI stays 60fps responsive (never locks main thread)
    for (let i = 2; i < ordered.length; i += 3) {
      const wave = ordered.slice(i, i + 3);
      await Promise.all(wave.map((id) => ensurePackLoaded(id)));
      const viewingSpecificPack = state.selectedPack !== 'all';
      if (viewingSpecificPack) {
        if (wave.includes(state.selectedPack)) {
          applyFilters(true);
        }
      } else if (state.query.trim() || state.selectedCategory !== 'all') {
        const prevLen = state.filteredItems.length;
        const nextResults = computeFiltered();
        state.filteredItems = nextResults;
        els.resultsCountBadge.textContent = nextResults.length.toLocaleString();
        if (state.renderedCount < BATCH_SIZE && nextResults.length > prevLen) {
          appendTiles(Math.min(BATCH_SIZE, nextResults.length));
        } else {
          updateLoadMoreLabel();
        }
      } else {
        updateHeaderCountsOnly();
      }
      await new Promise((r) => setTimeout(r, 16));
    }
    updateHeaderCountsOnly();
  }

  function updateLoadMoreLabel() {
    if (state.renderedCount < state.filteredItems.length) {
      els.loadMoreWrap.classList.remove('hidden');
      const rem = state.filteredItems.length - state.renderedCount;
      els.loadMoreBtn.textContent = `Load more (${rem.toLocaleString()} left)`;
    } else {
      els.loadMoreWrap.classList.add('hidden');
    }
  }

  function computeFiltered() {
    const q = state.query.trim().toLowerCase();
    const terms = q ? q.split(/\s+/).filter(Boolean) : [];
    const packId = state.selectedPack;
    const catId = state.selectedCategory;

    const results = [];
    for (const item of state.allItems) {
      if (packId !== 'all' && item.packId !== packId) continue;
      if (catId !== 'all' && item.catId !== catId) continue;
      if (terms.length > 0) {
        let match = true;
        for (const t of terms) {
          if (!item.searchKey.includes(t)) {
            match = false;
            break;
          }
        }
        if (!match) continue;
      }
      results.push(item);
    }
    return results;
  }

  function updateHeaderCountsOnly() {
    state.filteredItems = computeFiltered();
    els.resultsCountBadge.textContent = state.filteredItems.length.toLocaleString();
    updateLoadMoreLabel();
  }

  function applyFilters(preserveCount = false) {
    const results = computeFiltered();
    state.filteredItems = results;

    const catObj = state.selectedCategory === 'all' ? null : makeCategoryMap().get(state.selectedCategory);
    const packObj = state.selectedPack === 'all' ? null : state.index.packs.find((p) => p.id === state.selectedPack);

    if (packObj && catObj) els.activeHeading.textContent = `${packObj.className} · ${catObj.name}`;
    else if (packObj) els.activeHeading.textContent = packObj.className;
    else if (catObj) els.activeHeading.textContent = catObj.name;
    else els.activeHeading.textContent = 'All Icons & Flags';

    els.resultsCountBadge.textContent = results.length.toLocaleString();
    const hasFilter = state.selectedPack !== 'all' || state.selectedCategory !== 'all' || state.query.trim().length > 0;
    els.clearFiltersChip.classList.toggle('hidden', !hasFilter);

    if (packObj) {
      els.packSnippetBanner.classList.remove('hidden');
      els.bannerClass.textContent = packObj.className;
      els.bannerDesc.textContent = `${packObj.description} — Example: ${packObj.sample}`;
    } else {
      els.packSnippetBanner.classList.add('hidden');
    }

    if (results.length === 0) {
      els.iconGrid.replaceChildren();
      els.emptyState.classList.remove('hidden');
      els.loadMoreWrap.classList.add('hidden');
      state.renderedCount = 0;
      return;
    }

    els.emptyState.classList.add('hidden');
    const targetCount = preserveCount && state.renderedCount > BATCH_SIZE
      ? Math.min(state.renderedCount, results.length)
      : Math.min(BATCH_SIZE, results.length);

    els.iconGrid.replaceChildren();
    state.renderedCount = 0;
    appendTiles(targetCount);
  }

  function createTile(item) {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = `icon-tile ${state.selectedTileKey === item.key ? 'selected' : ''}`;
    tile.title = item.type === 'flag' ? `Flag(Flags.${item.prop})` : `Icon(${item.className}.${item.prop})`;

    const hint = document.createElement('span');
    hint.className = 'tile-copy-hint';
    hint.textContent = 'Copy';

    const box = document.createElement('div');
    box.className = 'glyph-box';

    if (item.type === 'flag') {
      const img = document.createElement('img');
      img.className = 'flag-img';
      img.loading = 'lazy';
      img.src = `${state.assetBase}/flags/${item.code}.svg`;
      img.alt = item.name;
      img.style.width = `${Math.round(state.iconSize * 1.33)}px`;
      img.style.height = `${state.iconSize}px`;
      box.appendChild(img);
    } else {
      const span = document.createElement('span');
      span.className = 'glyph';
      span.style.fontFamily = `'${item.fontFamily}'`;
      span.style.fontSize = `${state.iconSize}px`;
      span.style.color = resolveIconColor();
      span.textContent = String.fromCodePoint(item.codepoint);
      box.appendChild(span);
    }

    const nameEl = document.createElement('span');
    nameEl.className = 'tile-name';
    nameEl.textContent = item.type === 'flag' ? `${item.name} (${item.code.toUpperCase()})` : item.prop;

    const packEl = document.createElement('span');
    packEl.className = 'tile-pack';
    packEl.textContent = item.className;

    tile.append(hint, box, nameEl, packEl);

    tile.addEventListener('click', () => {
      state.selectedTileKey = item.key;
      for (const el of els.iconGrid.querySelectorAll('.icon-tile.selected')) {
        el.classList.remove('selected');
      }
      tile.classList.add('selected', 'copied');
      hint.textContent = 'Copied ✓';
      setTimeout(() => {
        tile.classList.remove('copied');
        hint.textContent = 'Copy';
      }, 900);

      const snippet = item.type === 'flag'
        ? `Flag(Flags.${item.prop}, size: ${state.iconSize})`
        : `Icon(${item.className}.${item.prop})`;
      copyText(snippet, `Copied ${snippet}`);
      openInspector(item);
    });

    return tile;
  }

  function appendTiles(upToCount) {
    const end = Math.min(upToCount, state.filteredItems.length);
    if (end <= state.renderedCount) return;

    const frag = document.createDocumentFragment();
    for (let i = state.renderedCount; i < end; i++) {
      frag.appendChild(createTile(state.filteredItems[i]));
    }
    els.iconGrid.appendChild(frag);
    state.renderedCount = end;
    updateLoadMoreLabel();
    scheduleAutoLoadCheck();
  }

  let autoLoadRaf = 0;
  function scheduleAutoLoadCheck() {
    if (autoLoadRaf) return;
    autoLoadRaf = requestAnimationFrame(() => {
      autoLoadRaf = 0;
      if (state.renderedCount <= 0 || state.renderedCount >= state.filteredItems.length) return;
      if (els.loadMoreWrap.classList.contains('hidden')) return;
      const rect = els.loadMoreWrap.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 550) {
        appendTiles(state.renderedCount + BATCH_SIZE);
      }
    });
  }

  function openInspector(item) {
    els.inspector.classList.remove('hidden');
    els.inspectorPreview.replaceChildren();

    if (item.type === 'flag') {
      const img = document.createElement('img');
      img.className = 'flag-img';
      img.src = `${state.assetBase}/flags/${item.code}.svg`;
      img.alt = item.name;
      img.style.width = '38px';
      img.style.height = '28px';
      els.inspectorPreview.appendChild(img);

      const btnImg = document.createElement('img');
      btnImg.src = `${state.assetBase}/flags/${item.code}.svg`;
      btnImg.alt = '';
      btnImg.style.width = '16px';
      btnImg.style.height = '12px';
      btnImg.style.borderRadius = '2px';
      els.ctxBtnPreview.replaceChildren(btnImg, document.createTextNode(` ${item.code.toUpperCase()}`));

      const chipImg = document.createElement('img');
      chipImg.src = `${state.assetBase}/flags/${item.code}.svg`;
      chipImg.alt = '';
      chipImg.style.width = '14px';
      chipImg.style.height = '10px';
      chipImg.style.borderRadius = '2px';
      els.ctxChipPreview.replaceChildren(chipImg, document.createTextNode(` ${item.name}`));

      els.insPack.textContent = 'Flags';
      els.insCat.textContent = 'Country Flags';
      els.insCodepoint.textContent = `ISO ${item.code.toUpperCase()}`;
      els.insTitle.textContent = `Flags.${item.prop}`;

      const primary = `Flag(Flags.${item.prop}, size: ${state.iconSize})`;
      const styled = `Flag.circle(Flags.${item.prop}, size: ${state.iconSize})`;
      const extra = `Flag.fromCode('${item.code.toUpperCase()}', size: ${state.iconSize})`;

      els.insCodePrimary.textContent = primary;
      els.insCopyPrimary.onclick = () => copyText(primary);

      els.insCodeStyled.textContent = styled;
      els.insCopyStyled.onclick = () => copyText(styled);

      els.insCopyExtra.classList.remove('hidden');
      els.insCodeExtra.textContent = extra;
      els.insCopyExtra.onclick = () => copyText(extra);
    } else {
      const ch = String.fromCodePoint(item.codepoint);
      const span = document.createElement('span');
      span.className = 'glyph';
      span.style.fontFamily = `'${item.fontFamily}'`;
      span.style.fontSize = '30px';
      span.style.color = resolveIconColor();
      span.textContent = ch;
      els.inspectorPreview.appendChild(span);

      const btnGlyph = document.createElement('span');
      btnGlyph.className = 'glyph';
      btnGlyph.style.fontFamily = `'${item.fontFamily}'`;
      btnGlyph.style.fontSize = '14px';
      btnGlyph.textContent = ch;
      els.ctxBtnPreview.replaceChildren(btnGlyph, document.createTextNode(' Continue'));

      const chipGlyph = document.createElement('span');
      chipGlyph.className = 'glyph';
      chipGlyph.style.fontFamily = `'${item.fontFamily}'`;
      chipGlyph.style.fontSize = '13px';
      chipGlyph.textContent = ch;
      els.ctxChipPreview.replaceChildren(chipGlyph, document.createTextNode(' Category'));

      els.insPack.textContent = item.className;
      els.insCat.textContent = item.catName;
      els.insCodepoint.textContent = `0x${item.codepoint.toString(16)}`;
      els.insTitle.textContent = `${item.className}.${item.prop}`;

      const primary = `Icon(${item.className}.${item.prop})`;
      const hex = resolveIconColor().replace('#', '').toUpperCase();
      const styled = `Icon(${item.className}.${item.prop}, size: ${state.iconSize}, color: Color(0xFF${hex}))`;

      els.insCodePrimary.textContent = primary;
      els.insCopyPrimary.onclick = () => copyText(primary);

      els.insCodeStyled.textContent = styled;
      els.insCopyStyled.onclick = () => copyText(styled);

      els.insCopyExtra.classList.add('hidden');
    }
  }

  function updateTileAppearance() {
    const color = resolveIconColor();
    for (const glyph of els.iconGrid.querySelectorAll('.glyph')) {
      glyph.style.fontSize = `${state.iconSize}px`;
      glyph.style.color = color;
    }
    const insGlyph = els.inspectorPreview.querySelector('.glyph');
    if (insGlyph) insGlyph.style.color = color;
    for (const img of els.iconGrid.querySelectorAll('.flag-img')) {
      img.style.width = `${Math.round(state.iconSize * 1.33)}px`;
      img.style.height = `${state.iconSize}px`;
    }
  }

  function applyTheme(isDark) {
    state.darkTheme = isDark;
    document.body.classList.toggle('dark-theme', isDark);
    els.themeToggleLabel.textContent = isDark ? 'Light' : 'Dark';
    els.themeIconMoon.classList.toggle('hidden', isDark);
    els.themeIconSun.classList.toggle('hidden', !isDark);
    try { localStorage.setItem('super_icons_theme', isDark ? 'dark' : 'light'); } catch {}
    updateTileAppearance();
  }

  function toggleLicensesModal(open) {
    if (open && !els.licensesTableBody.hasChildNodes()) {
      const frag = document.createDocumentFragment();
      for (const [num, name, ver, lic, url] of PACK_LICENSES) {
        const tr = document.createElement('tr');
        const tdNum = document.createElement('td');
        tdNum.textContent = num;
        const tdName = document.createElement('td');
        tdName.textContent = name;
        const tdVer = document.createElement('td');
        const codeEl = document.createElement('code');
        codeEl.textContent = ver;
        tdVer.appendChild(codeEl);
        const tdLic = document.createElement('td');
        tdLic.textContent = lic;
        const tdSrc = document.createElement('td');
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Source ↗';
        tdSrc.appendChild(link);
        tr.append(tdNum, tdName, tdVer, tdLic, tdSrc);
        frag.appendChild(tr);
      }
      els.licensesTableBody.replaceChildren(frag);
    }
    els.licensesModal.classList.toggle('hidden', !open);
  }

  function resetAll() {
    state.selectedPack = 'all';
    state.selectedCategory = 'all';
    state.query = '';
    els.searchInput.value = '';
    els.searchClearBtn.classList.add('hidden');
    els.kbdHint.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'auto' });
    rebuildSidebarAndDropdown();
    applyFilters(false);
  }

  function bindEvents() {
    let searchTimer = null;
    els.searchInput.addEventListener('input', () => {
      const hasVal = els.searchInput.value.length > 0;
      els.searchClearBtn.classList.toggle('hidden', !hasVal);
      els.kbdHint.classList.toggle('hidden', hasVal);

      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.query = els.searchInput.value;
        window.scrollTo({ top: 0, behavior: 'auto' });
        applyFilters(false);
      }, 110);
    });

    els.searchClearBtn.addEventListener('click', () => {
      els.searchInput.value = '';
      els.searchClearBtn.classList.add('hidden');
      els.kbdHint.classList.remove('hidden');
      state.query = '';
      applyFilters(false);
      els.searchInput.focus();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== els.searchInput) {
        e.preventDefault();
        els.searchInput.focus();
      } else if (e.key === 'Escape') {
        els.inspector.classList.add('hidden');
        openMobileDrawer(false);
        toggleDropdown(false);
        toggleLicensesModal(false);
      }
    });

    document.addEventListener('click', (e) => {
      if (!els.packDropdownWrap.contains(e.target)) {
        toggleDropdown(false);
      }
    });

    els.packDropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleDropdown();
    });

    els.mobileMenuBtn.addEventListener('click', () => openMobileDrawer(true));
    els.mobileCloseBtn.addEventListener('click', () => openMobileDrawer(false));
    els.drawerBackdrop.addEventListener('click', () => openMobileDrawer(false));

    els.brandReset.addEventListener('click', (e) => {
      e.preventDefault();
      resetAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    els.tabCategories.addEventListener('click', () => switchSidebarTab('categories'));
    els.tabPacks.addEventListener('click', () => switchSidebarTab('packs'));

    els.copyImportBtn.addEventListener('click', () =>
      copyText("import 'package:super_icons_plus/super_icons_plus.dart';", 'Copied import statement!')
    );

    els.sizeSlider.addEventListener('input', () => {
      state.iconSize = Number(els.sizeSlider.value);
      els.sizeValue.textContent = `${state.iconSize}px`;
      updateTileAppearance();
    });

    for (const sw of document.querySelectorAll('.c-dot')) {
      sw.addEventListener('click', () => {
        for (const s of document.querySelectorAll('.c-dot')) s.classList.remove('active');
        els.customColorInput.parentElement.classList.remove('active');
        sw.classList.add('active');
        state.iconColorMode = sw.dataset.color;
        updateTileAppearance();
      });
    }

    els.customColorInput.addEventListener('input', () => {
      for (const s of document.querySelectorAll('.c-dot')) s.classList.remove('active');
      els.customColorInput.parentElement.classList.add('active');
      state.iconColorMode = els.customColorInput.value;
      els.customWheelSwatch.style.background = els.customColorInput.value;
      updateTileAppearance();
    });

    els.themeToggleBtn.addEventListener('click', () => {
      applyTheme(!state.darkTheme);
    });

    els.loadMoreBtn.addEventListener('click', () => {
      appendTiles(state.renderedCount + BATCH_SIZE);
    });

    els.clearFiltersChip.addEventListener('click', resetAll);
    els.resetFiltersBtn.addEventListener('click', resetAll);
    els.inspectorClose.addEventListener('click', () => {
      els.inspector.classList.add('hidden');
      for (const el of els.iconGrid.querySelectorAll('.icon-tile.selected')) {
        el.classList.remove('selected');
      }
      state.selectedTileKey = null;
    });

    els.openLicensesRailBtn.addEventListener('click', () => toggleLicensesModal(true));
    els.openLicensesFooterBtn.addEventListener('click', () => toggleLicensesModal(true));
    els.openLicensesMitBtn.addEventListener('click', () => toggleLicensesModal(true));
    els.closeLicensesBtn.addEventListener('click', () => toggleLicensesModal(false));
    els.licensesModal.addEventListener('click', (e) => {
      if (e.target === els.licensesModal) toggleLicensesModal(false);
    });

    window.addEventListener('scroll', scheduleAutoLoadCheck, { passive: true });
    window.addEventListener('resize', scheduleAutoLoadCheck, { passive: true });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024) {
        els.sidebar.removeAttribute('aria-hidden');
        els.sidebar.inert = false;
      }
    }, { passive: true });

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          scheduleAutoLoadCheck();
        }
      }, { rootMargin: '500px' });
      obs.observe(els.loadMoreWrap);
    }
  }

  async function init() {
    bindEvents();
    try {
      const saved = localStorage.getItem('super_icons_theme');
      applyTheme(saved !== 'light');
    } catch {
      applyTheme(true);
    }
    state.assetBase = await detectAssetBase();

    try {
      const res = await fetch('data/index.json');
      if (!res.ok) throw new Error('index load failed');
      state.index = await res.json();
    } catch {
      els.loadingText.textContent = 'Could not load icon index. Please reload.';
      return;
    }

    els.totalStatsLabel.textContent =
      `${state.index.totalAssets.toLocaleString()} icons · ${state.index.packs.length} packs`;

    injectFontFaces(state.index.packs, state.assetBase);
    rebuildSidebarAndDropdown();
    await loadAllPacksProgressively();
  }

  init();
})();
