/* ==========================================================================
   Edugram — Application Controller & 1:1 Instagram Web Interface Engine
   ========================================================================== */

(function () {
  const DATA = window.EDUGRAM_DATA;
  const SIMS = window.EduSimulations;

  /* ------------------------------------------------------------------------
     Crisp Original SVG Icon System (Outline + Active Filled Variants)
     ------------------------------------------------------------------------ */
  const ICONS = {
    wordmark: `<svg viewBox="0 0 148 38" height="30" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round" aria-label="Edugram">
      <!-- E -->
      <path d="M22.5 8.5C16.5 6.2 9.2 8.2 8.8 12.2C8.4 15.6 13.5 17.2 18.8 16.5C11.8 16.8 6.4 20.6 7.4 25.1C8.3 28.8 16.2 28.6 22.8 25"/>
      <!-- d -->
      <path d="M35.5 17.2C31.2 15.6 26.2 19.2 26.2 23.4C26.2 26.7 29.8 27.6 34 24.4"/>
      <path d="M40.8 6.5C38.4 13.6 36.2 20.8 36.2 24.7C36.2 26.9 38.6 27.3 41.2 24.5"/>
      <!-- u -->
      <path d="M45.2 17.2C44 21.8 44 26.5 47.4 26.6C50.4 26.7 53.2 23.2 55.4 17.4C54.3 21.8 54.4 26.5 57.4 26.6C59.5 26.7 61.5 24.8 63 22.2"/>
      <!-- g -->
      <path d="M75.8 17.2C71.6 15.6 66.2 19.2 66.2 23.4C66.2 26.6 70.2 27.4 74.2 24"/>
      <path d="M76.5 16.8C75 23.8 73.6 31.8 69.5 34.4C66.2 36.4 63.4 33.8 66.4 30.2C69.4 26.6 75.2 24.6 80 21.8"/>
      <!-- r -->
      <path d="M81.5 26.2C83.5 22.2 85.4 17 87.2 16.5C88.8 16.1 88.2 19.2 91.2 18.2C93 17.6 93.6 18.5 92.6 22.4C91.8 25.4 93 26.8 95.6 25"/>
      <!-- a -->
      <path d="M106.8 17.2C102.4 15.6 97.2 19.2 97.2 23.4C97.2 26.6 101 27.4 105.2 24.2"/>
      <path d="M107.6 16.8C106.2 21.6 106 26.4 108.8 26.6C110.8 26.7 112.6 24.8 114.2 22.2"/>
      <!-- m -->
      <path d="M115.2 26.4C116.5 21 118.4 16.6 120.4 16.6C122.4 16.6 122.2 22 121.8 26.2C123.6 20.8 125.8 16.6 128 16.6C130.2 16.6 130 22 129.6 26.2C131.6 20.8 133.8 16.6 136 16.6C138.2 16.6 138 22.2 138.6 25.4C139 27.2 141.4 26.8 143.4 24.2"/>
    </svg>`,
    glyph: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/>
      <circle cx="12" cy="12" r="4.2"/>
      <circle cx="17.6" cy="6.6" r="1.2" fill="currentColor" stroke="none"/>
    </svg>`,
    home: (active) => active
      ? `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 23h-6.001a1 1 0 0 1-1-1v-5.455a2.997 2.997 0 1 0-5.993 0V22a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V11.543a1.002 1.002 0 0 1 .31-.724l10-9.543a1.001 1.001 0 0 1 1.38 0l10 9.543a1.002 1.002 0 0 1 .31.724V22a1 1 0 0 1-1 1Z"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.005 16.545a2.997 2.997 0 0 1 2.997-2.997A2.997 2.997 0 0 1 15 16.545V22h7V11.543L12 2 2 11.543V22h7.005Z"/></svg>`,
    search: (active) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${active ? 2.8 : 2}" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="7.5"/><line x1="16.2" y1="16.2" x2="21.5" y2="21.5"/></svg>`,
    explore: (active) => active
      ? `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Zm4.25 6.42-2.06 5.27a1 1 0 0 1-.56.56l-5.27 2.06a.45.45 0 0 1-.58-.58l2.06-5.27a1 1 0 0 1 .56-.56l5.27-2.06a.45.45 0 0 1 .58.58Z"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"/></svg>`,
    reels: (active) => active
      ? `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5"/><polygon points="10 8.5 16.5 12 10 15.5" fill="var(--ig-primary-bg)"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><line x1="2.5" y1="7.5" x2="21.5" y2="7.5"/><line x1="8" y1="2.5" x2="10.5" y2="7.5"/><line x1="14.5" y1="2.5" x2="17" y2="7.5"/><polygon points="10.2 10.6 15.6 13.8 10.2 17" fill="currentColor" stroke="none"/></svg>`,
    messages: (active) => active
      ? `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.9 1.45 5.49 3.72 7.18V22l3.43-1.88c.9.25 1.85.38 2.85.38 5.52 0 10-4.14 10-9.25S17.52 2 12 2Zm1.02 12.44-2.55-2.72-4.97 2.72 5.47-5.8 2.61 2.72 4.91-2.72-5.47 5.8Z"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 3.5 10.5 14.5"/><path d="M21.5 3.5 14.5 21 10.5 14.5 3 10.5 21.5 3.5Z"/></svg>`,
    heart: (filled) => filled
      ? `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    create: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><line x1="12" y1="7.5" x2="12" y2="16.5"/><line x1="7.5" y1="12" x2="16.5" y2="12"/></svg>`,
    drill: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="13" height="16" rx="2.5"/><path d="M9 4V3a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-2"/><line x1="8" y1="9" x2="13" y2="9"/><line x1="8" y1="13" x2="12" y2="13"/></svg>`,
    more: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    comment: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z"/></svg>`,
    share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="3" x2="9.218" y2="10.083"/><polygon points="11.698 20.334 22 3.001 2 3.001 9.218 10.084 11.698 20.334"/></svg>`,
    bookmark: (saved) => saved
      ? `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 22a.999.999 0 0 1-.687-.273L12 14.815l-7.313 6.912A1 1 0 0 1 3 21V3a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1Z"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="20 21 12 13.44 4 21 4 3 20 3 20 21"/></svg>`,
    dots: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="1.6"/><circle cx="6" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/></svg>`,
    verified: `<svg viewBox="0 0 40 40" width="13" height="13" fill="#0095f6"><path d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.287-11.43 11.5-6.835-6.93 2.244-2.258 4.587 4.581 9.18-9.18Z"/></svg>`,
    tagPin: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2a5 5 0 1 0 5 5 5 5 0 0 0-5-5Zm0 12c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z"/></svg>`,
    chevLeft: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
    chevRight: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
    chevUp: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`,
    chevDown: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
    carouselBadge: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19 3H8a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM4 7H3a1 1 0 0 0-1 1v12a2 2 0 0 0 2 2h12a1 1 0 0 0 1-1v-1H5a1 1 0 0 1-1-1V7Z"/></svg>`,
    gridTab: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/></svg>`,
    quizTab: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`
  };

  /* ------------------------------------------------------------------------
     Reactive Application State
     ------------------------------------------------------------------------ */
  const state = {
    view: "home", // home | explore | reels | messages | profile
    drawer: null, // null | search | notifications
    moreOpen: false,
    moreSubmenu: null, // null | appearance
    darkMode: false,
    accountIndex: 0,
    feedTab: "forYou", // forYou | following | quizzes
    exploreTopic: "All",
    profileTab: "posts", // posts | saved | quizzes
    activeReelIndex: 0,
    reelPaused: false,
    reelSpeed: 1,
    reelShowCaptions: true,
    activeDmId: "dm-1",
    mobileDmShowingChat: false,
    searchQuery: "",
    recentSearches: ["optics.lab", "#physics", "pantheon", "ATP synthase"],
    following: new Set(["arch.archive", "optics.lab", "cell.biophysics", "deep.cosmos"]),
    seenStories: new Set(),
    unreadNotifs: true,
    // Per-post interactive UI states
    slideIndex: {}, // postId -> 0..3
    pinsVisible: {}, // postId -> bool
    labParams: {}, // postId -> { param: value }
    quizAnswers: {}, // postId -> selectedIdx
    expandedCaptions: new Set(),
    // Deep copies of mutable data
    posts: JSON.parse(JSON.stringify(DATA.posts)),
    reels: JSON.parse(JSON.stringify(DATA.reels)),
    dmThreads: JSON.parse(JSON.stringify(DATA.dmThreads)),
    notifications: JSON.parse(JSON.stringify(DATA.notifications)),
    accounts: JSON.parse(JSON.stringify(DATA.accounts))
  };

  // Initialize lab default params
  state.posts.forEach((p) => {
    state.slideIndex[p.id] = 0;
    state.pinsVisible[p.id] = false;
    state.labParams[p.id] = {};
    if (p.lab && p.lab.controls) {
      p.lab.controls.forEach((c) => {
        state.labParams[p.id][c.id] = c.value;
      });
    }
  });

  function currentAccount() {
    return state.accounts[state.accountIndex];
  }

  function getEducator(username) {
    if (DATA.educators[username]) return DATA.educators[username];
    const acc = state.accounts.find((a) => a.username === username);
    if (acc) {
      return {
        username: acc.username,
        name: acc.fullName,
        verified: false,
        subject: "Learner Note",
        avatarBg: acc.avatarBg,
        initials: acc.initials,
        hasStory: false
      };
    }
    return {
      username,
      name: username,
      verified: false,
      subject: "General",
      avatarBg: "linear-gradient(135deg, #475569, #334155)",
      initials: username.slice(0, 2).toUpperCase(),
      hasStory: false
    };
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatCaption(text) {
    return escHtml(text)
      .replace(/(#[a-zA-Z0-9_]+)/g, `<span class="ig-hashtag" data-hashtag="$1">$1</span>`)
      .replace(/(@[a-zA-Z0-9_.]+)/g, `<span class="ig-hashtag" data-mention="$1">$1</span>`);
  }

  function formatCount(n) {
    if (n >= 10000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
    return n.toLocaleString();
  }

  function showToast(msg, actionLabel, onAction) {
    const el = document.getElementById("ig-toast");
    el.innerHTML = `<span>${escHtml(msg)}</span>${actionLabel ? `<button class="ig-text-blue-btn" id="toast-act-btn">${escHtml(actionLabel)}</button>` : ""}`;
    el.classList.remove("hidden");
    if (actionLabel && onAction) {
      document.getElementById("toast-act-btn").onclick = () => {
        el.classList.add("hidden");
        onAction();
      };
    }
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add("hidden"), 3200);
  }

  function awardXp(amount, label) {
    const acc = currentAccount();
    acc.xp += amount;
    if (acc.dailyDone < acc.dailyGoal) acc.dailyDone = Math.min(acc.dailyGoal, acc.dailyDone + 1);
    showToast(`+${amount} XP • ${label}`);
  }

  /* ------------------------------------------------------------------------
     Theme & Chrome Rendering
     ------------------------------------------------------------------------ */
  function applyTheme() {
    document.body.classList.toggle("ig-dark", state.darkMode);
    document.body.classList.toggle("ig-light", !state.darkMode);
  }

  function renderChrome() {
    const acc = currentAccount();
    document.getElementById("sidebar-wordmark").innerHTML = ICONS.wordmark;
    document.getElementById("mobile-wordmark").innerHTML = ICONS.wordmark;
    document.getElementById("sidebar-glyph").innerHTML = ICONS.glyph;
    document.getElementById("mobile-search-icon").innerHTML = `<span style="width:15px;height:15px;display:inline-flex;color:var(--ig-secondary-text)">${ICONS.search(false)}</span>`;
    document.getElementById("drawer-search-ico").innerHTML = `<span style="width:16px;height:16px;display:inline-flex;color:var(--ig-secondary-text)">${ICONS.search(false)}</span>`;
    document.getElementById("mobile-notif-icon").innerHTML = `<span style="width:24px;height:24px;display:inline-flex">${ICONS.heart(false)}</span>`;
    document.getElementById("mobile-notif-dot").classList.toggle("hidden", !state.unreadNotifs);
    document.getElementById("drill-nav-icon").innerHTML = ICONS.drill;
    document.getElementById("more-nav-icon").innerHTML = ICONS.more;

    const unreadDms = state.dmThreads.filter((t) => t.unread).length;
    const navItems = [
      { id: "home", label: "Home", icon: ICONS.home(state.view === "home" && !state.drawer) },
      { id: "search", label: "Search", icon: ICONS.search(state.drawer === "search"), isDrawer: true },
      { id: "explore", label: "Explore", icon: ICONS.explore(state.view === "explore" && !state.drawer) },
      { id: "reels", label: "Reels", icon: ICONS.reels(state.view === "reels" && !state.drawer) },
      { id: "messages", label: "Messages", icon: ICONS.messages(state.view === "messages" && !state.drawer), badge: unreadDms },
      { id: "notifications", label: "Notifications", icon: ICONS.heart(state.drawer === "notifications"), isDrawer: true, dot: state.unreadNotifs },
      { id: "create", label: "Create", icon: ICONS.create },
      { id: "profile", label: "Profile", isProfile: true }
    ];

    const navEl = document.getElementById("primary-nav");
    navEl.innerHTML = navItems.map((item) => {
      const isActive = item.isDrawer ? state.drawer === item.id : (!state.drawer && state.view === item.id);
      const cls = `ig-nav-item ${isActive ? "active" : ""} ${item.isDrawer && state.drawer === item.id ? "drawer-active" : ""}`;
      const iconHtml = item.isProfile
        ? `<span class="ig-nav-avatar" style="background:${acc.avatarBg}">${acc.initials}</span>`
        : `${item.icon}${item.badge ? `<span class="ig-badge-count">${item.badge}</span>` : ""}${item.dot ? `<span class="ig-notif-dot"></span>` : ""}`;
      return `<button class="${cls}" data-nav="${item.id}" aria-label="${item.label}">
        <span class="ig-nav-icon">${iconHtml}</span>
        <span class="ig-nav-label">${item.label}</span>
      </button>`;
    }).join("");

    // Mobile bottom bar
    const mobileTabs = [
      { id: "home", icon: ICONS.home(state.view === "home") },
      { id: "explore", icon: ICONS.explore(state.view === "explore") },
      { id: "reels", icon: ICONS.reels(state.view === "reels") },
      { id: "create", icon: ICONS.create },
      { id: "messages", icon: ICONS.messages(state.view === "messages"), badge: unreadDms },
      { id: "profile", isProfile: true }
    ];
    document.getElementById("mobile-bottom-nav").innerHTML = mobileTabs.map((t) => {
      const inner = t.isProfile
        ? `<span class="ig-nav-avatar" style="background:${acc.avatarBg};${state.view === "profile" ? "outline:2px solid var(--ig-primary-text);outline-offset:1px;" : ""}">${acc.initials}</span>`
        : `<span style="width:24px;height:24px;display:inline-flex;position:relative">${t.icon}${t.badge ? `<span class="ig-badge-count">${t.badge}</span>` : ""}</span>`;
      return `<button class="ig-mobile-tab-btn" data-nav="${t.id}" aria-label="${t.id}">${inner}</button>`;
    }).join("");

    // Sidebar collapse rules (exact IG Web: narrow on Messages or when Drawer open)
    const sidebar = document.getElementById("left-sidebar");
    const main = document.getElementById("main-content");
    const shouldNarrow = Boolean(state.drawer) || state.view === "messages";
    sidebar.classList.toggle("narrow", shouldNarrow);
    main.classList.toggle("narrow-margin", shouldNarrow && state.view !== "messages");
    main.classList.toggle("messages-mode", state.view === "messages");

    // Drawers visibility
    document.getElementById("search-drawer").classList.toggle("hidden", state.drawer !== "search");
    document.getElementById("notif-drawer").classList.toggle("hidden", state.drawer !== "notifications");
    document.getElementById("drawer-backdrop").classList.toggle("hidden", !state.drawer);

    if (state.drawer === "search") renderSearchDrawer();
    if (state.drawer === "notifications") renderNotifDrawer();
    renderMorePopover();
  }

  /* ------------------------------------------------------------------------
     More Popover Menu (With Exact Switch Appearance Submenu!)
     ------------------------------------------------------------------------ */
  function renderMorePopover() {
    const pop = document.getElementById("more-popover");
    pop.classList.toggle("hidden", !state.moreOpen);
    document.getElementById("nav-more-btn").setAttribute("aria-expanded", String(state.moreOpen));
    if (!state.moreOpen) return;

    if (state.moreSubmenu === "appearance") {
      pop.innerHTML = `
        <div class="ig-more-subhead">
          <button id="more-back-btn" style="display:flex;align-items:center;gap:8px;font-weight:600;font-size:15px">
            ${ICONS.chevLeft} Switch appearance
          </button>
          <span>${state.darkMode ? ICONS.moon : ICONS.sun}</span>
        </div>
        <button class="ig-more-item" id="toggle-dark-mode-btn">
          <span>Dark mode</span>
          <span class="ig-toggle-switch ${state.darkMode ? "on" : ""}"></span>
        </button>
      `;
      document.getElementById("more-back-btn").onclick = () => {
        state.moreSubmenu = null;
        renderMorePopover();
      };
      document.getElementById("toggle-dark-mode-btn").onclick = () => {
        state.darkMode = !state.darkMode;
        applyTheme();
        renderMorePopover();
      };
      return;
    }

    pop.innerHTML = `
      <button class="ig-more-item" data-more-action="activity">
        <span class="ig-more-item-left">${ICONS.chart}<span>Your learning activity</span></span>
      </button>
      <button class="ig-more-item" data-more-action="saved">
        <span class="ig-more-item-left"><span style="width:18px;height:18px;display:inline-flex">${ICONS.bookmark(false)}</span><span>Saved study decks</span></span>
      </button>
      <button class="ig-more-item" data-more-action="appearance">
        <span class="ig-more-item-left">${state.darkMode ? ICONS.moon : ICONS.sun}<span>Switch appearance</span></span>
      </button>
      <button class="ig-more-item" data-more-action="drill">
        <span class="ig-more-item-left"><span style="width:18px;height:18px;display:inline-flex">${ICONS.drill}</span><span>Daily flashcard drill</span></span>
      </button>
      <div class="ig-more-divider"></div>
      <button class="ig-more-item" data-more-action="switchAccount">
        <span>Switch learning track (${state.accounts[(state.accountIndex + 1) % state.accounts.length].username})</span>
      </button>
    `;
  }

  /* ------------------------------------------------------------------------
     Search Drawer & Notifications Drawer
     ------------------------------------------------------------------------ */
  function renderSearchDrawer() {
    const q = state.searchQuery.trim().toLowerCase();
    const input = document.getElementById("drawer-search-input");
    if (document.activeElement !== input) input.value = state.searchQuery;
    document.getElementById("drawer-search-clear").classList.toggle("hidden", !state.searchQuery);

    const body = document.getElementById("search-drawer-body");
    if (!q) {
      body.innerHTML = `
        <div class="ig-drawer-section-row">
          <span class="ig-drawer-section-title">Recent</span>
          ${state.recentSearches.length ? `<button class="ig-text-blue-btn" id="clear-recent-btn">Clear all</button>` : ""}
        </div>
        ${state.recentSearches.length ? state.recentSearches.map((term) => {
          const isHash = term.startsWith("#");
          const ed = DATA.educators[term];
          return `<button class="ig-search-row" data-recent-term="${escHtml(term)}">
            <div class="ig-search-row-left">
              ${ed
                ? `<div class="ig-avatar" style="width:44px;height:44px;background:${ed.avatarBg}">${ed.initials}</div>`
                : `<div class="ig-hash-circle">${isHash ? "#" : "🔍"}</div>`}
              <div class="ig-search-meta">
                <div class="ig-search-name">${escHtml(term)} ${ed && ed.verified ? `<span class="ig-verified">${ICONS.verified}</span>` : ""}</div>
                <div class="ig-search-sub">${ed ? `${ed.name} • ${ed.subject}` : "Recent topic search"}</div>
              </div>
            </div>
          </button>`;
        }).join("") : `<div style="padding:48px 24px;text-align:center;color:var(--ig-secondary-text)">No recent searches.</div>`}
      `;
      const clr = document.getElementById("clear-recent-btn");
      if (clr) clr.onclick = () => { state.recentSearches = []; renderSearchDrawer(); };
      return;
    }

    const matchingEducators = Object.values(DATA.educators).filter((e) =>
      e.username.toLowerCase().includes(q) || e.name.toLowerCase().includes(q) || e.subject.toLowerCase().includes(q)
    );
    const matchingPosts = state.posts.filter((p) =>
      p.title.toLowerCase().includes(q) || p.caption.toLowerCase().includes(q) || p.subject.toLowerCase().includes(q) || p.author.toLowerCase().includes(q)
    );

    if (!matchingEducators.length && !matchingPosts.length) {
      body.innerHTML = `<div style="padding:48px 24px;text-align:center;color:var(--ig-secondary-text)">No lessons or educators found for "${escHtml(state.searchQuery)}".</div>`;
      return;
    }

    body.innerHTML = `
      ${matchingEducators.map((e) => `
        <button class="ig-search-row" data-jump-topic="${escHtml(e.subject)}">
          <div class="ig-search-row-left">
            <div class="ig-avatar" style="width:44px;height:44px;background:${e.avatarBg}">${e.initials}</div>
            <div class="ig-search-meta">
              <div class="ig-search-name">${escHtml(e.username)} ${e.verified ? `<span class="ig-verified">${ICONS.verified}</span>` : ""}</div>
              <div class="ig-search-sub">${escHtml(e.name)} • ${escHtml(e.subject)}</div>
            </div>
          </div>
        </button>
      `).join("")}
      ${matchingPosts.map((p) => `
        <button class="ig-search-row" data-open-post="${p.id}">
          <div class="ig-search-row-left">
            <img src="${p.image}" alt="${escHtml(p.title)}" style="width:44px;height:44px;border-radius:6px;object-fit:cover;flex-shrink:0" />
            <div class="ig-search-meta">
              <div class="ig-search-name" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:260px">${escHtml(p.title)}</div>
              <div class="ig-search-sub">${escHtml(p.subject)} • @${escHtml(p.author)}</div>
            </div>
          </div>
        </button>
      `).join("")}
    `;
  }

  function renderNotifDrawer() {
    const groups = ["Today", "This Week", "Earlier"];
    const body = document.getElementById("notif-drawer-body");
    body.innerHTML = groups.map((g) => {
      const items = state.notifications.filter((n) => n.group === g);
      if (!items.length) return "";
      return `
        <div class="ig-notif-group-title">${g}</div>
        ${items.map((n) => {
          const ed = getEducator(n.user);
          const isFol = state.following.has(n.user);
          return `<div class="ig-notif-row">
            <div class="ig-avatar" style="width:44px;height:44px;background:${ed.avatarBg}">${ed.initials}</div>
            <div class="ig-notif-text">
              <strong>${escHtml(n.user)}</strong> ${escHtml(n.text)}<span class="ig-notif-time">${n.time}</span>
            </div>
            ${n.followBack
              ? `<button class="${isFol ? "ig-sec-btn" : "ig-primary-btn"}" style="padding:6px 14px;font-size:13px" data-follow-user="${n.user}">${isFol ? "Following" : "Follow"}</button>`
              : n.thumb ? `<img class="ig-notif-thumb" src="${n.thumb}" alt="Lesson thumbnail" />` : ""}
          </div>`;
        }).join("")}
      `;
    }).join("");
  }

  /* ------------------------------------------------------------------------
     MAIN VIEW DISPATCHER
     ------------------------------------------------------------------------ */
  function renderMain() {
    SIMS.stopAll();
    const main = document.getElementById("main-content");
    if (state.view === "home") renderHomeView(main);
    else if (state.view === "explore") renderExploreView(main);
    else if (state.view === "reels") renderReelsView(main);
    else if (state.view === "messages") renderMessagesView(main);
    else if (state.view === "profile") renderProfileView(main);
  }

  /* ------------------------------------------------------------------------
     VIEW 1: HOME FEED (Stories + Multi-Slide Educational Posts + Right Rail)
     ------------------------------------------------------------------------ */
  function renderHomeView(container) {
    const acc = currentAccount();
    let visiblePosts = state.posts;
    if (state.feedTab === "following") {
      visiblePosts = state.posts.filter((p) => state.following.has(p.author) || p.author === acc.username);
    } else if (state.feedTab === "quizzes") {
      visiblePosts = state.posts.filter((p) => p.quiz);
    }

    const suggested = Object.values(DATA.educators).slice(0, 5);
    const goalPct = Math.min(100, Math.round((acc.dailyDone / acc.dailyGoal) * 100));

    container.innerHTML = `
      <h1 class="sr-only">Edugram Home Learning Feed</h1>
      <div class="ig-home-layout">
        <div class="ig-feed-col">
          <!-- Subtle IG-style Feed Tabs -->
          <div class="ig-feed-tabs" role="tablist">
            <button class="ig-feed-tab ${state.feedTab === "forYou" ? "active" : ""}" data-feed-tab="forYou">For you</button>
            <button class="ig-feed-tab ${state.feedTab === "following" ? "active" : ""}" data-feed-tab="following">Following</button>
            <button class="ig-feed-tab ${state.feedTab === "quizzes" ? "active" : ""}" data-feed-tab="quizzes">Quizzes</button>
          </div>

          <!-- Stories Tray -->
          <div class="ig-stories-wrap">
            <button class="ig-stories-arrow left" id="stories-prev" aria-label="Scroll stories left">${ICONS.chevLeft}</button>
            <div class="ig-stories-track" id="stories-track">
              ${DATA.stories.map((st, idx) => {
                const ed = getEducator(st.author);
                const seen = state.seenStories.has(st.id);
                const ringCls = seen ? "seen" : (st.isQuizRing ? "quiz-ring" : "");
                return `<button class="ig-story-btn ${seen ? "seen-btn" : ""}" data-open-story="${idx}">
                  <div class="ig-story-ring ${ringCls}">
                    <div class="ig-story-inner">
                      <div class="ig-avatar" style="background:${ed.avatarBg};font-size:15px">${ed.initials}</div>
                    </div>
                  </div>
                  <span class="ig-story-name">${escHtml(st.author)}</span>
                </button>`;
              }).join("")}
            </div>
            <button class="ig-stories-arrow right" id="stories-next" aria-label="Scroll stories right">${ICONS.chevRight}</button>
          </div>

          <!-- Posts Stream -->
          <div class="ig-feed-stream" id="feed-stream">
            ${visiblePosts.length
              ? visiblePosts.map((post) => buildPostCardHtml(post)).join("")
              : `<div style="text-align:center;padding:48px 16px;color:var(--ig-secondary-text)">Follow educators in the right rail or Explore to see their lessons here.</div>`}
          </div>
        </div>

        <!-- Right Sidebar Rail (319px) -->
        <aside class="ig-right-rail" aria-label="Learner summary and suggested educators">
          <div class="ig-rail-profile">
            <div class="ig-rail-user-left" style="cursor:pointer" data-nav="profile">
              <div class="ig-avatar ig-rail-avatar-44" style="background:${acc.avatarBg};font-size:14px">${acc.initials}</div>
              <div style="min-width:0">
                <div class="ig-username">${escHtml(acc.username)}</div>
                <div class="ig-rail-sub">${escHtml(acc.fullName)} • ${acc.streak}d streak</div>
              </div>
            </div>
            <button class="ig-rail-action-link" id="rail-switch-account">Switch</button>
          </div>

          <!-- Subtle Daily Learning Progress Strip -->
          <div class="ig-rail-goal-row">
            <div class="ig-rail-goal-bar-wrap">
              <div class="ig-rail-goal-top">
                <span style="font-weight:600">Daily Goal: ${acc.dailyDone}/${acc.dailyGoal}</span>
                <span style="color:var(--ig-secondary-text);font-weight:600">${acc.xp.toLocaleString()} XP</span>
              </div>
              <div class="ig-rail-goal-bar">
                <div class="ig-rail-goal-fill" style="width:${goalPct}%"></div>
              </div>
            </div>
            <button class="ig-rail-action-link" id="rail-open-drill">Drill</button>
          </div>

          <div class="ig-suggested-header">
            <span class="ig-suggested-title">Suggested educators</span>
            <button class="ig-see-all-btn" data-nav="explore">See All</button>
          </div>

          <div class="ig-suggested-list">
            ${suggested.map((ed) => {
              const isFol = state.following.has(ed.username);
              return `<div class="ig-suggested-row">
                <div class="ig-rail-user-left" style="min-width:0;cursor:pointer" data-jump-topic="${escHtml(ed.subject)}">
                  <div class="ig-avatar ig-rail-avatar-32" style="background:${ed.avatarBg};font-size:12px">${ed.initials}</div>
                  <div style="min-width:0">
                    <div class="ig-post-user-row">
                      <span class="ig-username">${escHtml(ed.username)}</span>
                      ${ed.verified ? `<span class="ig-verified">${ICONS.verified}</span>` : ""}
                    </div>
                    <div class="ig-rail-sub">${escHtml(ed.subtitle)}</div>
                  </div>
                </div>
                <button class="ig-rail-action-link ${isFol ? "following" : ""}" data-follow-user="${ed.username}">${isFol ? "Following" : "Follow"}</button>
              </div>`;
            }).join("")}
          </div>

          <footer class="ig-rail-footer">
            <div class="ig-rail-footer-links">
              <a href="#about" data-toast-info="Edugram turns visual scrolling into active micro-learning.">About</a> ·
              <a href="#courses" data-nav="explore">Courses</a> ·
              <a href="#flashcards" id="footer-flashcards-link">Flashcards</a> ·
              <a href="#reels" data-nav="reels">Micro-Lectures</a> ·
              <a href="#privacy" data-toast-info="All learning progress stays local in your browser.">Privacy</a> ·
              <a href="#terms" data-toast-info="Original clean-room educational interface.">Terms</a> ·
              <a href="#topics" data-nav="explore">Topics</a>
            </div>
            <div>© 2026 EDUGRAM LEARNING</div>
          </footer>
        </aside>
      </div>
    `;

    // Wire horizontal stories scroll arrows (hide left arrow at start, right arrow at end)
    const track = document.getElementById("stories-track");
    const prevArrow = document.getElementById("stories-prev");
    const nextArrow = document.getElementById("stories-next");
    const syncStoryArrows = () => {
      prevArrow.classList.toggle("hidden", track.scrollLeft <= 4);
      const maxScroll = track.scrollWidth - track.clientWidth;
      nextArrow.classList.toggle("hidden", maxScroll <= 4 || track.scrollLeft >= maxScroll - 4);
    };
    track.addEventListener("scroll", syncStoryArrows);
    prevArrow.onclick = () => track.scrollBy({ left: -280, behavior: "smooth" });
    nextArrow.onclick = () => track.scrollBy({ left: 280, behavior: "smooth" });
    requestAnimationFrame(syncStoryArrows);
    document.getElementById("rail-switch-account").onclick = switchAccount;
    document.getElementById("rail-open-drill").onclick = openFlashcardDrill;
    const fLink = document.getElementById("footer-flashcards-link");
    if (fLink) fLink.onclick = (e) => { e.preventDefault(); openFlashcardDrill(); };

    // Mount active labs for any post currently on slide 1 (lab slide)
    visiblePosts.forEach((p) => {
      if ((state.slideIndex[p.id] || 0) === 1 && p.lab) {
        mountPostLab(p.id);
      }
    });
  }

  function buildPostCardHtml(post) {
    const ed = getEducator(post.author);
    const curSlide = state.slideIndex[post.id] || 0;
    const totalSlides = getPostSlideCount(post);
    const isFol = state.following.has(post.author);
    const isSelf = post.author === currentAccount().username;
    const storyIdx = DATA.stories.findIndex((s) => s.author === post.author);
    const answered = state.quizAnswers[post.id];
    const quizMastered = answered !== undefined && post.quiz && answered === post.quiz.correctIndex;
    const expanded = state.expandedCaptions.has(post.id);
    const shortCap = post.caption.length > 120 && !expanded ? post.caption.slice(0, 118) + "..." : post.caption;

    return `
      <article class="ig-post" id="card-${post.id}" data-post-id="${post.id}">
        <header class="ig-post-header">
          <div class="ig-post-author">
            <div class="ig-post-avatar-ring ${storyIdx === -1 ? "no-story" : ""}" ${storyIdx >= 0 ? `data-open-story="${storyIdx}"` : ""}>
              <div class="ig-post-avatar-inner">
                <div class="ig-avatar" style="background:${ed.avatarBg};font-size:12px">${ed.initials}</div>
              </div>
            </div>
            <div class="ig-post-meta">
              <div class="ig-post-user-row">
                <button class="ig-username" data-jump-topic="${escHtml(post.subject)}">${escHtml(post.author)}</button>
                ${ed.verified ? `<span class="ig-verified">${ICONS.verified}</span>` : ""}
                <span class="ig-dot-sep">•</span>
                <span class="ig-post-time">${escHtml(post.time)}</span>
                ${!isSelf && !isFol ? `<span class="ig-dot-sep">•</span><button class="ig-inline-follow" data-follow-user="${post.author}">Follow</button>` : ""}
              </div>
              <span class="ig-post-location">${escHtml(post.location)}</span>
            </div>
          </div>
          <button class="ig-more-dots-btn" data-open-options="${post.id}" aria-label="More options">${ICONS.dots}</button>
        </header>

        <!-- 1:1 Carousel Media Container -->
        <div class="ig-media-frame" data-media-post="${post.id}">
          ${totalSlides > 1 ? `<div class="ig-slide-pill" id="pill-${post.id}">${curSlide + 1}/${totalSlides}</div>` : ""}
          <div class="ig-slides-track" id="track-${post.id}" style="transform:translateX(-${curSlide * 100}%)">
            ${buildPostSlidesHtml(post, "")}
          </div>

          ${totalSlides > 1 ? `
            <button class="ig-carousel-arrow prev ${curSlide === 0 ? "hidden" : ""}" id="prev-${post.id}" data-slide-dir="-1" data-post-id="${post.id}" aria-label="Previous slide">${ICONS.chevLeft}</button>
            <button class="ig-carousel-arrow next ${curSlide === totalSlides - 1 ? "hidden" : ""}" id="next-${post.id}" data-slide-dir="1" data-post-id="${post.id}" aria-label="Next slide">${ICONS.chevRight}</button>
          ` : ""}

          <div class="ig-heart-burst" id="burst-${post.id}">
            <svg viewBox="0 0 24 24" width="94" height="94" fill="#ffffff"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
          </div>
        </div>

        <!-- Action Bar -->
        <div class="ig-action-bar">
          <div class="ig-action-left">
            <button class="ig-action-btn ${post.liked ? "liked" : ""}" data-like-post="${post.id}" aria-label="Like lesson">${ICONS.heart(post.liked)}</button>
            <button class="ig-action-btn" data-open-post="${post.id}" aria-label="Comments">${ICONS.comment}</button>
            <button class="ig-action-btn" data-share-post="${post.id}" aria-label="Share lesson">${ICONS.share}</button>
          </div>
          <div class="ig-carousel-dots" id="dots-${post.id}">
            ${totalSlides > 1 ? Array.from({ length: totalSlides }, (_, i) => `<span class="ig-dot ${i === curSlide ? "active" : ""}"></span>`).join("") : ""}
          </div>
          <div class="ig-action-right">
            <button class="ig-action-btn" data-save-post="${post.id}" aria-label="Save to study deck">${ICONS.bookmark(post.saved)}</button>
          </div>
        </div>

        <!-- Likes & Mastery Status -->
        <div class="ig-likes-row">
          <span>${post.likes.toLocaleString()} likes</span>
          ${post.quiz ? `<button class="ig-mastery-chip ${quizMastered ? "done" : ""}" data-jump-quiz="${post.id}">${quizMastered ? "✓ Quiz Mastered" : "Take Slide " + totalSlides + " Quiz →"}</button>` : ""}
        </div>

        <!-- Caption -->
        <div class="ig-caption">
          <strong class="ig-username">${escHtml(post.author)}</strong>
          <span>${formatCaption(shortCap)}</span>
          ${post.caption.length > 120 && !expanded ? `<button class="ig-more-caption-btn" data-expand-caption="${post.id}">more</button>` : ""}
        </div>

        <!-- Comments Preview -->
        ${post.comments.length > 1 ? `<button class="ig-view-comments-btn" data-open-post="${post.id}">View all ${post.comments.length} study notes & comments</button>` : ""}
        <div class="ig-inline-comments">
          ${post.comments.slice(-2).map((c) => `
            <div class="ig-comment-row">
              <span><strong>${escHtml(c.user)}</strong> ${formatCaption(c.text)}</span>
            </div>
          `).join("")}
        </div>

        <!-- Inline Comment Composer -->
        <form class="ig-comment-composer" data-comment-form="${post.id}">
          <input class="ig-comment-input" type="text" placeholder="Add a question or study note..." autocomplete="off" />
          <button type="submit" class="ig-comment-post-btn hidden">Post</button>
        </form>
      </article>
    `;
  }

  function getPostSlideCount(post) {
    let n = 1; // Cover visual
    if (post.lab) n++;
    if (post.notes) n++;
    if (post.quiz) n++;
    return n;
  }

  function buildPostSlidesHtml(post, idPrefix) {
    const pinsOn = Boolean(state.pinsVisible[post.id]);
    const slides = [];

    // Slide 0: Cover Photo + Interactive Concept Tags
    slides.push(`
      <div class="ig-slide" data-dbl-like="${post.id}">
        <img class="ig-slide-img" src="${post.image}" alt="${escHtml(post.title)}" />
        ${post.conceptTags && post.conceptTags.length ? `
          <div class="ig-concept-pins-layer ${pinsOn ? "" : "hidden"}" id="${idPrefix}pins-${post.id}">
            ${post.conceptTags.map((tag) => `
              <div class="ig-concept-pin" style="left:${tag.x}%;top:${tag.y}%">
                ${escHtml(tag.title)}
                <small>${escHtml(tag.detail)}</small>
              </div>
            `).join("")}
          </div>
          <button class="ig-tag-toggle-btn ${pinsOn ? "active" : ""}" data-toggle-pins="${post.id}" title="Toggle diagram concept tags" aria-label="Toggle diagram concept tags">
            ${ICONS.tagPin}
          </button>
        ` : ""}
      </div>
    `);

    // Slide 1: Live Interactive Canvas Lab
    if (post.lab) {
      const params = state.labParams[post.id] || {};
      slides.push(`
        <div class="ig-slide">
          <div class="edu-lab-slide">
            <div class="edu-lab-header">
              <span class="edu-lab-badge"><span class="edu-lab-dot"></span>${escHtml(post.lab.title)}</span>
              <span class="edu-lab-readout" id="${idPrefix}readout-${post.id}">Interactive</span>
            </div>
            <div class="edu-lab-canvas-wrap">
              <canvas class="edu-lab-canvas" id="${idPrefix}canvas-${post.id}"></canvas>
            </div>
            <div class="edu-lab-controls">
              ${post.lab.controls.map((ctrl) => {
                if (ctrl.type === "toggle") {
                  const val = Boolean(params[ctrl.id]);
                  return `<button class="edu-lab-toggle-btn ${val ? "active" : ""}" data-lab-toggle="${post.id}" data-ctrl-id="${ctrl.id}" data-prefix="${idPrefix}">${escHtml(ctrl.label.replace(/= [01]/, val ? "= 1" : "= 0"))}</button>`;
                }
                const cur = params[ctrl.id] ?? ctrl.value;
                return `<div class="edu-lab-control">
                  <label>${escHtml(ctrl.label)}</label>
                  <input type="range" min="${ctrl.min}" max="${ctrl.max}" value="${cur}" data-lab-range="${post.id}" data-ctrl-id="${ctrl.id}" data-prefix="${idPrefix}" />
                </div>`;
              }).join("")}
            </div>
          </div>
        </div>
      `);
    }

    // Slide 2: Structured Editorial Formula & Notes Card
    if (post.notes) {
      slides.push(`
        <div class="ig-slide" data-dbl-like="${post.id}">
          <div class="edu-notes-slide" style="background:${post.notes.bg}">
            <div>
              <div class="edu-notes-kicker">${escHtml(post.notes.kicker)}</div>
              <div class="edu-notes-title">${escHtml(post.notes.title)}</div>
              ${post.notes.formula ? `<div class="edu-formula-box">${escHtml(post.notes.formula)}</div>` : ""}
              <ul class="edu-notes-list">
                ${post.notes.points.map((pt, idx) => `
                  <li><span class="edu-notes-num">${idx + 1}</span><span>${escHtml(pt)}</span></li>
                `).join("")}
              </ul>
            </div>
            <div class="edu-notes-footer">
              <span>${escHtml(post.notes.footerLeft)}</span>
              <span>${escHtml(post.notes.footerRight)}</span>
            </div>
          </div>
        </div>
      `);
    }

    // Slide 3: Interactive 1-Tap Quiz
    if (post.quiz) {
      const picked = state.quizAnswers[post.id];
      const answered = picked !== undefined;
      const letters = ["A", "B", "C", "D"];
      slides.push(`
        <div class="ig-slide">
          <div class="edu-quiz-slide">
            <div>
              <div class="edu-quiz-top">
                <span class="edu-quiz-tag">Check Your Understanding</span>
                <span class="edu-quiz-xp">+25 XP</span>
              </div>
              <div class="edu-quiz-q">${escHtml(post.quiz.question)}</div>
              <div class="edu-quiz-options">
                ${post.quiz.options.map((opt, idx) => {
                  let cls = "";
                  if (answered) {
                    if (idx === post.quiz.correctIndex) cls = "correct";
                    else if (idx === picked) cls = "wrong";
                  }
                  return `<button class="edu-quiz-opt ${cls}" ${answered ? "disabled" : ""} data-answer-quiz="${post.id}" data-opt-idx="${idx}">
                    <span class="edu-quiz-opt-letter">${letters[idx]}</span>
                    <span>${escHtml(opt)}</span>
                  </button>`;
                }).join("")}
              </div>
              ${answered ? `
                <div class="edu-quiz-feedback ${picked === post.quiz.correctIndex ? "correct" : "wrong"}">
                  <strong>${picked === post.quiz.correctIndex ? "Spot on! " : "Not quite — "}</strong>${escHtml(post.quiz.explanation)}
                </div>
              ` : ""}
            </div>
            <div style="font-size:11px;color:#94a3b8;display:flex;justify-content:space-between">
              <span>Deck: ${escHtml(post.deck || post.subject)}</span>
              <span>${answered ? "Recorded in Profile → Quizzes" : "Tap an option to answer"}</span>
            </div>
          </div>
        </div>
      `);
    }

    return slides.join("");
  }

  function mountPostLab(postId, idPrefix = "") {
    const post = state.posts.find((p) => p.id === postId);
    if (!post || !post.lab) return;
    const canvas = document.getElementById(`${idPrefix}canvas-${postId}`);
    const readout = document.getElementById(`${idPrefix}readout-${postId}`);
    if (!canvas) return;
    SIMS.renderLab(`${idPrefix}lab-${postId}`, post.lab.type, canvas, state.labParams[postId], readout);
  }

  function moveCarousel(postId, targetIndex, idPrefix = "") {
    const post = state.posts.find((p) => p.id === postId);
    if (!post) return;
    const total = getPostSlideCount(post);
    const next = Math.max(0, Math.min(total - 1, targetIndex));
    state.slideIndex[postId] = next;

    const track = document.getElementById(`${idPrefix}track-${postId}`);
    const pill = document.getElementById(`${idPrefix}pill-${postId}`);
    const prev = document.getElementById(`${idPrefix}prev-${postId}`);
    const nextBtn = document.getElementById(`${idPrefix}next-${postId}`);
    const dots = document.getElementById(`${idPrefix}dots-${postId}`);

    if (track) track.style.transform = `translateX(-${next * 100}%)`;
    if (pill) pill.textContent = `${next + 1}/${total}`;
    if (prev) prev.classList.toggle("hidden", next === 0);
    if (nextBtn) nextBtn.classList.toggle("hidden", next === total - 1);
    if (dots) {
      Array.from(dots.children).forEach((d, idx) => d.classList.toggle("active", idx === next));
    }

    if (next === 1 && post.lab) {
      setTimeout(() => mountPostLab(postId, idPrefix), 40);
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 2: EXPLORE (Subject Filters + 3-Column Instagram Mosaic Grid)
     ------------------------------------------------------------------------ */
  function renderExploreView(container) {
    const filtered = state.exploreTopic === "All"
      ? state.posts
      : state.posts.filter((p) => p.subject === state.exploreTopic);

    container.innerHTML = `
      <h1 class="sr-only">Explore Educational Topics</h1>
      <div class="ig-explore-page">
        <div class="ig-topic-chips" role="tablist">
          ${DATA.topics.map((t) => `
            <button class="ig-topic-chip ${state.exploreTopic === t ? "active" : ""}" data-explore-topic="${escHtml(t)}">${escHtml(t)}</button>
          `).join("")}
        </div>
        <div class="ig-explore-grid">
          ${filtered.map((post, idx) => {
            const isTall = state.exploreTopic === "All" && (idx === 2 || idx === 5);
            return `<div class="ig-explore-tile ${isTall ? "tall" : ""}" data-open-post="${post.id}">
              <img src="${post.image}" alt="${escHtml(post.title)}" />
              <span class="ig-tile-badge">${ICONS.carouselBadge}</span>
              <span class="ig-tile-topic-label">${escHtml(post.subject)}</span>
              <div class="ig-tile-hover">
                <span class="ig-tile-stat"><span style="width:18px;height:18px;display:inline-flex">${ICONS.heart(true)}</span>${formatCount(post.likes)}</span>
                <span class="ig-tile-stat"><span style="width:18px;height:18px;display:inline-flex">${ICONS.comment}</span>${post.comments.length}</span>
              </div>
            </div>`;
          }).join("")}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     VIEW 3: REELS (9:16 Animated Visual Micro-Lectures)
     ------------------------------------------------------------------------ */
  function renderReelsView(container) {
    const reel = state.reels[state.activeReelIndex];
    const ed = getEducator(reel.author);
    const isFol = state.following.has(reel.author);

    container.innerHTML = `
      <h1 class="sr-only">Micro-Lecture Reels</h1>
      <div class="ig-reels-page">
        <div class="ig-reel-stage">
          <div class="ig-reel-card" id="reel-card">
            <canvas class="ig-reel-canvas" id="reel-canvas"></canvas>

            <div class="ig-reel-top-bar">
              <span style="font-size:16px;font-weight:700">Micro-Lectures</span>
              <div style="display:flex;gap:6px">
                <button class="ig-reel-pill-btn" id="reel-speed-btn">${state.reelSpeed}× Speed</button>
                <button class="ig-reel-pill-btn" id="reel-cc-btn">${state.reelShowCaptions ? "CC On" : "CC Off"}</button>
                <button class="ig-reel-pill-btn" id="reel-pause-btn">${state.reelPaused ? "▶ Play" : "❚❚ Pause"}</button>
              </div>
            </div>

            <div class="ig-reel-bottom-overlay">
              <div class="ig-reel-caption-box ${state.reelShowCaptions ? "" : "hidden"}" id="reel-live-caption">
                ${escHtml(reel.steps[0])}
              </div>
              <div class="ig-reel-author-row">
                <div class="ig-avatar" style="width:32px;height:32px;background:${ed.avatarBg};font-size:12px">${ed.initials}</div>
                <strong style="font-size:14px">${escHtml(reel.author)}</strong>
                ${ed.verified ? `<span class="ig-verified">${ICONS.verified}</span>` : ""}
                <button class="ig-reel-follow-outline" data-follow-user="${reel.author}">${isFol ? "Following" : "Follow"}</button>
              </div>
              <div class="ig-reel-desc">${escHtml(reel.title)}</div>
              <div class="ig-reel-audio-bar">♫ ${escHtml(reel.audio)}</div>
            </div>

            <div class="ig-reel-progress-wrap">
              <div class="ig-reel-progress-fill" id="reel-progress-fill"></div>
            </div>
          </div>

          <!-- Right Floating Instagram Reels Action Rail -->
          <div class="ig-reel-side-rail">
            <button class="ig-reel-rail-btn ${reel.liked ? "liked" : ""}" id="reel-like-btn">
              ${ICONS.heart(reel.liked)}
              <span>${formatCount(reel.likes)}</span>
            </button>
            <button class="ig-reel-rail-btn" id="reel-comment-btn">
              ${ICONS.comment}
              <span>${reel.comments}</span>
            </button>
            <button class="ig-reel-rail-btn" id="reel-share-btn">
              ${ICONS.share}
            </button>
            <button class="ig-reel-rail-btn" id="reel-save-btn">
              ${ICONS.bookmark(reel.saved)}
            </button>
            <div class="ig-reel-audio-thumb" style="background:${ed.avatarBg}">${ed.initials}</div>
          </div>
        </div>

        <!-- Up / Down Reels Stepper -->
        <div class="ig-reel-nav-arrows">
          <button class="ig-reel-nav-circle" id="reel-prev-btn" aria-label="Previous lecture">${ICONS.chevUp}</button>
          <button class="ig-reel-nav-circle" id="reel-next-btn" aria-label="Next lecture">${ICONS.chevDown}</button>
        </div>
      </div>
    `;

    const canvas = document.getElementById("reel-canvas");
    const capEl = document.getElementById("reel-live-caption");
    const progEl = document.getElementById("reel-progress-fill");

    SIMS.startReel(
      canvas,
      reel.simType,
      () => state.reelPaused,
      () => state.reelSpeed,
      (p) => {
        if (progEl) progEl.style.width = `${Math.round(p * 100)}%`;
        const stepIdx = Math.min(reel.steps.length - 1, Math.floor(p * reel.steps.length));
        if (capEl && capEl.textContent !== reel.steps[stepIdx]) {
          capEl.textContent = reel.steps[stepIdx];
        }
      }
    );

    document.getElementById("reel-pause-btn").onclick = () => {
      state.reelPaused = !state.reelPaused;
      document.getElementById("reel-pause-btn").textContent = state.reelPaused ? "▶ Play" : "❚❚ Pause";
    };
    document.getElementById("reel-speed-btn").onclick = () => {
      state.reelSpeed = state.reelSpeed === 1 ? 1.5 : state.reelSpeed === 1.5 ? 2 : 1;
      document.getElementById("reel-speed-btn").textContent = `${state.reelSpeed}× Speed`;
    };
    document.getElementById("reel-cc-btn").onclick = () => {
      state.reelShowCaptions = !state.reelShowCaptions;
      capEl.classList.toggle("hidden", !state.reelShowCaptions);
      document.getElementById("reel-cc-btn").textContent = state.reelShowCaptions ? "CC On" : "CC Off";
    };
    document.getElementById("reel-like-btn").onclick = () => {
      reel.liked = !reel.liked;
      reel.likes += reel.liked ? 1 : -1;
      renderReelsView(container);
    };
    document.getElementById("reel-save-btn").onclick = () => {
      reel.saved = !reel.saved;
      showToast(reel.saved ? "Saved micro-lecture to Study Bookmarks" : "Removed from Saved");
      renderReelsView(container);
    };
    document.getElementById("reel-comment-btn").onclick = () => {
      showToast(`Discussion: "${reel.title}" — ${reel.comments} learner notes`);
    };
    document.getElementById("reel-share-btn").onclick = () => {
      openShareModal(state.posts[state.activeReelIndex % state.posts.length].id);
    };
    document.getElementById("reel-prev-btn").onclick = () => {
      state.activeReelIndex = (state.activeReelIndex - 1 + state.reels.length) % state.reels.length;
      state.reelPaused = false;
      renderReelsView(container);
    };
    document.getElementById("reel-next-btn").onclick = () => {
      state.activeReelIndex = (state.activeReelIndex + 1) % state.reels.length;
      state.reelPaused = false;
      renderReelsView(container);
    };
  }

  /* ------------------------------------------------------------------------
     VIEW 4: MESSAGES (2-Pane Study Groups & Interactive AI Tutors)
     ------------------------------------------------------------------------ */
  function renderMessagesView(container) {
    const acc = currentAccount();
    const activeThread = state.dmThreads.find((t) => t.id === state.activeDmId) || state.dmThreads[0];
    activeThread.unread = false;
    const activeEd = getEducator(activeThread.user);

    container.innerHTML = `
      <h1 class="sr-only">Study Groups and Tutor Messages</h1>
      <div class="ig-dm-layout">
        <section class="ig-dm-sidebar ${state.mobileDmShowingChat ? "mobile-hidden" : ""}">
          <div class="ig-dm-sidebar-header">
            <span class="ig-dm-user-heading">${escHtml(acc.username)} <span style="font-size:14px">⌄</span></span>
            <button id="dm-new-study-btn" title="Start study chat" style="width:24px;height:24px">${ICONS.create}</button>
          </div>
          <div class="ig-dm-subtabs">
            <strong style="font-size:16px">Messages</strong>
            <span style="font-size:13px;color:var(--ig-secondary-text);font-weight:600">Study Rooms</span>
          </div>
          <div class="ig-dm-threads">
            ${state.dmThreads.map((t) => {
              const ed = getEducator(t.user);
              const last = t.messages[t.messages.length - 1];
              const preview = last ? (last.sharedPostId ? "Shared a lesson card" : last.text) : t.role;
              return `<button class="ig-dm-thread-item ${t.id === activeThread.id ? "active" : ""} ${t.unread ? "unread" : ""}" data-select-dm="${t.id}">
                <div class="ig-dm-avatar-wrap">
                  <div class="ig-avatar" style="width:56px;height:56px;background:${ed.avatarBg};font-size:16px">${ed.initials}</div>
                  ${t.online ? `<span class="ig-online-dot"></span>` : ""}
                </div>
                <div class="ig-dm-thread-meta">
                  <div class="ig-dm-thread-name">${escHtml(ed.name)}</div>
                  <div class="ig-dm-thread-preview">${escHtml(preview)} · ${t.time}</div>
                </div>
                ${t.unread ? `<span class="ig-unread-blue-dot"></span>` : ""}
              </button>`;
            }).join("")}
          </div>
        </section>

        <section class="ig-dm-chat-pane ${!state.mobileDmShowingChat ? "mobile-hidden" : ""}">
          <header class="ig-dm-chat-header">
            <div class="ig-dm-chat-user">
              <button class="ig-sec-btn" id="dm-mobile-back" style="display:none;padding:6px 10px">←</button>
              <div class="ig-avatar" style="width:44px;height:44px;background:${activeEd.avatarBg};font-size:14px">${activeEd.initials}</div>
              <div>
                <div class="ig-username">${escHtml(activeEd.name)}</div>
                <div style="font-size:12px;color:var(--ig-secondary-text)">${activeThread.online ? "Active now" : "Active 1h ago"} • ${escHtml(activeThread.role)}</div>
              </div>
            </div>
            <div class="ig-dm-chat-actions">
              <button class="ig-sec-btn" style="font-size:12px;padding:6px 12px" id="dm-quiz-me-btn">Quiz Me</button>
            </div>
          </header>

          <div class="ig-dm-messages" id="dm-messages-scroll">
            ${activeThread.messages.map((m) => {
              if (m.sharedPostId) {
                const sp = state.posts.find((p) => p.id === m.sharedPostId);
                if (sp) {
                  return `<div class="ig-dm-bubble-row ${m.from === "me" ? "me" : ""}">
                    <div class="ig-dm-shared-card" data-open-post="${sp.id}">
                      <img src="${sp.image}" alt="${escHtml(sp.title)}" />
                      <div class="ig-dm-shared-card-body">
                        <strong>@${escHtml(sp.author)}</strong>
                        <div style="margin-top:3px">${escHtml(sp.title)}</div>
                      </div>
                    </div>
                  </div>`;
                }
              }
              return `<div class="ig-dm-bubble-row ${m.from === "me" ? "me" : ""}">
                ${m.from !== "me" ? `<div class="ig-avatar" style="width:28px;height:28px;background:${activeEd.avatarBg};font-size:10px">${activeEd.initials}</div>` : ""}
                <div class="ig-dm-bubble">${escHtml(m.text)}</div>
              </div>`;
            }).join("")}
          </div>

          <div class="ig-dm-quick-prompts">
            ${activeThread.prompts.map((pr) => `<button class="ig-dm-prompt-chip" data-dm-prompt="${escHtml(pr)}">${escHtml(pr)}</button>`).join("")}
          </div>

          <div class="ig-dm-composer-wrap">
            <form class="ig-dm-composer" id="dm-send-form">
              <input id="dm-input" type="text" placeholder="Ask ${escHtml(activeEd.name)} a question..." autocomplete="off" />
              <button type="submit" class="ig-text-blue-btn">Send</button>
            </form>
          </div>
        </section>
      </div>
    `;

    // Show back button on narrow mobile screens
    const backBtn = document.getElementById("dm-mobile-back");
    if (window.innerWidth < 768) backBtn.style.display = "inline-flex";
    backBtn.onclick = () => {
      state.mobileDmShowingChat = false;
      renderMessagesView(container);
    };

    const scrollBox = document.getElementById("dm-messages-scroll");
    scrollBox.scrollTop = scrollBox.scrollHeight;

    document.getElementById("dm-send-form").onsubmit = (e) => {
      e.preventDefault();
      const input = document.getElementById("dm-input");
      const val = input.value.trim();
      if (!val) return;
      sendDmMessage(activeThread.id, val);
    };

    document.getElementById("dm-quiz-me-btn").onclick = () => {
      sendDmMessage(activeThread.id, "Give me a quick conceptual quiz question!");
    };

    document.getElementById("dm-new-study-btn").onclick = () => {
      showToast("Pick any tutor thread on the left or share a lesson from the feed!");
    };
  }

  function sendDmMessage(threadId, text) {
    const thread = state.dmThreads.find((t) => t.id === threadId);
    if (!thread) return;
    thread.messages.push({ from: "me", text, time: "Just now" });
    thread.time = "Now";
    renderMain();

    // Generate thoughtful educational tutor response
    setTimeout(() => {
      const lower = text.toLowerCase();
      let reply = "Great question! Break it down into first principles: identify what stays conserved, check the boundary conditions, and test extreme values.";
      if (lower.includes("snell") || lower.includes("prism") || lower.includes("sky") || lower.includes("dispersion")) {
        reply = "Remember n₁·sin(θ₁) = n₂·sin(θ₂)! Short wavelengths (blue/violet) interact more strongly with electron clouds, so they scatter strongly in air (Rayleigh λ⁻⁴ → blue sky!) and bend steepest in glass.";
      } else if (lower.includes("big-o") || lower.includes("adder") || lower.includes("binary") || lower.includes("algo")) {
        reply = "Big-O bounds worst-case growth as n → ∞, while Big-Omega (Ω) bounds the best-case floor. For binary arithmetic: chain two Half-Adders + an OR gate to build a Full-Adder handling Carry-In!";
      } else if (lower.includes("atp") || lower.includes("chemio") || lower.includes("mitosis") || lower.includes("glucose")) {
        reply = "One molecule of glucose yields ~30–32 ATP total: 2 from glycolysis, 2 from the Citric Acid Cycle, and ~26–28 from oxidative phosphorylation powered by the mitochondrial proton gradient!";
      } else if (lower.includes("roman") || lower.includes("dome") || lower.includes("concrete") || lower.includes("buttress")) {
        reply = "Roman marine concrete contained volcanic ash (pozzolana) and quicklime clasts: when micro-cracks let water in, dissolved calcium recrystallizes inside the crack, literally self-healing the stone!";
      } else if (lower.includes("quiz")) {
        reply = "Quick challenge: If you double the wavelength of light, does Rayleigh scattering become (A) 2× weaker, (B) 4× weaker, or (C) 16× weaker? Reply A, B, or C!";
      } else if (lower === "c" || lower.includes("16")) {
        reply = "Correct! Because scattering scales with λ⁻⁴, doubling λ drops scattering by 2⁴ = 16×. +15 XP!";
        awardXp(15, "Tutor Challenge Solved");
      }
      thread.messages.push({ from: "them", text: reply, time: "Just now" });
      if (state.view === "messages") renderMain();
      renderChrome();
    }, 520);
  }

  /* ------------------------------------------------------------------------
     VIEW 5: PROFILE (Learner Portfolio, Highlights, Posts / Saved / Quizzes)
     ------------------------------------------------------------------------ */
  function renderProfileView(container) {
    const acc = currentAccount();
    const myPosts = state.posts.filter((p) => p.author === acc.username || p.isUserCreated);
    const savedPosts = state.posts.filter((p) => p.saved);
    const completedQuizzes = state.posts.filter((p) => state.quizAnswers[p.id] !== undefined);

    let tabContent = "";
    if (state.profileTab === "posts") {
      const gridItems = myPosts.length ? myPosts : state.posts.slice(0, 6);
      tabContent = `
        ${!myPosts.length ? `<div class="ig-saved-banner">
          <div>
            <strong>Create your first Study Post</strong>
            <div style="font-size:13px;color:var(--ig-secondary-text)">Publish visual flashcards, formulas, and mini-quizzes to your profile grid.</div>
          </div>
          <button class="ig-primary-btn" id="profile-create-btn">+ Create Post</button>
        </div>` : ""}
        <div class="ig-profile-grid">
          ${gridItems.map((p) => `
            <div class="ig-explore-tile" data-open-post="${p.id}">
              <img src="${p.image}" alt="${escHtml(p.title)}" />
              <span class="ig-tile-topic-label">${escHtml(p.subject)}</span>
              <div class="ig-tile-hover">
                <span class="ig-tile-stat"><span style="width:18px;height:18px;display:inline-flex">${ICONS.heart(true)}</span>${formatCount(p.likes)}</span>
              </div>
            </div>
          `).join("")}
        </div>
      `;
    } else if (state.profileTab === "saved") {
      tabContent = `
        <div class="ig-saved-banner">
          <div>
            <strong>Saved Study Decks (${savedPosts.length} cards)</strong>
            <div style="font-size:13px;color:var(--ig-secondary-text)">Turn your bookmarked lessons into an active spaced-repetition flashcard review.</div>
          </div>
          <button class="ig-primary-btn" id="launch-flashcards-btn">Review Flashcards (${Math.max(savedPosts.length, 3)})</button>
        </div>
        <div class="ig-profile-grid">
          ${savedPosts.length ? savedPosts.map((p) => `
            <div class="ig-explore-tile" data-open-post="${p.id}">
              <img src="${p.image}" alt="${escHtml(p.title)}" />
              <span class="ig-tile-topic-label">${escHtml(p.deck || p.subject)}</span>
              <div class="ig-tile-hover">
                <span class="ig-tile-stat">${escHtml(p.subject)}</span>
              </div>
            </div>
          `).join("") : `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--ig-secondary-text)">Bookmark any lesson in the feed to save it here.</div>`}
        </div>
      `;
    } else {
      const correctCount = completedQuizzes.filter((p) => state.quizAnswers[p.id] === p.quiz.correctIndex).length;
      tabContent = `
        <div class="ig-saved-banner">
          <div>
            <strong>Quiz Mastery Score: ${completedQuizzes.length ? Math.round((correctCount / completedQuizzes.length) * 100) : 0}%</strong>
            <div style="font-size:13px;color:var(--ig-secondary-text)">${correctCount} of ${completedQuizzes.length} attempted lesson quizzes answered accurately.</div>
          </div>
          <button class="ig-sec-btn" id="profile-stats-open-btn">View Full Analytics</button>
        </div>
        <div class="ig-profile-grid">
          ${state.posts.map((p) => {
            const ans = state.quizAnswers[p.id];
            const status = ans === undefined ? "Pending" : (ans === p.quiz.correctIndex ? "✓ Mastered" : "Review Again");
            const badgeBg = ans === undefined ? "rgba(0,0,0,0.68)" : (ans === p.quiz.correctIndex ? "#15993b" : "#d93025");
            return `<div class="ig-explore-tile" data-open-post="${p.id}">
              <img src="${p.image}" alt="${escHtml(p.title)}" />
              <span class="ig-tile-topic-label" style="background:${badgeBg}">${status}</span>
              <div class="ig-tile-hover"><span>${escHtml(p.subject)} Quiz</span></div>
            </div>`;
          }).join("")}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="ig-profile-page">
        <header class="ig-profile-header">
          <div class="ig-profile-avatar-col">
            <div class="ig-profile-avatar-150">
              <div class="ig-profile-avatar-150-inner">
                <div class="ig-avatar" style="background:${acc.avatarBg};font-size:44px">${acc.initials}</div>
              </div>
            </div>
          </div>
          <div>
            <div class="ig-profile-top-row">
              <h1 class="ig-profile-username">${escHtml(acc.username)}</h1>
              <button class="ig-sec-btn" id="profile-switch-btn">Switch Track</button>
              <button class="ig-sec-btn" id="profile-analytics-btn">Study Stats</button>
            </div>
            <div class="ig-profile-stats">
              <span><strong>${state.posts.length}</strong> lessons</span>
              <span><strong>${acc.streak}</strong> day streak</span>
              <span><strong>${acc.xp.toLocaleString()}</strong> XP</span>
            </div>
            <div class="ig-profile-bio">
              <div class="ig-profile-bio-name">${escHtml(acc.fullName)}</div>
              <div class="ig-profile-bio-cat">${escHtml(acc.category)}</div>
              <div>${escHtml(acc.bio).replace(/\n/g, "<br/>")}</div>
            </div>
          </div>
        </header>

        <!-- Study Deck Highlights -->
        <div class="ig-highlights-row">
          ${DATA.highlights.map((hl) => {
            const stIdx = DATA.stories.findIndex((s) => s.id === hl.storyId);
            return `<button class="ig-highlight-item" data-open-story="${Math.max(0, stIdx)}">
              <div class="ig-highlight-circle">
                <div class="ig-highlight-inner" style="background:${hl.color}">${hl.icon}</div>
              </div>
              <span class="ig-highlight-label">${escHtml(hl.label)}</span>
            </button>`;
          }).join("")}
        </div>

        <!-- Exact 3-Tab Bar -->
        <div class="ig-profile-tabs" role="tablist">
          <button class="ig-profile-tab ${state.profileTab === "posts" ? "active" : ""}" data-profile-tab="posts">${ICONS.gridTab} Posts</button>
          <button class="ig-profile-tab ${state.profileTab === "saved" ? "active" : ""}" data-profile-tab="saved"><span style="width:12px;height:12px;display:inline-flex">${ICONS.bookmark(false)}</span> Saved</button>
          <button class="ig-profile-tab ${state.profileTab === "quizzes" ? "active" : ""}" data-profile-tab="quizzes">${ICONS.quizTab} Quizzes</button>
        </div>

        ${tabContent}
      </div>
    `;

    document.getElementById("profile-switch-btn").onclick = switchAccount;
    document.getElementById("profile-analytics-btn").onclick = openAnalyticsModal;
    const createBtn = document.getElementById("profile-create-btn");
    if (createBtn) createBtn.onclick = openCreateModal;
    const flashBtn = document.getElementById("launch-flashcards-btn");
    if (flashBtn) flashBtn.onclick = openFlashcardDrill;
    const statBtn = document.getElementById("profile-stats-open-btn");
    if (statBtn) statBtn.onclick = openAnalyticsModal;
  }

  /* ------------------------------------------------------------------------
     FULLSCREEN STORY VIEWER (With Progress Timer & Interactive Quiz Sticker)
     ------------------------------------------------------------------------ */
  let storyTimer = null;
  let storyState = { idx: 0, cardIdx: 0, paused: false, progress: 0, answered: {} };

  function openStoryViewer(storyIdx) {
    storyState = { idx: storyIdx, cardIdx: 0, paused: false, progress: 0, answered: {} };
    renderStoryModal();
    startStoryTimer();
  }

  function closeStoryViewer() {
    clearInterval(storyTimer);
    document.getElementById("story-modal").classList.add("hidden");
    if (state.view === "home") renderMain();
  }

  function startStoryTimer() {
    clearInterval(storyTimer);
    storyState.progress = 0;
    storyTimer = setInterval(() => {
      if (storyState.paused) return;
      storyState.progress += 0.8;
      const bar = document.getElementById(`st-bar-${storyState.cardIdx}`);
      if (bar) bar.style.width = `${Math.min(100, storyState.progress)}%`;
      if (storyState.progress >= 100) {
        stepStory(1);
      }
    }, 100);
  }

  function stepStory(dir) {
    const story = DATA.stories[storyState.idx];
    if (dir > 0) {
      if (storyState.cardIdx < story.cards.length - 1) {
        storyState.cardIdx++;
      } else if (storyState.idx < DATA.stories.length - 1) {
        storyState.idx++;
        storyState.cardIdx = 0;
      } else {
        closeStoryViewer();
        return;
      }
    } else {
      if (storyState.cardIdx > 0) {
        storyState.cardIdx--;
      } else if (storyState.idx > 0) {
        storyState.idx--;
        storyState.cardIdx = 0;
      }
    }
    renderStoryModal();
    startStoryTimer();
  }

  function renderStoryModal() {
    const overlay = document.getElementById("story-modal");
    const st = DATA.stories[storyState.idx];
    state.seenStories.add(st.id);
    const ed = getEducator(st.author);
    const card = st.cards[storyState.cardIdx];
    const prevSt = DATA.stories[storyState.idx - 1];
    const nextSt = DATA.stories[storyState.idx + 1];
    const ansKey = `${st.id}-${storyState.cardIdx}`;
    const picked = storyState.answered[ansKey];

    overlay.classList.remove("hidden");
    overlay.innerHTML = `
      <div class="ig-story-logo-corner">${ICONS.wordmark}</div>
      <button class="ig-modal-close-corner" id="story-close-btn" aria-label="Close story">&times;</button>

      <div class="ig-story-stage">
        ${prevSt ? `
          <div class="ig-story-preview-card" id="story-prev-preview" style="background:${getEducator(prevSt.author).avatarBg}">
            <div class="ig-avatar" style="width:52px;height:52px;border:2px solid #fff;background:${getEducator(prevSt.author).avatarBg}">${getEducator(prevSt.author).initials}</div>
            <strong>${escHtml(prevSt.author)}</strong>
          </div>
        ` : `<div class="ig-story-preview-card" style="width:190px;visibility:hidden;opacity:0;pointer-events:none"></div>`}

        <button class="ig-story-nav-btn" id="story-step-prev" aria-label="Previous story">${ICONS.chevLeft}</button>

        <div class="ig-story-active-card">
          <img class="ig-story-bg-img" src="${st.bgImage}" alt="${escHtml(card.headline)}" />
          <div class="ig-story-gradient-scrim"></div>

          <div class="ig-story-bars">
            ${st.cards.map((_, i) => `
              <div class="ig-story-bar-track">
                <div class="ig-story-bar-fill" id="st-bar-${i}" style="width:${i < storyState.cardIdx ? 100 : (i === storyState.cardIdx ? storyState.progress : 0)}%"></div>
              </div>
            `).join("")}
          </div>

          <div class="ig-story-header">
            <div style="display:flex;align-items:center;gap:10px">
              <div class="ig-avatar" style="width:32px;height:32px;background:${ed.avatarBg};font-size:12px">${ed.initials}</div>
              <strong style="font-size:14px">${escHtml(st.author)}</strong>
              ${ed.verified ? `<span class="ig-verified">${ICONS.verified}</span>` : ""}
              <span style="opacity:0.75;font-size:13px">${st.time}</span>
            </div>
            <button class="ig-reel-pill-btn" id="story-pause-btn">${storyState.paused ? "▶" : "❚❚"}</button>
          </div>

          <div class="ig-story-body">
            <span class="ig-story-lesson-tag">${escHtml(card.tag)}</span>
            <h2 class="ig-story-headline">${escHtml(card.headline)}</h2>
            <p class="ig-story-fact">${escHtml(card.fact)}</p>

            ${card.quiz ? `
              <div class="ig-story-quiz-sticker">
                <div class="ig-story-quiz-head">${escHtml(card.quiz.question)}</div>
                <div class="ig-story-quiz-choices">
                  ${card.quiz.options.map((opt, idx) => {
                    let cls = "";
                    if (picked !== undefined) {
                      if (idx === card.quiz.correctIndex) cls = "correct";
                      else if (idx === picked) cls = "wrong";
                    }
                    return `<button class="ig-story-quiz-choice ${cls}" ${picked !== undefined ? "disabled" : ""} data-story-quiz-opt="${idx}">
                      <strong>${["A", "B", "C"][idx]}</strong>
                      <span>${escHtml(opt)}</span>
                    </button>`;
                  }).join("")}
                  ${picked !== undefined ? `<div style="font-size:12px;color:#333;padding:4px 4px 0;line-height:16px"><strong>${picked === card.quiz.correctIndex ? "✓ Correct! " : "Good try — "}</strong>${escHtml(card.quiz.explanation)}</div>` : ""}
                </div>
              </div>
            ` : ""}
          </div>

          <form class="ig-story-footer" id="story-reply-form">
            <input class="ig-story-reply-input" id="story-reply-input" type="text" placeholder="Reply to ${escHtml(st.author)}..." />
            <button type="button" id="story-heart-btn" style="color:#fff;width:28px;height:28px">${ICONS.heart(false)}</button>
          </form>
        </div>

        <button class="ig-story-nav-btn" id="story-step-next" aria-label="Next story">${ICONS.chevRight}</button>

        ${nextSt ? `
          <div class="ig-story-preview-card" id="story-next-preview" style="background:${getEducator(nextSt.author).avatarBg}">
            <div class="ig-avatar" style="width:52px;height:52px;border:2px solid #fff;background:${getEducator(nextSt.author).avatarBg}">${getEducator(nextSt.author).initials}</div>
            <strong>${escHtml(nextSt.author)}</strong>
          </div>
        ` : `<div class="ig-story-preview-card" style="width:190px;visibility:hidden;opacity:0;pointer-events:none"></div>`}
      </div>
    `;

    overlay.onclick = (e) => {
      if (e.target === overlay || e.target.classList.contains("ig-story-stage")) closeStoryViewer();
    };
    document.getElementById("story-close-btn").onclick = closeStoryViewer;
    document.getElementById("story-step-prev").onclick = () => stepStory(-1);
    document.getElementById("story-step-next").onclick = () => stepStory(1);
    const pPrev = document.getElementById("story-prev-preview");
    if (pPrev) pPrev.onclick = () => { storyState.idx--; storyState.cardIdx = 0; renderStoryModal(); startStoryTimer(); };
    const pNext = document.getElementById("story-next-preview");
    if (pNext) pNext.onclick = () => { storyState.idx++; storyState.cardIdx = 0; renderStoryModal(); startStoryTimer(); };

    document.getElementById("story-pause-btn").onclick = () => {
      storyState.paused = !storyState.paused;
      document.getElementById("story-pause-btn").textContent = storyState.paused ? "▶" : "❚❚";
    };

    document.getElementById("story-heart-btn").onclick = () => {
      showToast(`Sent appreciation to @${st.author}`);
    };

    document.getElementById("story-reply-form").onsubmit = (e) => {
      e.preventDefault();
      const val = document.getElementById("story-reply-input").value.trim();
      if (!val) return;
      showToast(`Reply sent to @${st.author}'s study inbox`);
      document.getElementById("story-reply-input").value = "";
    };

    overlay.querySelectorAll("[data-story-quiz-opt]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.storyQuizOpt);
        storyState.answered[ansKey] = idx;
        storyState.paused = true;
        if (idx === card.quiz.correctIndex) awardXp(15, "Story Quiz Solved!");
        renderStoryModal();
      };
    });
  }

  /* ------------------------------------------------------------------------
     POST DETAIL MODAL (2-Column Instagram Desktop Split View)
     ------------------------------------------------------------------------ */
  let modalPostId = null;

  function openPostModal(postId) {
    modalPostId = postId;
    renderPostModal();
  }

  function closePostModal() {
    modalPostId = null;
    document.getElementById("post-modal").classList.add("hidden");
    SIMS.stopAll("modal-");
  }

  function renderPostModal() {
    if (!modalPostId) return;
    const post = state.posts.find((p) => p.id === modalPostId);
    if (!post) return;
    const ed = getEducator(post.author);
    const totalSlides = getPostSlideCount(post);
    const curSlide = state.slideIndex[post.id] || 0;
    const overlay = document.getElementById("post-modal");
    overlay.classList.remove("hidden");

    overlay.innerHTML = `
      <button class="ig-modal-close-corner" id="post-modal-close" aria-label="Close">&times;</button>
      <div class="ig-post-modal-box">
        <div class="ig-post-modal-media">
          ${totalSlides > 1 ? `<div class="ig-slide-pill" id="modal-pill-${post.id}">${curSlide + 1}/${totalSlides}</div>` : ""}
          <div class="ig-slides-track" id="modal-track-${post.id}" style="transform:translateX(-${curSlide * 100}%)">
            ${buildPostSlidesHtml(post, "modal-")}
          </div>
          ${totalSlides > 1 ? `
            <button class="ig-carousel-arrow prev ${curSlide === 0 ? "hidden" : ""}" id="modal-prev-${post.id}" data-modal-slide="-1">${ICONS.chevLeft}</button>
            <button class="ig-carousel-arrow next ${curSlide === totalSlides - 1 ? "hidden" : ""}" id="modal-next-${post.id}" data-modal-slide="1">${ICONS.chevRight}</button>
          ` : ""}
        </div>
        <div class="ig-post-modal-right">
          <div class="ig-post-modal-head">
            <div style="display:flex;align-items:center;gap:10px">
              <div class="ig-avatar" style="width:32px;height:32px;background:${ed.avatarBg};font-size:12px">${ed.initials}</div>
              <div>
                <div class="ig-post-user-row">
                  <strong class="ig-username">${escHtml(post.author)}</strong>
                  ${ed.verified ? `<span class="ig-verified">${ICONS.verified}</span>` : ""}
                </div>
                <div style="font-size:12px;color:var(--ig-secondary-text)">${escHtml(post.location)}</div>
              </div>
            </div>
            <button class="ig-more-dots-btn" data-open-options="${post.id}">${ICONS.dots}</button>
          </div>

          <div class="ig-post-modal-comments">
            <div class="ig-modal-comment-item">
              <div class="ig-avatar" style="width:32px;height:32px;background:${ed.avatarBg};font-size:12px">${ed.initials}</div>
              <div style="font-size:14px;line-height:19px">
                <strong>${escHtml(post.author)}</strong> ${formatCaption(post.caption)}
                <div style="font-size:12px;color:var(--ig-secondary-text);margin-top:6px">${post.time}</div>
              </div>
            </div>
            ${post.comments.map((c) => {
              const ced = getEducator(c.user);
              return `<div class="ig-modal-comment-item">
                <div class="ig-avatar" style="width:32px;height:32px;background:${ced.avatarBg};font-size:11px">${ced.initials}</div>
                <div style="font-size:14px;line-height:19px">
                  <strong>${escHtml(c.user)}</strong> ${formatCaption(c.text)}
                  <div style="font-size:12px;color:var(--ig-secondary-text);margin-top:4px">${c.time}</div>
                </div>
              </div>`;
            }).join("")}
          </div>

          <div class="ig-post-modal-footer">
            <div class="ig-action-bar" style="padding:4px 0">
              <div class="ig-action-left">
                <button class="ig-action-btn ${post.liked ? "liked" : ""}" data-like-post="${post.id}">${ICONS.heart(post.liked)}</button>
                <button class="ig-action-btn" data-share-post="${post.id}">${ICONS.share}</button>
              </div>
              <div class="ig-carousel-dots" id="modal-dots-${post.id}">
                ${totalSlides > 1 ? Array.from({ length: totalSlides }, (_, i) => `<span class="ig-dot ${i === curSlide ? "active" : ""}"></span>`).join("") : ""}
              </div>
              <div class="ig-action-right">
                <button class="ig-action-btn" data-save-post="${post.id}">${ICONS.bookmark(post.saved)}</button>
              </div>
            </div>
            <div style="font-weight:600;margin-bottom:8px">${post.likes.toLocaleString()} likes</div>
            <form class="ig-comment-composer" id="modal-comment-form" style="border-top:1px solid var(--ig-separator);padding-top:10px">
              <input class="ig-comment-input" id="modal-comment-input" type="text" placeholder="Add a question or study note..." autocomplete="off" />
              <button type="submit" class="ig-comment-post-btn">Post</button>
            </form>
          </div>
        </div>
      </div>
    `;

    document.getElementById("post-modal-close").onclick = closePostModal;
    overlay.querySelectorAll("[data-modal-slide]").forEach((btn) => {
      btn.onclick = () => moveCarousel(post.id, (state.slideIndex[post.id] || 0) + Number(btn.dataset.modalSlide), "modal-");
    });

    document.getElementById("modal-comment-form").onsubmit = (e) => {
      e.preventDefault();
      const input = document.getElementById("modal-comment-input");
      const val = input.value.trim();
      if (!val) return;
      post.comments.push({ user: currentAccount().username, text: val, time: "Just now" });
      renderPostModal();
      if (state.view === "home") renderMain();
    };

    if (curSlide === 1 && post.lab) {
      setTimeout(() => mountPostLab(post.id, "modal-"), 40);
    }
  }

  /* ------------------------------------------------------------------------
     CREATE NEW STUDY POST MODAL
     ------------------------------------------------------------------------ */
  function openCreateModal() {
    const overlay = document.getElementById("create-modal");
    overlay.classList.remove("hidden");
    const covers = state.posts.slice(0, 5).map((p) => p.image);
    let selectedCover = covers[0];

    overlay.innerHTML = `
      <button class="ig-modal-close-corner" id="create-close-btn">&times;</button>
      <div class="ig-dialog-card wide">
        <div class="ig-dialog-header">
          <button id="create-cancel-btn" style="font-size:14px;color:var(--ig-secondary-text)">Cancel</button>
          <span>Create new study post</span>
          <button id="create-publish-btn" class="ig-text-blue-btn">Share</button>
        </div>
        <div class="ig-dialog-body">
          <div>
            <label class="ig-field-label">Choose Cover Visual</label>
            <div class="ig-cover-picker">
              ${covers.map((src, i) => `
                <button type="button" class="ig-cover-choice ${i === 0 ? "selected" : ""}" data-pick-cover="${src}">
                  <img src="${src}" alt="Cover option ${i + 1}" />
                </button>
              `).join("")}
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <div>
              <label class="ig-field-label" for="cp-subject">Subject Deck</label>
              <select class="ig-field-select" id="cp-subject">
                ${DATA.topics.filter((t) => t !== "All").map((t) => `<option value="${escHtml(t)}">${escHtml(t)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="ig-field-label" for="cp-formula">Key Formula / Rule (Optional)</label>
              <input class="ig-field-input" id="cp-formula" placeholder="e.g., E = h · f" />
            </div>
          </div>

          <div>
            <label class="ig-field-label" for="cp-title">Lesson Headline</label>
            <input class="ig-field-input" id="cp-title" placeholder="e.g., Why Fourier Transforms Power MP3 Audio" />
          </div>

          <div>
            <label class="ig-field-label" for="cp-caption">Caption & #hashtags</label>
            <textarea class="ig-field-textarea" id="cp-caption" rows="3" placeholder="Explain the intuition in 2-3 clear sentences... #physics #learning"></textarea>
          </div>

          <div style="border-top:1px solid var(--ig-separator);padding-top:12px">
            <label class="ig-field-label" for="cp-quiz-q">Add an Interactive Quiz Slide (Optional)</label>
            <input class="ig-field-input" id="cp-quiz-q" placeholder="Quiz question for learners..." style="margin-bottom:8px" />
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <input class="ig-field-input" id="cp-opt-a" placeholder="Option A (Correct answer)" />
              <input class="ig-field-input" id="cp-opt-b" placeholder="Option B (Distractor)" />
            </div>
          </div>
        </div>
      </div>
    `;

    const close = () => overlay.classList.add("hidden");
    document.getElementById("create-close-btn").onclick = close;
    document.getElementById("create-cancel-btn").onclick = close;

    overlay.querySelectorAll("[data-pick-cover]").forEach((btn) => {
      btn.onclick = () => {
        selectedCover = btn.dataset.pickCover;
        overlay.querySelectorAll("[data-pick-cover]").forEach((b) => b.classList.toggle("selected", b === btn));
      };
    });

    document.getElementById("create-publish-btn").onclick = () => {
      const title = document.getElementById("cp-title").value.trim() || "Quick Study Breakthrough";
      const subject = document.getElementById("cp-subject").value;
      const formula = document.getElementById("cp-formula").value.trim();
      const caption = document.getElementById("cp-caption").value.trim() || `${title} — shared from my personal study notebook! #${subject.toLowerCase().replace(/[^a-z]/g, "")} #edugram`;
      const quizQ = document.getElementById("cp-quiz-q").value.trim();
      const optA = document.getElementById("cp-opt-a").value.trim();
      const optB = document.getElementById("cp-opt-b").value.trim();

      const acc = currentAccount();
      const newId = "post-user-" + Date.now();
      const newPost = {
        id: newId,
        author: acc.username,
        location: `${subject} • Learner Study Card`,
        time: "Just now",
        subject,
        image: selectedCover,
        likes: 1,
        liked: true,
        saved: true,
        deck: subject,
        isUserCreated: true,
        title,
        notes: {
          bg: "linear-gradient(150deg, #111827 0%, #1e3a5f 100%)",
          kicker: `${subject} • Personal Study Card`,
          title,
          formula: formula || "Key Mental Model",
          points: [
            caption,
            "Saved automatically to your Study Deck for spaced-repetition flashcard review."
          ],
          footerLeft: `By @${acc.username}`,
          footerRight: quizQ ? "Swipe for Quiz →" : "Study Note"
        },
        quiz: quizQ && optA && optB ? {
          question: quizQ,
          options: [optA, optB, "None of the above"],
          correctIndex: 0,
          explanation: `Verified by @${acc.username}: "${optA}" is the key concept.`
        } : null,
        flashcard: { front: title, back: caption },
        caption,
        comments: []
      };

      state.posts.unshift(newPost);
      state.slideIndex[newId] = 0;
      close();
      state.view = "home";
      state.feedTab = "forYou";
      awardXp(30, "Published Study Post!");
      renderChrome();
      renderMain();
    };
  }

  /* ------------------------------------------------------------------------
     SHARE TO STUDY GROUP MODAL
     ------------------------------------------------------------------------ */
  function openShareModal(postId) {
    const post = state.posts.find((p) => p.id === postId);
    if (!post) return;
    const overlay = document.getElementById("share-modal");
    overlay.classList.remove("hidden");

    overlay.innerHTML = `
      <div class="ig-dialog-card">
        <div class="ig-dialog-header">
          <span></span>
          <span>Share lesson</span>
          <button id="share-close-btn" style="font-size:24px">&times;</button>
        </div>
        <div class="ig-dialog-body">
          <div style="display:flex;align-items:center;gap:12px;padding:10px;border-radius:8px;background:var(--ig-card-surface);border:1px solid var(--ig-separator)">
            <img src="${post.image}" alt="" style="width:48px;height:48px;border-radius:6px;object-fit:cover" />
            <div style="min-width:0">
              <div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escHtml(post.title)}</div>
              <div style="font-size:12px;color:var(--ig-secondary-text)">@${escHtml(post.author)} • ${escHtml(post.subject)}</div>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px">
            ${state.dmThreads.map((t) => {
              const ed = getEducator(t.user);
              return `<div style="display:flex;align-items:center;justify-content:space-between;padding:6px 0">
                <div style="display:flex;align-items:center;gap:12px">
                  <div class="ig-avatar" style="width:42px;height:42px;background:${ed.avatarBg};font-size:13px">${ed.initials}</div>
                  <div>
                    <div style="font-weight:600">${escHtml(ed.name)}</div>
                    <div style="font-size:12px;color:var(--ig-secondary-text)">${escHtml(t.role)}</div>
                  </div>
                </div>
                <button class="ig-primary-btn" style="padding:6px 16px" data-send-post-dm="${t.id}">Send</button>
              </div>`;
            }).join("")}
          </div>
        </div>
      </div>
    `;

    document.getElementById("share-close-btn").onclick = () => overlay.classList.add("hidden");
    overlay.querySelectorAll("[data-send-post-dm]").forEach((btn) => {
      btn.onclick = () => {
        const tid = btn.dataset.sendPostDm;
        const thread = state.dmThreads.find((t) => t.id === tid);
        if (thread) {
          thread.messages.push({ from: "me", sharedPostId: post.id, time: "Just now" });
          thread.messages.push({ from: "them", text: `Awesome share! Want to break down "${post.title}" together or run a quick quiz on it?`, time: "Just now" });
          thread.time = "Now";
        }
        overlay.classList.add("hidden");
        showToast("Sent lesson to Study Room", "Open Chat", () => {
          state.activeDmId = tid;
          state.view = "messages";
          state.drawer = null;
          renderChrome();
          renderMain();
        });
      };
    });
  }

  /* ------------------------------------------------------------------------
     POST OPTIONS ACTION SHEET (Exact IG Centered Sheet)
     ------------------------------------------------------------------------ */
  function openOptionsModal(postId) {
    const post = state.posts.find((p) => p.id === postId);
    if (!post) return;
    const overlay = document.getElementById("options-modal");
    overlay.classList.remove("hidden");

    overlay.innerHTML = `
      <div class="ig-sheet-card">
        <button class="ig-sheet-btn" id="opt-save">${post.saved ? "Remove from Study Deck" : "Save to Study Deck"}</button>
        <button class="ig-sheet-btn" id="opt-quiz">Jump directly to Quiz Slide</button>
        <button class="ig-sheet-btn" id="opt-copy">Copy concept summary</button>
        <button class="ig-sheet-btn" id="opt-share">Share to Study Room</button>
        <button class="ig-sheet-btn" id="opt-cancel">Cancel</button>
      </div>
    `;

    const close = () => overlay.classList.add("hidden");
    document.getElementById("opt-cancel").onclick = close;
    document.getElementById("opt-save").onclick = () => { close(); toggleSavePost(postId); };
    document.getElementById("opt-quiz").onclick = () => {
      close();
      moveCarousel(postId, getPostSlideCount(post) - 1);
    };
    document.getElementById("opt-copy").onclick = () => {
      close();
      if (navigator.clipboard) navigator.clipboard.writeText(`${post.title}: ${post.flashcard ? post.flashcard.back : post.caption}`).catch(() => {});
      showToast("Concept summary copied to clipboard");
    };
    document.getElementById("opt-share").onclick = () => { close(); openShareModal(postId); };
  }

  /* ------------------------------------------------------------------------
     FLASHCARD SPACED-REPETITION DRILL MODAL & LEARNING ANALYTICS MODAL
     ------------------------------------------------------------------------ */
  function openFlashcardDrill() {
    const deck = state.posts.filter((p) => p.saved && p.flashcard);
    const cards = deck.length >= 2 ? deck : state.posts.filter((p) => p.flashcard).slice(0, 5);
    let idx = 0;
    let flipped = false;
    let mastered = 0;

    const overlay = document.getElementById("utility-modal");
    overlay.classList.remove("hidden");

    function drawCard() {
      const item = cards[idx];
      overlay.innerHTML = `
        <div class="ig-dialog-card">
          <div class="ig-dialog-header">
            <span style="font-size:13px;color:var(--ig-secondary-text)">Card ${idx + 1} / ${cards.length}</span>
            <span>Daily Flashcard Drill</span>
            <button id="util-close-btn" style="font-size:24px">&times;</button>
          </div>
          <div class="ig-dialog-body">
            <div class="ig-flashcard-scene" id="fc-scene">
              <div class="ig-flashcard-inner ${flipped ? "flipped" : ""}" id="fc-inner">
                <div class="ig-flashcard-face">
                  <span class="ig-topic-chip" style="font-size:11px;padding:4px 10px">${escHtml(item.subject)}</span>
                  <div style="font-size:18px;font-weight:700;line-height:24px">${escHtml(item.flashcard.front)}</div>
                  <div style="font-size:12px;color:var(--ig-secondary-text);margin-top:8px">Tap card to reveal answer</div>
                </div>
                <div class="ig-flashcard-face ig-flashcard-back">
                  <span style="font-size:11px;font-weight:700;letter-spacing:0.9px;text-transform:uppercase;color:#7dd3fc">Core Intuition</span>
                  <div style="font-size:15px;line-height:22px">${escHtml(item.flashcard.back)}</div>
                </div>
              </div>
            </div>

            <div style="display:flex;gap:10px;justify-content:center">
              <button class="ig-sec-btn" style="flex:1" id="fc-again">Review Again</button>
              <button class="ig-primary-btn" style="flex:1" id="fc-gotit">Got It (+10 XP)</button>
            </div>
          </div>
        </div>
      `;

      document.getElementById("util-close-btn").onclick = () => overlay.classList.add("hidden");
      document.getElementById("fc-scene").onclick = () => {
        flipped = !flipped;
        document.getElementById("fc-inner").classList.toggle("flipped", flipped);
      };
      document.getElementById("fc-again").onclick = () => {
        idx = (idx + 1) % cards.length;
        flipped = false;
        drawCard();
      };
      document.getElementById("fc-gotit").onclick = () => {
        mastered++;
        if (idx < cards.length - 1) {
          idx++;
          flipped = false;
          drawCard();
        } else {
          overlay.classList.add("hidden");
          awardXp(mastered * 10, `Completed ${mastered}-card Flashcard Drill!`);
          renderMain();
        }
      };
    }
    drawCard();
  }

  function openAnalyticsModal() {
    const acc = currentAccount();
    const overlay = document.getElementById("utility-modal");
    overlay.classList.remove("hidden");
    const savedCount = state.posts.filter((p) => p.saved).length;
    const quizCount = Object.keys(state.quizAnswers).length;
    const subjects = [
      { name: "Physics & Optics", pct: 84 },
      { name: "Architecture & History", pct: 76 },
      { name: "Biology & Cell Systems", pct: 68 },
      { name: "Computer Science", pct: 91 }
    ];

    overlay.innerHTML = `
      <div class="ig-dialog-card">
        <div class="ig-dialog-header">
          <span></span>
          <span>Your Learning Activity</span>
          <button id="util-close-btn" style="font-size:24px">&times;</button>
        </div>
        <div class="ig-dialog-body">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;text-align:center">
            <div style="padding:14px;border-radius:10px;background:var(--ig-card-surface);border:1px solid var(--ig-separator)">
              <div style="font-size:22px;font-weight:700">${acc.streak}d</div>
              <div style="font-size:12px;color:var(--ig-secondary-text)">Day Streak</div>
            </div>
            <div style="padding:14px;border-radius:10px;background:var(--ig-card-surface);border:1px solid var(--ig-separator)">
              <div style="font-size:22px;font-weight:700">${acc.xp.toLocaleString()}</div>
              <div style="font-size:12px;color:var(--ig-secondary-text)">Total XP</div>
            </div>
            <div style="padding:14px;border-radius:10px;background:var(--ig-card-surface);border:1px solid var(--ig-separator)">
              <div style="font-size:22px;font-weight:700">${savedCount} / ${quizCount}</div>
              <div style="font-size:12px;color:var(--ig-secondary-text)">Saved / Quizzes</div>
            </div>
          </div>

          <div style="font-weight:600;margin-top:4px">Topic Mastery Progress</div>
          <div style="display:flex;flex-direction:column;gap:10px">
            ${subjects.map((s) => `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px">
                  <span>${s.name}</span>
                  <span style="color:var(--ig-secondary-text)">${s.pct}%</span>
                </div>
                <div class="ig-rail-goal-bar" style="height:6px">
                  <div class="ig-rail-goal-fill" style="width:${s.pct}%"></div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
    document.getElementById("util-close-btn").onclick = () => overlay.classList.add("hidden");
  }

  /* ------------------------------------------------------------------------
     CORE INTERACTION HELPERS
     ------------------------------------------------------------------------ */
  function toggleLikePost(postId, forceLike = false) {
    const post = state.posts.find((p) => p.id === postId);
    if (!post) return;
    if (forceLike && post.liked) return;
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
    if (state.view === "home") renderMain();
    if (modalPostId === postId) renderPostModal();
  }

  function triggerDoubleTapHeart(postId) {
    toggleLikePost(postId, true);
    const burst = document.getElementById(`burst-${postId}`);
    if (burst) {
      burst.classList.remove("animate");
      void burst.offsetWidth;
      burst.classList.add("animate");
    }
  }

  function toggleSavePost(postId) {
    const post = state.posts.find((p) => p.id === postId);
    if (!post) return;
    post.saved = !post.saved;
    showToast(
      post.saved ? `Saved to ${post.deck || post.subject} Study Deck` : "Removed from Study Deck",
      post.saved ? "Review Deck" : null,
      openFlashcardDrill
    );
    if (state.view === "home" || state.view === "profile") renderMain();
    if (modalPostId === postId) renderPostModal();
  }

  function toggleFollow(username) {
    if (state.following.has(username)) {
      state.following.delete(username);
      showToast(`Unfollowed @${username}`);
    } else {
      state.following.add(username);
      showToast(`Following @${username}`);
    }
    renderChrome();
    renderMain();
  }

  function switchAccount() {
    state.accountIndex = (state.accountIndex + 1) % state.accounts.length;
    showToast(`Switched learning track to @${currentAccount().username}`);
    renderChrome();
    renderMain();
  }

  function navigate(target) {
    state.moreOpen = false;
    state.moreSubmenu = null;

    if (target === "search") {
      state.drawer = state.drawer === "search" ? null : "search";
      renderChrome();
      if (state.drawer === "search") {
        setTimeout(() => document.getElementById("drawer-search-input").focus(), 60);
      }
      return;
    }
    if (target === "notifications") {
      state.unreadNotifs = false;
      state.drawer = state.drawer === "notifications" ? null : "notifications";
      renderChrome();
      return;
    }
    if (target === "create") {
      state.drawer = null;
      renderChrome();
      openCreateModal();
      return;
    }

    state.drawer = null;
    state.view = target;
    renderChrome();
    renderMain();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ------------------------------------------------------------------------
     GLOBAL DELEGATED EVENT LISTENERS
     ------------------------------------------------------------------------ */
  document.addEventListener("click", (e) => {
    const navBtn = e.target.closest("[data-nav]");
    if (navBtn) {
      e.preventDefault();
      navigate(navBtn.dataset.nav);
      return;
    }

    const moreAct = e.target.closest("[data-more-action]");
    if (moreAct) {
      const act = moreAct.dataset.moreAction;
      if (act === "appearance") {
        state.moreSubmenu = "appearance";
        renderMorePopover();
      } else if (act === "activity") {
        state.moreOpen = false; renderMorePopover(); openAnalyticsModal();
      } else if (act === "saved") {
        state.moreOpen = false; state.profileTab = "saved"; navigate("profile");
      } else if (act === "drill") {
        state.moreOpen = false; renderMorePopover(); openFlashcardDrill();
      } else if (act === "switchAccount") {
        state.moreOpen = false; switchAccount();
      }
      return;
    }

    // Close more menu when clicking outside
    if (state.moreOpen && !e.target.closest(".ig-more-anchor")) {
      state.moreOpen = false;
      state.moreSubmenu = null;
      renderMorePopover();
    }

    const feedTab = e.target.closest("[data-feed-tab]");
    if (feedTab) {
      state.feedTab = feedTab.dataset.feedTab;
      renderMain();
      return;
    }

    const openStory = e.target.closest("[data-open-story]");
    if (openStory) {
      openStoryViewer(Number(openStory.dataset.openStory));
      return;
    }

    const slideBtn = e.target.closest("[data-slide-dir]");
    if (slideBtn) {
      const pid = slideBtn.dataset.postId;
      moveCarousel(pid, (state.slideIndex[pid] || 0) + Number(slideBtn.dataset.slideDir));
      return;
    }

    const pinBtn = e.target.closest("[data-toggle-pins]");
    if (pinBtn) {
      e.stopPropagation();
      const pid = pinBtn.dataset.togglePins;
      state.pinsVisible[pid] = !state.pinsVisible[pid];
      pinBtn.classList.toggle("active", state.pinsVisible[pid]);
      const layer = document.getElementById(`pins-${pid}`);
      const mLayer = document.getElementById(`modal-pins-${pid}`);
      if (layer) layer.classList.toggle("hidden", !state.pinsVisible[pid]);
      if (mLayer) mLayer.classList.toggle("hidden", !state.pinsVisible[pid]);
      return;
    }

    const labToggle = e.target.closest("[data-lab-toggle]");
    if (labToggle) {
      const pid = labToggle.dataset.labToggle;
      const cid = labToggle.dataset.ctrlId;
      const prefix = labToggle.dataset.prefix || "";
      state.labParams[pid][cid] = !state.labParams[pid][cid];
      const val = state.labParams[pid][cid];
      labToggle.classList.toggle("active", val);
      labToggle.textContent = labToggle.textContent.replace(/= [01]/, val ? "= 1" : "= 0");
      mountPostLab(pid, prefix);
      return;
    }

    const quizBtn = e.target.closest("[data-answer-quiz]");
    if (quizBtn) {
      const pid = quizBtn.dataset.answerQuiz;
      const idx = Number(quizBtn.dataset.optIdx);
      const post = state.posts.find((p) => p.id === pid);
      if (!post || state.quizAnswers[pid] !== undefined) return;
      state.quizAnswers[pid] = idx;
      if (idx === post.quiz.correctIndex) {
        awardXp(25, `Mastered ${post.subject} Quiz!`);
      } else {
        showToast("Check the explanation and save this card to review later.");
      }
      if (state.view === "home") renderMain();
      if (modalPostId === pid) renderPostModal();
      return;
    }

    const jumpQuiz = e.target.closest("[data-jump-quiz]");
    if (jumpQuiz) {
      const pid = jumpQuiz.dataset.jumpQuiz;
      const post = state.posts.find((p) => p.id === pid);
      if (post) moveCarousel(pid, getPostSlideCount(post) - 1);
      return;
    }

    const likeBtn = e.target.closest("[data-like-post]");
    if (likeBtn) {
      toggleLikePost(likeBtn.dataset.likePost);
      return;
    }

    const saveBtn = e.target.closest("[data-save-post]");
    if (saveBtn) {
      toggleSavePost(saveBtn.dataset.savePost);
      return;
    }

    const shareBtn = e.target.closest("[data-share-post]");
    if (shareBtn) {
      openShareModal(shareBtn.dataset.sharePost);
      return;
    }

    const optBtn = e.target.closest("[data-open-options]");
    if (optBtn) {
      openOptionsModal(optBtn.dataset.openOptions);
      return;
    }

    const openPost = e.target.closest("[data-open-post]");
    if (openPost) {
      state.drawer = null;
      renderChrome();
      openPostModal(openPost.dataset.openPost);
      return;
    }

    const expandCap = e.target.closest("[data-expand-caption]");
    if (expandCap) {
      state.expandedCaptions.add(expandCap.dataset.expandCaption);
      renderMain();
      return;
    }

    const followBtn = e.target.closest("[data-follow-user]");
    if (followBtn) {
      toggleFollow(followBtn.dataset.followUser);
      return;
    }

    const topicBtn = e.target.closest("[data-explore-topic]");
    if (topicBtn) {
      state.exploreTopic = topicBtn.dataset.exploreTopic;
      renderMain();
      return;
    }

    const jumpTopic = e.target.closest("[data-jump-topic]");
    if (jumpTopic) {
      state.exploreTopic = jumpTopic.dataset.jumpTopic;
      navigate("explore");
      return;
    }

    const profTab = e.target.closest("[data-profile-tab]");
    if (profTab) {
      state.profileTab = profTab.dataset.profileTab;
      renderMain();
      return;
    }

    const dmItem = e.target.closest("[data-select-dm]");
    if (dmItem) {
      state.activeDmId = dmItem.dataset.selectDm;
      state.mobileDmShowingChat = true;
      renderChrome();
      renderMain();
      return;
    }

    const dmPrompt = e.target.closest("[data-dm-prompt]");
    if (dmPrompt) {
      sendDmMessage(state.activeDmId, dmPrompt.dataset.dmPrompt);
      return;
    }

    const hashClick = e.target.closest("[data-hashtag]");
    if (hashClick) {
      state.searchQuery = hashClick.dataset.hashtag.replace("#", "");
      if (!state.recentSearches.includes(hashClick.dataset.hashtag)) {
        state.recentSearches.unshift(hashClick.dataset.hashtag);
      }
      state.drawer = "search";
      renderChrome();
      return;
    }

    const recentBtn = e.target.closest("[data-recent-term]");
    if (recentBtn) {
      state.searchQuery = recentBtn.dataset.recentTerm.replace("#", "");
      renderSearchDrawer();
      return;
    }

    const toastInfo = e.target.closest("[data-toast-info]");
    if (toastInfo) {
      e.preventDefault();
      showToast(toastInfo.dataset.toastInfo);
      return;
    }
  });

  // Double-click anywhere on slide media to trigger iconic Instagram Heart burst
  document.addEventListener("dblclick", (e) => {
    const dbl = e.target.closest("[data-dbl-like]");
    if (dbl && !e.target.closest("button")) {
      triggerDoubleTapHeart(dbl.dataset.dblLike);
    }
  });

  // Live range sliders for interactive canvas labs & comment input visibility
  document.addEventListener("input", (e) => {
    const rng = e.target.closest("[data-lab-range]");
    if (rng) {
      const pid = rng.dataset.labRange;
      const cid = rng.dataset.ctrlId;
      const prefix = rng.dataset.prefix || "";
      state.labParams[pid][cid] = Number(rng.value);
      mountPostLab(pid, prefix);
      return;
    }

    if (e.target.classList.contains("ig-comment-input")) {
      const form = e.target.closest("[data-comment-form]");
      if (form) {
        const btn = form.querySelector(".ig-comment-post-btn");
        if (btn) btn.classList.toggle("hidden", !e.target.value.trim());
      }
    }
  });

  // Inline post comment submission
  document.addEventListener("submit", (e) => {
    const form = e.target.closest("[data-comment-form]");
    if (form) {
      e.preventDefault();
      const pid = form.dataset.commentForm;
      const input = form.querySelector(".ig-comment-input");
      const val = input.value.trim();
      if (!val) return;
      const post = state.posts.find((p) => p.id === pid);
      if (post) {
        post.comments.push({ user: currentAccount().username, text: val, time: "Just now" });
        renderMain();
      }
    }
  });

  // Static shell button listeners
  document.getElementById("sidebar-logo-btn").onclick = () => navigate("home");
  document.getElementById("mobile-logo-btn").onclick = () => navigate("home");
  document.getElementById("mobile-notif-btn").onclick = () => navigate("notifications");
  document.getElementById("nav-drill-btn").onclick = openFlashcardDrill;
  document.getElementById("nav-more-btn").onclick = (e) => {
    e.stopPropagation();
    state.moreOpen = !state.moreOpen;
    state.moreSubmenu = null;
    renderMorePopover();
  };

  document.getElementById("drawer-backdrop").onclick = () => {
    state.drawer = null;
    renderChrome();
  };

  document.getElementById("drawer-search-input").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderSearchDrawer();
  });
  document.getElementById("drawer-search-clear").onclick = () => {
    state.searchQuery = "";
    renderSearchDrawer();
    document.getElementById("drawer-search-input").focus();
  };

  document.getElementById("mobile-search-input").addEventListener("focus", () => {
    state.drawer = "search";
    renderChrome();
    setTimeout(() => document.getElementById("drawer-search-input").focus(), 50);
  });

  // Close overlays when clicking dark backdrop or pressing Escape
  ["post-modal", "create-modal", "share-modal", "options-modal", "utility-modal"].forEach((id) => {
    document.getElementById(id).addEventListener("click", (e) => {
      if (e.target.id === id) {
        if (id === "post-modal") closePostModal();
        else e.target.classList.add("hidden");
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!document.getElementById("story-modal").classList.contains("hidden")) closeStoryViewer();
      else if (modalPostId) closePostModal();
      else if (state.drawer) { state.drawer = null; renderChrome(); }
      else {
        ["create-modal", "share-modal", "options-modal", "utility-modal"].forEach((id) => {
          document.getElementById(id).classList.add("hidden");
        });
      }
    }
  });

  // Initial Boot
  applyTheme();
  renderChrome();
  renderMain();
})();
