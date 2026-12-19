/* ============================================================
   INTERACTIVE PORTFOLIO & DIGITAL CV ENGINE (HARDENED)
   ============================================================ */

(() => {
  "use strict";

  const ICONS = {
    server: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`,
    cloud: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>`,
    terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    graduation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>`,
  };

  let currentLang = getSavedLang();
  let activeProjectFilter = "all";
  let activeTerminalTab = "profile";
  let typingTimer = null;
  let toastTimer = null;
  let statsAnimated = false;
  let skillsAnimated = false;

  const $ = (id) => document.getElementById(id);

  function getSavedLang() {
    try {
      const saved = localStorage.getItem("portfolio_lang");
      if (saved === "tr" || saved === "en") return saved;
    } catch {
      // Ignore storage errors in restricted webviews
    }
    return "tr";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem("portfolio_lang", lang);
    } catch {
      // Ignore storage errors
    }
  }

  // Strict HTML escaping to prevent DOM XSS
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Strict URL allowlist (blocks javascript:, data:, vbscript:, etc.)
  function safeUrl(url) {
    if (typeof url !== "string") return "#";
    const trimmed = url.trim();
    if (
      trimmed.startsWith("https://") ||
      trimmed.startsWith("mailto:") ||
      trimmed.startsWith("tel:") ||
      trimmed.startsWith("#")
    ) {
      return escapeHtml(trimmed);
    }
    return "#";
  }

  function safeLocalFile(path) {
    if (typeof path !== "string") return "";
    const trimmed = path.trim();
    return /^[a-zA-Z0-9._-]+$/.test(trimmed) ? trimmed : "";
  }

  function injectStaticIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      const key = el.getAttribute("data-icon");
      if (Object.prototype.hasOwnProperty.call(ICONS, key)) {
        el.innerHTML = ICONS[key];
      }
    });
  }

  function showToast(message) {
    const toast = $("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  // ---- Interactive 3-Tab Terminal Card ----
  function renderTerminal() {
    const tabs = PORTFOLIO_DATA.terminalTabs[currentLang] || [];
    if (!tabs.length) return;

    const currentTab = tabs.find((tb) => tb.id === activeTerminalTab) || tabs[0];
    activeTerminalTab = currentTab.id;

    const tabsEl = $("terminalTabs");
    tabsEl.innerHTML = tabs
      .map(
        (tb) => `
      <button
        type="button"
        class="terminal-tab ${tb.id === activeTerminalTab ? "active" : ""}"
        data-tab="${escapeHtml(tb.id)}"
        role="tab"
        aria-selected="${tb.id === activeTerminalTab}"
      >${escapeHtml(tb.label)}</button>`
      )
      .join("");

    tabsEl.querySelectorAll(".terminal-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTerminalTab = btn.dataset.tab;
        renderTerminal();
      });
    });

    const allowedClasses = new Set([
      "code-string",
      "code-success",
      "code-accent",
      "code-number",
    ]);

    $("terminalCode").innerHTML = currentTab.lines
      .map((line) => {
        if (line.type === "brace") {
          return `<div class="code-line"><span class="code-brace">${escapeHtml(line.text)}</span></div>`;
        }
        if (line.type === "comment") {
          return `<div class="code-line"><span class="code-comment">${escapeHtml(line.text)}</span></div>`;
        }
        if (line.type === "cmd") {
          return `<div class="code-line"><span class="code-cmd-key">${escapeHtml(line.key)}:</span> <span class="code-cmd-val">${escapeHtml(line.val)}</span></div>`;
        }
        const cls = allowedClasses.has(line.cls) ? line.cls : "code-string";
        const comma = line.last ? "" : ",";
        return `<div class="code-line indent"><span class="code-key">"${escapeHtml(line.key)}"</span>: <span class="${cls}">${escapeHtml(line.val)}</span>${comma}</div>`;
      })
      .join("");
  }

  // ---- Render Everything for Active Language ----
  function renderSite() {
    const data = PORTFOLIO_DATA;
    const lang = currentLang;
    const t = data.content[lang];
    const localize = (val) => (typeof val === "object" && val !== null ? val[lang] || "" : val || "");

    document.documentElement.lang = lang;
    document.title = `${data.profile.name} — ${data.typingRoles[lang][0]} | CV`;

    // Language buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    // Navbar & Brand
    $("navInitials").textContent = data.profile.initials;
    $("navName").textContent = data.profile.name;
    $("footerName").textContent = data.profile.name;
    $("currentYear").textContent = String(new Date().getFullYear());

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const path = el.getAttribute("data-i18n").split(".");
      let val = t;
      for (const k of path) val = val?.[k];
      if (typeof val === "string") el.textContent = val;
    });

    // Avatar (graceful fallback to initials if image ever fails)
    const avatarInner = $("avatarInner");
    const avatarPath = safeLocalFile(data.profile.avatar);
    if (avatarPath) {
      const img = document.createElement("img");
      img.src = avatarPath;
      img.alt = data.profile.name;
      img.width = 112;
      img.height = 112;
      img.decoding = "async";
      img.addEventListener("error", () => {
        avatarInner.textContent = data.profile.initials;
      });
      avatarInner.innerHTML = "";
      avatarInner.appendChild(img);
    } else {
      avatarInner.textContent = data.profile.initials;
    }

    // Availability
    $("availabilityText").textContent = data.profile.availability[lang];
    $("availabilityDot").classList.toggle("inactive", !data.profile.availability.active);

    // Floating WhatsApp & Hero Primary CTA sync
    const cleanWa = String(data.profile.whatsapp || "").replace(/\D/g, "");
    const floatingWa = $("floatingWhatsapp");
    if (floatingWa) {
      if (cleanWa) {
        floatingWa.href = `https://wa.me/${cleanWa}`;
        floatingWa.style.display = "inline-flex";
      } else {
        floatingWa.style.display = "none";
      }
    }

    const primaryCtaLink = $("primaryCtaLink");
    if (primaryCtaLink && cleanWa) {
      primaryCtaLink.href = `https://wa.me/${cleanWa}`;
    }

    // Hero Texts
    $("heroName").textContent = data.profile.name;
    $("heroBio").textContent = t.hero.bio;
    $("primaryCtaText").textContent = t.hero.primaryCta;
    $("cvCtaText").textContent = t.hero.cvCta;
    $("copyEmailText").textContent = t.hero.copyEmail;

    // Terminal Card & System Metrics
    renderTerminal();
    $("statusLabel").textContent = t.hero.statusLabel;
    $("statusValue").textContent = t.hero.statusValue;
    $("focusLabel").textContent = t.hero.focusLabel;
    $("focusValue").textContent = t.hero.focusValue;
    $("locationLabel").textContent = t.hero.locationLabel;
    $("locationValue").textContent = data.profile.location[lang];

    // Hero Social Pills
    $("heroSocials").innerHTML = data.socials
      .map((s) => {
        const href = safeUrl(s.url);
        const external = href.startsWith("https://") ? 'target="_blank" rel="noopener noreferrer"' : "";
        return `
      <a class="social-pill" href="${href}" ${external}>
        ${ICONS[s.icon] || ICONS.mail}
        <span>${escapeHtml(s.name)}</span>
      </a>`;
      })
      .join("");

    // Stats
    $("statsGrid").innerHTML = data.stats
      .map(
        (st, idx) => `
      <div class="glass-card stat-card spotlight-card">
        <div class="stat-value" data-stat-index="${idx}" data-target="${Number(st.value)}" data-decimals="${Number(st.decimals || 0)}" data-suffix="${escapeHtml(st.suffix || "")}">
          ${statsAnimated ? formatStat(st.value, st.decimals, st.suffix) : "0" + escapeHtml(st.suffix || "")}
        </div>
        <div class="stat-label">${escapeHtml(st.label[lang])}</div>
      </div>`
      )
      .join("");

    // About
    $("aboutTag").textContent = t.sections.aboutTag;
    $("aboutTitle").textContent = t.sections.aboutTitle;
    $("aboutParagraphs").innerHTML = t.sections.aboutParagraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    $("highlightsGrid").innerHTML = t.sections.highlights
      .map(
        (h) => `
      <article class="glass-card highlight-card spotlight-card reveal visible">
        <div class="highlight-icon">${ICONS[h.icon] || ICONS.server}</div>
        <h3>${escapeHtml(h.title)}</h3>
        <p>${escapeHtml(h.desc)}</p>
      </article>`
      )
      .join("");

    // Skills
    $("skillsTag").textContent = t.sections.skillsTag;
    $("skillsTitle").textContent = t.sections.skillsTitle;
    $("skillsSubtitle").textContent = t.sections.skillsSubtitle;

    $("skillsGrid").innerHTML = data.skillGroups
      .map(
        (group) => `
      <div class="glass-card skill-group spotlight-card">
        <div class="skill-group-header">
          <div class="skill-group-icon">${ICONS[group.icon] || ICONS.server}</div>
          <h3>${escapeHtml(group.title[lang])}</h3>
        </div>
        <div class="skill-list">
          ${group.items
            .map((item) => {
              const lvl = Math.max(0, Math.min(100, Number(item.level) || 0));
              return `
            <div class="skill-item">
              <div class="skill-item-head">
                <span class="skill-name">${escapeHtml(item.name)}</span>
                <span class="skill-pct">${lvl}%</span>
              </div>
              <div class="skill-bar">
                <div class="skill-fill" data-level="${lvl}" style="width: ${skillsAnimated ? lvl : 0}%"></div>
              </div>
            </div>`;
            })
            .join("")}
        </div>
      </div>`
      )
      .join("");

    $("techCloud").innerHTML = data.techBadges
      .map((badge) => `<span class="tech-pill">${escapeHtml(badge)}</span>`)
      .join("");

    // Experience Timeline
    $("experienceTag").textContent = t.sections.experienceTag;
    $("experienceTitle").textContent = t.sections.experienceTitle;

    $("experienceTimeline").innerHTML = data.experience
      .map(
        (exp) => `
      <article class="glass-card timeline-item spotlight-card">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-meta">
          <span class="timeline-period">${escapeHtml(exp.period[lang])}</span>
          <span class="timeline-location">${escapeHtml(exp.location[lang])}</span>
        </div>
        <h3 class="timeline-role">${escapeHtml(exp.role[lang])}</h3>
        <div class="timeline-company">${escapeHtml(exp.company)}</div>
        <p class="timeline-summary">${escapeHtml(exp.summary[lang])}</p>
        <ul class="timeline-points">
          ${exp.achievements[lang].map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");

    // Projects
    $("projectsTag").textContent = t.sections.projectsTag;
    $("projectsTitle").textContent = t.sections.projectsTitle;
    $("projectsSubtitle").textContent = t.sections.projectsSubtitle;
    renderProjectFilters();
    renderProjects();

    // Certifications & Education
    $("certificationsTag").textContent = t.sections.certificationsTag;
    $("certificationsTitle").textContent = t.sections.certificationsTitle;
    $("certsSubheading").textContent = t.sections.certsSubheading;
    $("eduSubheading").textContent = t.sections.eduSubheading;

    $("certsList").innerHTML = data.certifications
      .map((c) => {
        const title = localize(c.title);
        const issuer = localize(c.issuer);
        const year = localize(c.year);
        const desc = localize(c.desc);
        return `
      <article class="glass-card credential-card spotlight-card">
        <div class="credential-badge">${ICONS.award}</div>
        <div class="credential-body">
          <h4>${escapeHtml(title)}</h4>
          <div class="credential-meta">
            <span>${escapeHtml(issuer)}</span>
            ${year ? `<span>•</span><span class="credential-year">${escapeHtml(year)}</span>` : ""}
          </div>
          ${desc ? `<p class="credential-desc">${escapeHtml(desc)}</p>` : ""}
        </div>
      </article>`;
      })
      .join("");

    $("eduList").innerHTML = data.education
      .map(
        (e) => `
      <article class="glass-card credential-card spotlight-card">
        <div class="credential-badge edu">${ICONS.graduation}</div>
        <div class="credential-body">
          <h4>${escapeHtml(e.degree[lang])}</h4>
          <div class="credential-meta">
            <span>${escapeHtml(e.school[lang])}</span>
            ${e.period ? `<span>•</span><span class="credential-year">${escapeHtml(e.period)}</span>` : ""}
          </div>
        </div>
      </article>`
      )
      .join("");

    // Contact Section
    $("contactTag").textContent = t.sections.contactTag;
    $("contactTitle").textContent = t.sections.contactTitle;
    $("contactSubtitle").textContent = t.sections.contactSubtitle;
    $("quickLinksTitle").textContent = t.sections.quickLinksTitle;
    $("footerText").textContent = t.sections.footerText;
    $("backToTopText").textContent = t.sections.backToTop;

    let contactBtns = `
      <a class="btn btn-primary" href="${safeUrl(`mailto:${data.profile.email}`)}">
        <span class="btn-icon">${ICONS.mail}</span>
        <span>${escapeHtml(t.sections.sendEmailBtn)}</span>
      </a>`;

    if (cleanWa) {
      contactBtns += `
      <a class="btn btn-glass" href="https://wa.me/${cleanWa}" target="_blank" rel="noopener noreferrer">
        <span class="btn-icon">${ICONS.whatsapp}</span>
        <span>${escapeHtml(t.sections.whatsappBtn)}</span>
      </a>`;
    }
    $("contactActions").innerHTML = contactBtns;

    $("quickLinksList").innerHTML = data.socials
      .map((s) => {
        const href = safeUrl(s.url);
        const external = href.startsWith("https://") ? 'target="_blank" rel="noopener noreferrer"' : "";
        return `
      <a class="quick-link-row" href="${href}" ${external}>
        <div class="quick-link-left">
          <div class="quick-link-icon">${ICONS[s.icon] || ICONS.mail}</div>
          <div>
            <div class="quick-link-name">${escapeHtml(s.name)}</div>
            <div class="quick-link-handle">${escapeHtml(s.handle)}</div>
          </div>
        </div>
        <span class="quick-link-arrow" aria-hidden="true">↗</span>
      </a>`;
      })
      .join("");

    startTypingEffect();
    bindSpotlightCards();
    observeDynamicElements();
  }

  function renderProjectFilters() {
    const lang = currentLang;
    const t = PORTFOLIO_DATA.content[lang];
    const categories = new Map();
    categories.set("all", t.sections.filterAll);

    PORTFOLIO_DATA.projects.forEach((p) => {
      if (!categories.has(p.category)) {
        categories.set(p.category, p.categoryLabel[lang]);
      }
    });

    $("projectFilters").innerHTML = Array.from(categories.entries())
      .map(
        ([key, label]) => `
      <button
        type="button"
        class="filter-btn ${activeProjectFilter === key ? "active" : ""}"
        data-filter="${escapeHtml(key)}"
        role="tab"
        aria-selected="${activeProjectFilter === key}"
      >${escapeHtml(label)}</button>`
      )
      .join("");

    $("projectFilters").querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProjectFilter = btn.dataset.filter;
        renderProjectFilters();
        renderProjects();
        bindSpotlightCards();
      });
    });
  }

  function renderProjects() {
    const lang = currentLang;
    const filtered =
      activeProjectFilter === "all"
        ? PORTFOLIO_DATA.projects
        : PORTFOLIO_DATA.projects.filter((p) => p.category === activeProjectFilter);

    $("projectsGrid").innerHTML = filtered
      .map(
        (p) => `
      <article class="glass-card project-card spotlight-card">
        <div>
          <div class="project-top">
            <span class="project-category">${escapeHtml(p.categoryLabel[lang])}</span>
            <span class="project-metric">${escapeHtml(p.metrics[lang])}</span>
          </div>
          <h3>${escapeHtml(p.title[lang])}</h3>
          <p>${escapeHtml(p.desc[lang])}</p>
        </div>
        <div class="project-tags">
          ${p.tags.map((tag) => `<span class="project-tag">${escapeHtml(tag)}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
  }

  // ---- Zero-Shift Typing Effect ----
  function startTypingEffect() {
    clearTimeout(typingTimer);
    const el = $("typingText");
    const roles = PORTFOLIO_DATA.typingRoles[currentLang];
    if (!el || !roles || !roles.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = roles[0];
      return;
    }

    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          typingTimer = setTimeout(tick, 2200);
          return;
        }
        typingTimer = setTimeout(tick, 56);
      } else {
        charIdx--;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          typingTimer = setTimeout(tick, 300);
          return;
        }
        typingTimer = setTimeout(tick, 30);
      }
    }

    el.textContent = "";
    typingTimer = setTimeout(tick, 180);
  }

  // ---- Animated Stat Counters ----
  function formatStat(val, decimals, suffix) {
    const num = decimals ? Number(val).toFixed(decimals) : Math.round(Number(val)).toString();
    return `${num}${suffix || ""}`;
  }

  function animateStats() {
    if (statsAnimated) return;
    statsAnimated = true;

    document.querySelectorAll("[data-stat-index]").forEach((el) => {
      const target = parseFloat(el.dataset.target);
      const decimals = parseInt(el.dataset.decimals, 10) || 0;
      const suffix = el.dataset.suffix || "";
      const duration = 1200;
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatStat(target * eased, decimals, suffix);
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  function animateSkills() {
    if (skillsAnimated) return;
    skillsAnimated = true;
    document.querySelectorAll(".skill-fill").forEach((bar) => {
      bar.style.width = `${bar.dataset.level}%`;
    });
  }

  // ---- Intersection Observers ----
  let revealObserver = null;

  function setupObservers() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
      animateStats();
      animateSkills();
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            if (entry.target.id === "statsGrid") animateStats();
            if (entry.target.id === "skills") animateSkills();
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    observeDynamicElements();
  }

  function observeDynamicElements() {
    if (!revealObserver) return;
    document.querySelectorAll(".reveal:not(.visible)").forEach((el) => revealObserver.observe(el));
    const statsGrid = $("statsGrid");
    const skillsSection = $("skills");
    if (statsGrid && !statsAnimated) revealObserver.observe(statsGrid);
    if (skillsSection && !skillsAnimated) revealObserver.observe(skillsSection);
  }

  // ---- Card Spotlight Mouse Glow ----
  function bindSpotlightCards() {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    });
  }

  // ---- Scroll Progress, Sticky Nav & Active Link ----
  function setupScrollEffects() {
    const navbar = $("navbar");
    const progressBar = $("scrollProgress");
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".nav-links a"));

    function onScroll() {
      const scrollY = window.scrollY;
      navbar.classList.toggle("scrolled", scrollY > 18);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min((scrollY / docHeight) * 100, 100) : 0;
      progressBar.style.width = `${pct}%`;

      let currentId = "";
      for (const sec of sections) {
        if (scrollY >= sec.offsetTop - 150) {
          currentId = sec.id;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ---- Copy Email & CV Actions ----
  async function copyEmail() {
    const email = PORTFOLIO_DATA.profile.email;
    const msg = PORTFOLIO_DATA.content[currentLang].hero.copied;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(`${msg} (${email})`);
    } catch {
      showToast(email);
    }
  }

  function handleCvAction() {
    const cvFile = safeLocalFile(PORTFOLIO_DATA.profile.cvFile);
    if (cvFile) {
      const a = document.createElement("a");
      a.href = cvFile;
      a.download = cvFile;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else {
      animateStats();
      animateSkills();
      window.print();
    }
  }

  // ---- Battery-Friendly Interactive Network Particles Background ----
  function initNetworkCanvas() {
    const canvas = $("networkCanvas");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 26 : 54;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.7 + 1.1,
      }));
    }

    function draw() {
      if (document.visibilityState === "hidden") {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 768 ? 110 : 145;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56, 189, 248, 0.52)";
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.19;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(129, 140, 248, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const mdist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (mdist < 150) {
          const alpha = (1 - mdist / 150) * 0.34;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(draw);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && !rafId) {
        rafId = requestAnimationFrame(draw);
      }
    });

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    window.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    resize();
    rafId = requestAnimationFrame(draw);
  }

  // ---- Event Wiring ----
  function bindEvents() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if ((nextLang === "tr" || nextLang === "en") && nextLang !== currentLang) {
          currentLang = nextLang;
          saveLang(currentLang);
          renderSite();
        }
      });
    });

    const menuToggle = $("menuToggle");
    const mobileDrawer = $("mobileDrawer");

    function closeDrawer() {
      menuToggle.classList.remove("open");
      mobileDrawer.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      mobileDrawer.setAttribute("aria-hidden", "true");
    }

    menuToggle.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileDrawer.classList.contains("open")) {
        closeDrawer();
      }
    });

    $("copyEmailBtn").addEventListener("click", copyEmail);
    $("cvActionBtn").addEventListener("click", handleCvAction);

    window.addEventListener("beforeprint", () => {
      animateStats();
      animateSkills();
    });
  }

  // ---- Bootstrap ----
  document.addEventListener("DOMContentLoaded", () => {
    injectStaticIcons();
    setupObservers();
    bindEvents();
    renderSite();
    setupScrollEffects();
    initNetworkCanvas();
  });
})();
