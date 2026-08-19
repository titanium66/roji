(function () {
  const LANGS = { en: { dir: "ltr", html: "en" }, ar: { dir: "rtl", html: "ar" }, ku: { dir: "rtl", html: "ckb" } };

  const state = {
    lang: localStorage.getItem("narnj_lang") || "ku",
    city: localStorage.getItem("narnj_city") || "iraq",
    favs: JSON.parse(localStorage.getItem("narnj_favs") || "[]"),
    layout: "grid"
  };

  function t(key, vars) {
    const table = window.NARNJ_I18N[state.lang] || window.NARNJ_I18N.en;
    let s = table[key] || window.NARNJ_I18N.en[key] || key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.replace("{" + k + "}", vars[k]); });
    return s;
  }

  function catName(id) {
    return (window.NARNJ_CAT_I18N[id] && window.NARNJ_CAT_I18N[id][state.lang]) || id;
  }

  function cityName(id) {
    return (window.NARNJ_CITY_I18N[id] && window.NARNJ_CITY_I18N[id][state.lang]) || id;
  }

  function locLabel() {
    return state.city === "iraq" ? t("iraq") : cityName(state.city);
  }

  function applyLang() {
    if (!LANGS[state.lang]) state.lang = "ku";
    const meta = LANGS[state.lang];
    document.documentElement.lang = meta.html;
    document.documentElement.dir = meta.dir;
    document.title = t("siteName") + " — " + t("tagline");
    localStorage.setItem("narnj_lang", state.lang);
  }

  function setLang(lang) {
    state.lang = lang;
    applyLang();
    render();
  }

  function setCity(id) {
    state.city = id;
    localStorage.setItem("narnj_city", id);
    closeModals();
    render();
  }

  function params() {
    return new URLSearchParams(location.search);
  }

  function formatPrice(ad) {
    const n = Number(ad.price).toLocaleString("en-US");
    return ad.currency === "IQD" ? n + " IQD" : "$" + n;
  }

  function timeAgo(hours) {
    if (hours < 1) return t("justNow");
    if (hours < 24) return t("hoursAgo", { n: Math.max(1, Math.round(hours)) });
    if (hours < 24 * 7) return t("daysAgo", { n: Math.round(hours / 24) });
    if (hours < 24 * 30) return t("weeksAgo", { n: Math.round(hours / (24 * 7)) });
    return t("monthsAgo", { n: Math.round(hours / (24 * 30)) });
  }

  function areaText(ad) {
    return (ad.area && ad.area[state.lang]) || "";
  }

  function adHref(id) {
    return "ad.html?id=" + encodeURIComponent(id);
  }

  function searchHref(extra) {
    const p = new URLSearchParams(extra || {});
    return "search.html" + (p.toString() ? "?" + p.toString() : "");
  }

  function pinIcon() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>`;
  }

  function searchIcon() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`;
  }

  function carIcon() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 15l2.2-6.2A2 2 0 018.1 7h7.8a2 2 0 011.9 1.8L20 15"/><path d="M3 15h18v3H3z"/><circle cx="7.5" cy="18.5" r="1.5"/><circle cx="16.5" cy="18.5" r="1.5"/></svg>`;
  }

  function homeIcon() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/></svg>`;
  }

  function heartIcon(on) {
    return `<svg viewBox="0 0 24 24" width="18" height="18" fill="${on ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M12 20s-7-4.6-9-9.2C1.4 7.2 4 4 7.4 4c2 0 3.4 1.2 4.6 2.8C13.2 5.2 14.6 4 16.6 4 20 4 22.6 7.2 21 10.8 19 15.4 12 20 12 20z"/></svg>`;
  }

  function filteredAds(opts) {
    opts = opts || {};
    let list = window.NARNJ_ADS.slice();
    if (state.city !== "iraq") list = list.filter((a) => a.city === state.city);
    if (opts.cat) list = list.filter((a) => a.cat === opts.cat || a.sub === opts.cat);
    if (opts.q) {
      const q = opts.q.toLowerCase();
      list = list.filter((a) => {
        const blob = [a.title.en, a.title.ar, a.title.ku, a.desc.en, a.cat, a.sub].join(" ").toLowerCase();
        return blob.includes(q);
      });
    }
    if (opts.vertical === "motors") list = list.filter((a) => a.cat === "vehicles" || a.cat === "bikes");
    if (opts.vertical === "property") list = list.filter((a) => a.cat === "propertySale" || a.cat === "propertyRent");
    if (opts.min) list = list.filter((a) => a.price >= opts.min);
    if (opts.max) list = list.filter((a) => a.price <= opts.max);
    if (opts.sort === "low") list.sort((a, b) => a.price - b.price);
    else if (opts.sort === "high") list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => a.hours - b.hours);
    return list;
  }

  function toggleFav(id, ev) {
    if (ev) {
      ev.preventDefault();
      ev.stopPropagation();
    }
    const i = state.favs.indexOf(id);
    if (i >= 0) state.favs.splice(i, 1);
    else state.favs.push(id);
    localStorage.setItem("narnj_favs", JSON.stringify(state.favs));
    render();
  }

  function closeModals() {
    document.querySelectorAll(".overlay, .mega, .lang-switch").forEach((el) => el.classList.remove("open"));
    const loc = document.getElementById("location-modal");
    if (loc) loc.hidden = true;
  }

  function renderHeader() {
    const q = params().get("q") || "";
    document.getElementById("header").innerHTML = `
      <header class="site-header">
        <div class="container header-main">
          <a class="brand" href="index.html">
            <img src="assets/logo.svg" alt="">
            <span class="brand-name">${t("siteName")}</span>
          </a>
          <nav class="header-verticals">
            <a class="vert-link" href="${searchHref({ v: "motors" })}">${carIcon()}<span class="vert-text">${t("motors")}</span></a>
            <a class="vert-link" href="${searchHref({ v: "property" })}">${homeIcon()}<span class="vert-text">${t("properties")}</span></a>
          </nav>
          <form class="search-cluster" action="search.html">
            <button class="location-btn" type="button" id="open-location">${pinIcon()}<span>${locLabel()}</span><svg class="chev" viewBox="0 0 12 12"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>
            <input class="search-input" name="q" value="${escapeHtml(q)}" placeholder="${t("searchPlaceholder")}" aria-label="${t("searchPlaceholder")}">
            <button class="search-submit" type="submit" aria-label="${t("searchPlaceholder")}">${searchIcon()}</button>
          </form>
          <div class="header-actions">
            <div class="lang-switch" id="lang-switch">
              <button class="lang-btn" type="button" id="lang-btn">${state.lang === "ku" ? t("kurdish") : state.lang === "ar" ? t("arabic") : "EN"}</button>
              <div class="lang-menu">
                <button type="button" data-lang="ku" class="${state.lang === "ku" ? "is-active" : ""}">${t("kurdish")}</button>
                <button type="button" data-lang="ar" class="${state.lang === "ar" ? "is-active" : ""}">${t("arabic")}</button>
                <button type="button" data-lang="en" class="${state.lang === "en" ? "is-active" : ""}">${t("english")}</button>
              </div>
            </div>
            <a class="login-link" href="login.html">${t("login")}</a>
            <a class="sell-btn" href="sell.html"><span class="plus">+</span>${t("sell")}</a>
          </div>
        </div>
        <div class="header-sub">
          <div class="container header-sub-inner">
            <button class="all-cat-btn" type="button" id="mega-btn">${t("allCategories")} <svg class="chev" viewBox="0 0 12 12"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>
            ${window.NARNJ_CATEGORIES.slice(0, 8).map((c) => `<a class="sub-link" href="${searchHref({ cat: c.id })}">${catName(c.id)}</a>`).join("")}
          </div>
        </div>
        <div class="mega" id="mega">
          <div class="container mega-grid">
            ${window.NARNJ_CATEGORIES.map((c) => `
              <div class="mega-col">
                <h3><a href="${searchHref({ cat: c.id })}">${catName(c.id)}</a></h3>
                ${c.children.map((ch) => `<a href="${searchHref({ cat: ch })}">${catName(ch)}</a>`).join("")}
              </div>`).join("")}
          </div>
        </div>
      </header>
      <div class="overlay" id="overlay"></div>
      <div class="modal" id="location-modal" hidden>
        <button class="modal-close" type="button" id="close-location" aria-label="${t("close")}">×</button>
        <h2>${t("chooseLocation")}</h2>
        <p class="lead">${t("locationHint")}</p>
        <div class="city-list">
          ${window.NARNJ_CITIES.map((c) => `<button type="button" data-city="${c.id}" class="${state.city === c.id ? "is-active" : ""}">${cityName(c.id)}</button>`).join("")}
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const popular = ["phones", "cars", "houses", "electronics", "jobs", "fashion"];
    document.getElementById("footer").innerHTML = `
      <button class="back-top" id="back-top" type="button" aria-label="${t("backToTop")}">↑</button>
      <a class="mobile-sell" href="sell.html"><span class="sell-btn"><span class="plus">+</span>${t("sell")}</span></a>
      <footer class="site-footer">
        <div class="container footer-grid">
          <div>
            <h4>${t("popularCategories")}</h4>
            ${popular.map((id) => `<a href="${searchHref({ cat: id })}">${catName(id)}</a>`).join("")}
          </div>
          <div>
            <h4>${t("trendingSearches")}</h4>
            <a href="${searchHref({ q: "iPhone" })}">${t("trending1")}</a>
            <a href="${searchHref({ q: "Toyota" })}">${t("trending2")}</a>
            <a href="${searchHref({ q: "apartment" })}">${t("trending3")}</a>
            <a href="${searchHref({ q: "land" })}">${t("trending4")}</a>
            <a href="${searchHref({ q: "Hisense" })}">${t("trending5")}</a>
          </div>
          <div>
            <h4>${t("aboutUs")}</h4>
            <a href="index.html">${t("footerAboutNarnj")}</a>
            <a href="login.html">${t("contact")}</a>
            <a href="index.html">${t("howItWorks")}</a>
            <a href="index.html">${t("safety")}</a>
          </div>
          <div>
            <h4>${t("siteName")}</h4>
            <a href="index.html">${t("help")}</a>
            <a href="index.html">${t("sitemap")}</a>
            <a href="index.html">${t("legal")}</a>
            <a href="index.html">${t("termsLink")}</a>
            <a href="index.html">${t("careers")}</a>
          </div>
          <div>
            <h4>${t("followUs")}</h4>
            <div class="socials">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Instagram">ig</a>
              <a href="#" aria-label="YouTube">yt</a>
            </div>
            <p style="margin-top:16px">${t("appSoon")}</p>
            <div class="app-badges" style="margin-top:8px;color:var(--ink)">
              <span class="app-badge" style="border-color:var(--line);color:var(--ink)">App Store</span>
              <span class="app-badge" style="border-color:var(--line);color:var(--ink)">Google Play</span>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="container footer-bottom-inner">
            <span>${t("copyright")}</span>
            <span>${t("tagline")}</span>
          </div>
        </div>
      </footer>
    `;
  }

  function cardHTML(ad, promo) {
    if (promo) {
      return `<article class="ad-card promo-card">
        <h3>${t("sellPromoTitle")}</h3>
        <p>${t("sellPromoBody")}</p>
        <a class="ghost" href="sell.html">${t("startSelling")}</a>
      </article>`;
    }
    const on = state.favs.includes(ad.id);
    const loc = [areaText(ad), cityName(ad.city)].filter(Boolean).join("، ");
    return `<a class="ad-card" href="${adHref(ad.id)}">
      <div class="ad-thumb">
        ${ad.featured ? `<span class="featured-tag">${t("featured")}</span>` : ""}
        <img src="${ad.images[0]}" alt="" loading="lazy" onerror="this.onerror=null;this.src='assets/placeholder.svg'">
        <button class="fav-btn ${on ? "is-on" : ""}" type="button" data-fav="${ad.id}" aria-label="${t("save")}">${heartIcon(on)}</button>
      </div>
      <div class="ad-body">
        <div class="ad-price">${formatPrice(ad)}</div>
        <div class="ad-title">${ad.title[state.lang]}</div>
        <div class="ad-meta"><span>${loc}</span><span>${timeAgo(ad.hours)}</span></div>
      </div>
    </a>`;
  }

  function renderHome() {
    const recent = filteredAds().slice(0, 8);
    document.getElementById("app").innerHTML = `
      <div class="container">
        <section class="cat-grid">
          ${window.NARNJ_CATEGORIES.map((c) => `
            <a class="cat-item" href="${searchHref({ cat: c.id })}">
              <div class="cat-icon">${c.icon}</div>
              <span>${catName(c.id)}</span>
            </a>`).join("")}
        </section>
        ${window.NARNJ_HOME_RAILS.map((rail) => {
          const ads = filteredAds({ cat: rail.cat }).slice(0, 4);
          if (!ads.length) return "";
          return `<section class="home-section">
            <div class="section-head">
              <h2>${t(rail.key)}</h2>
              <a class="view-more" href="${searchHref({ cat: rail.cat })}">${t("viewMore")}</a>
            </div>
            <div class="cards-row">${ads.map((a) => cardHTML(a)).join("")}</div>
          </section>`;
        }).join("")}
        <section class="home-section">
          <div class="section-head"><h2>${t("recentlyPosted")}</h2></div>
          <div class="cards-row">
            ${cardHTML(null, true)}
            ${recent.slice(0, 3).map((a) => cardHTML(a)).join("")}
          </div>
          <div class="cards-row" style="margin-top:16px">
            ${recent.slice(3, 7).map((a) => cardHTML(a)).join("")}
          </div>
        </section>
      </div>
    `;
  }

  function renderSearch() {
    const p = params();
    const opts = {
      q: p.get("q") || "",
      cat: p.get("cat") || "",
      vertical: p.get("v") || "",
      sort: p.get("sort") || "new",
      min: p.get("min") ? Number(p.get("min")) : null,
      max: p.get("max") ? Number(p.get("max")) : null
    };
    const ads = filteredAds(opts);
    const heading = opts.q
      ? `"${escapeHtml(opts.q)}"`
      : opts.cat
        ? catName(opts.cat)
        : opts.vertical === "motors"
          ? t("motors")
          : opts.vertical === "property"
            ? t("properties")
            : t("recentlyPosted");
    document.getElementById("app").innerHTML = `
      <div class="container page-wrap">
        <nav class="breadcrumb">
          <a href="index.html">${t("breadcrumbHome")}</a>
          <span>/</span>
          <span>${heading}</span>
        </nav>
        <div class="results-head">
          <div>
            <h1>${heading}</h1>
            <p class="count">${ads.length} ${t("ads")} ${t("resultsIn")} ${locLabel()}</p>
          </div>
          <div class="toolbar">
            <select class="select" id="sort-select" style="width:auto">
              <option value="new" ${opts.sort === "new" ? "selected" : ""}>${t("newest")}</option>
              <option value="low" ${opts.sort === "low" ? "selected" : ""}>${t("lowestPrice")}</option>
              <option value="high" ${opts.sort === "high" ? "selected" : ""}>${t("highestPrice")}</option>
            </select>
            <div class="layout-toggle">
              <button type="button" data-layout="grid" class="${state.layout === "grid" ? "is-active" : ""}" aria-label="${t("grid")}">▦</button>
              <button type="button" data-layout="list" class="${state.layout === "list" ? "is-active" : ""}" aria-label="${t("list")}">☰</button>
            </div>
          </div>
        </div>
        <div class="search-layout">
          <aside class="filters">
            <h3>${t("filters")}</h3>
            <div class="filter-group">
              <h4>${t("category")}</h4>
              <a class="check" href="${searchHref({ q: opts.q, v: opts.vertical })}">${t("all")}</a>
              ${window.NARNJ_CATEGORIES.map((c) => `<a class="check" href="${searchHref({ cat: c.id, q: opts.q })}">${catName(c.id)}</a>`).join("")}
            </div>
            <form class="filter-group" id="price-form">
              <h4>${t("price")}</h4>
              <div class="range-row">
                <input class="text-input" name="min" placeholder="${t("minPrice")}" value="${opts.min || ""}">
                <input class="text-input" name="max" placeholder="${t("maxPrice")}" value="${opts.max || ""}">
              </div>
              <div class="filter-actions">
                <button class="btn btn-primary" type="submit">${t("apply")}</button>
                <a class="btn btn-ghost" href="${searchHref({ cat: opts.cat, q: opts.q, v: opts.vertical })}">${t("clear")}</a>
              </div>
            </form>
          </aside>
          <div>
            ${ads.length ? `<div class="cards-grid ${state.layout}" id="results">${ads.map((a) => cardHTML(a)).join("")}</div>` : `<div class="empty">${t("noResults")}</div>`}
          </div>
        </div>
      </div>
    `;
  }

  function renderAd() {
    const id = params().get("id");
    const ad = window.NARNJ_ADS.find((a) => a.id === id) || window.NARNJ_ADS[0];
    const related = filteredAds({ cat: ad.cat }).filter((a) => a.id !== ad.id).slice(0, 4);
    const specs = Object.entries(ad.specs || {}).map(([k, v]) => {
      const label = t(k) !== k ? t(k) : (window.NARNJ_CAT_I18N[k] ? catName(k) : k);
      const value = v === "used" ? t("condUsed") : v === "new" ? t("condNew") : v;
      return `<div><dt>${label}</dt><dd>${value}</dd></div>`;
    }).join("");
    const loc = [areaText(ad), cityName(ad.city)].filter(Boolean).join("، ");
    const wa = "https://wa.me/" + ad.seller.phone.replace(/\D/g, "") + "?text=" + encodeURIComponent(ad.title[state.lang]);
    document.getElementById("app").innerHTML = `
      <div class="container page-wrap">
        <nav class="breadcrumb">
          <a href="index.html">${t("breadcrumbHome")}</a><span>/</span>
          <a href="${searchHref({ cat: ad.cat })}">${catName(ad.cat)}</a><span>/</span>
          <span>${ad.title[state.lang]}</span>
        </nav>
        <div class="ad-layout">
          <div>
            <div class="gallery">
              <img id="main-photo" src="${ad.images[0]}" alt="" onerror="this.onerror=null;this.src='assets/placeholder.svg'">
              ${ad.images.length > 1 ? `<button class="gallery-nav prev" type="button" data-dir="-1">‹</button><button class="gallery-nav next" type="button" data-dir="1">›</button>` : ""}
            </div>
            <div class="thumbs">
              ${ad.images.map((src, i) => `<button type="button" data-img="${src}" class="${i === 0 ? "is-active" : ""}"><img src="${src}" alt=""></button>`).join("")}
            </div>
            <section class="detail-card">
              <h2>${t("details")}</h2>
              <dl class="spec-grid">${specs || `<div><dt>${t("category")}</dt><dd>${catName(ad.cat)}</dd></div>`}</dl>
            </section>
            <section class="detail-card">
              <h2>${t("description")}</h2>
              <p>${ad.desc[state.lang]}</p>
            </section>
          </div>
          <aside>
            <div class="ad-panel">
              <div class="price">${formatPrice(ad)}</div>
              <h1>${ad.title[state.lang]}</h1>
              <div class="kv"><span>${loc}</span><span>${t("published")} ${timeAgo(ad.hours)}</span></div>
              <div class="seller">
                <div class="avatar">${ad.seller.name[state.lang].slice(0, 1)}</div>
                <div>
                  <strong>${ad.seller.name[state.lang]}</strong>
                  <div class="count">${t("memberSince")} ${ad.seller.since}</div>
                </div>
              </div>
              <div class="contact-row">
                <a class="btn btn-primary" href="login.html">${t("chatWithSeller")}</a>
                <a class="btn btn-whatsapp" href="${wa}" target="_blank" rel="noopener">${t("whatsapp")}</a>
                <button class="btn btn-call" type="button" id="show-phone">${t("showPhone")}</button>
              </div>
              <p class="auth-note">${t("contactHint")}</p>
            </div>
          </aside>
        </div>
        <section class="home-section">
          <div class="section-head"><h2>${t("relatedAds")}</h2></div>
          <div class="cards-row">${related.map((a) => cardHTML(a)).join("")}</div>
        </section>
      </div>
    `;
    window.__adImages = ad.images;
    window.__adIndex = 0;
    window.__adPhone = ad.seller.phone;
  }

  function renderSell() {
    document.getElementById("app").innerHTML = `
      <div class="container form-page">
        <h1>${t("postAd")}</h1>
        <p class="lead">${t("sellPromoBody")}</p>
        <form class="form-card form-grid" id="sell-form">
          <div class="field">
            <label>${t("chooseCategory")}</label>
            <div class="cat-pick" id="cat-pick">
              ${window.NARNJ_CATEGORIES.map((c, i) => `<button type="button" data-cat="${c.id}" class="${i === 0 ? "is-active" : ""}">${catName(c.id)}</button>`).join("")}
            </div>
          </div>
          <div class="field">
            <label>${t("adTitle")}</label>
            <input class="text-input" name="title" required maxlength="70">
          </div>
          <div class="field">
            <label>${t("adDescription")}</label>
            <textarea class="textarea" name="desc" rows="5" required></textarea>
          </div>
          <div class="field">
            <label>${t("photos")}</label>
            <div class="photo-drop">${t("dropPhotos")}</div>
          </div>
          <div class="range-row">
            <div class="field">
              <label>${t("price")}</label>
              <input class="text-input" name="price" type="number" min="0" required>
            </div>
            <div class="field">
              <label>${t("currency")}</label>
              <select class="select" name="currency"><option>USD</option><option>IQD</option></select>
            </div>
          </div>
          <div class="range-row">
            <div class="field">
              <label>${t("city")}</label>
              <select class="select" name="city">${window.NARNJ_CITIES.filter((c) => c.id !== "iraq").map((c) => `<option value="${c.id}">${cityName(c.id)}</option>`).join("")}</select>
            </div>
            <div class="field">
              <label>${t("phone")}</label>
              <input class="text-input" name="phone" placeholder="${t("phoneCode")}" required>
            </div>
          </div>
          <button class="btn btn-primary" type="submit">${t("submitAd")}</button>
          <p class="auth-note" id="sell-msg" hidden></p>
        </form>
      </div>
    `;
  }

  function renderLogin() {
    document.getElementById("app").innerHTML = `
      <div class="container auth-wrap">
        <div class="form-card">
          <div class="tabs">
            <button type="button" class="is-active" data-tab="login">${t("login")}</button>
            <button type="button" data-tab="signup">${t("signUp")}</button>
          </div>
          <form class="form-grid" id="auth-form">
            <p class="lead" id="auth-lead">${t("loginLead")}</p>
            <div class="field signup-only" hidden>
              <label>${t("name")}</label>
              <input class="text-input" name="name">
            </div>
            <div class="field">
              <label>${t("phone")}</label>
              <div class="phone-row">
                <input class="text-input" value="${t("phoneCode")}" readonly>
                <input class="text-input" name="phone" placeholder="750 000 0000" required>
              </div>
            </div>
            <div class="field">
              <label>${t("email")}</label>
              <input class="text-input" type="email" name="email" placeholder="you@narnj.com">
            </div>
            <div class="field">
              <label>${t("password")}</label>
              <input class="text-input" type="password" name="password" required>
            </div>
            <button class="btn btn-primary" type="submit">${t("next")}</button>
            <p class="auth-note">${t("terms")}</p>
            <p class="auth-note" id="auth-msg" hidden></p>
          </form>
        </div>
      </div>
    `;
  }

  function onDocumentClick(e) {
    const langBtn = e.target.closest("#lang-btn");
    if (langBtn) {
      document.getElementById("lang-switch")?.classList.toggle("open");
    } else if (!e.target.closest("#lang-switch")) {
      document.getElementById("lang-switch")?.classList.remove("open");
    }
    const langOpt = e.target.closest("[data-lang]");
    if (langOpt) setLang(langOpt.dataset.lang);

    if (e.target.closest("#mega-btn")) {
      document.getElementById("mega")?.classList.toggle("open");
    } else if (!e.target.closest("#mega")) {
      document.getElementById("mega")?.classList.remove("open");
    }

    if (e.target.closest("#open-location")) {
      document.getElementById("overlay")?.classList.add("open");
      const modal = document.getElementById("location-modal");
      if (modal) modal.hidden = false;
    }
    if (e.target.closest("#close-location") || e.target.closest("#overlay")) closeModals();
    const cityBtn = e.target.closest("[data-city]");
    if (cityBtn) setCity(cityBtn.dataset.city);

    const fav = e.target.closest("[data-fav]");
    if (fav) toggleFav(fav.dataset.fav, e);

    if (e.target.closest("#back-top")) window.scrollTo({ top: 0, behavior: "smooth" });

    const layoutBtn = e.target.closest("[data-layout]");
    if (layoutBtn) {
      state.layout = layoutBtn.dataset.layout;
      render();
    }

    const thumb = e.target.closest("[data-img]");
    if (thumb) {
      const main = document.getElementById("main-photo");
      if (main) main.src = thumb.dataset.img;
      document.querySelectorAll("[data-img]").forEach((b) => b.classList.remove("is-active"));
      thumb.classList.add("is-active");
    }
    const nav = e.target.closest(".gallery-nav");
    if (nav) {
      const imgs = window.__adImages || [];
      window.__adIndex = (window.__adIndex + Number(nav.dataset.dir) + imgs.length) % imgs.length;
      const main = document.getElementById("main-photo");
      if (main) main.src = imgs[window.__adIndex];
    }
    if (e.target.closest("#show-phone")) e.target.closest("#show-phone").textContent = window.__adPhone;

    const catBtn = e.target.closest("#cat-pick [data-cat]");
    if (catBtn) {
      document.querySelectorAll("#cat-pick button").forEach((b) => b.classList.remove("is-active"));
      catBtn.classList.add("is-active");
    }

    const tab = e.target.closest("[data-tab]");
    if (tab) {
      document.querySelectorAll("[data-tab]").forEach((b) => b.classList.remove("is-active"));
      tab.classList.add("is-active");
      const signup = tab.dataset.tab === "signup";
      document.querySelectorAll(".signup-only").forEach((el) => { el.hidden = !signup; });
      const lead = document.getElementById("auth-lead");
      if (lead) lead.textContent = signup ? t("signupLead") : t("loginLead");
    }
  }

  function onDocumentSubmit(e) {
    if (e.target.id === "price-form") {
      e.preventDefault();
      const fd = new FormData(e.target);
      const p = params();
      if (fd.get("min")) p.set("min", fd.get("min")); else p.delete("min");
      if (fd.get("max")) p.set("max", fd.get("max")); else p.delete("max");
      location.search = p.toString();
    }
    if (e.target.id === "sell-form") {
      e.preventDefault();
      const msg = document.getElementById("sell-msg");
      if (msg) {
        msg.hidden = false;
        msg.textContent = t("successAd");
      }
    }
    if (e.target.id === "auth-form") {
      e.preventDefault();
      const msg = document.getElementById("auth-msg");
      if (msg) {
        msg.hidden = false;
        msg.textContent = t("successAuth");
      }
    }
  }

  function onDocumentChange(e) {
    if (e.target.id === "sort-select") {
      const p = params();
      p.set("sort", e.target.value);
      location.search = p.toString();
    }
  }

  let listenersBound = false;
  function bind() {
    if (listenersBound) return;
    listenersBound = true;
    document.addEventListener("click", onDocumentClick);
    document.addEventListener("submit", onDocumentSubmit);
    document.addEventListener("change", onDocumentChange);
    window.addEventListener("scroll", () => {
      document.getElementById("back-top")?.classList.toggle("show", window.scrollY > 500);
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function render() {
    applyLang();
    renderHeader();
    const page = document.body.dataset.page;
    if (page === "home") renderHome();
    else if (page === "search") renderSearch();
    else if (page === "ad") renderAd();
    else if (page === "sell") renderSell();
    else if (page === "login") renderLogin();
    renderFooter();
    bind();
  }

  document.addEventListener("DOMContentLoaded", render);
})();
