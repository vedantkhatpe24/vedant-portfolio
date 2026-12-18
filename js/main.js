(() => {
  "use strict";

  const config = window.PORTFOLIO_CONFIG || {};
  const localProjects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const grid = document.getElementById("project-grid");
  const filterContainer = document.getElementById("project-filters");
  const dialog = document.getElementById("project-dialog");
  const dialogMedia = document.getElementById("dialog-media");
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  let allProjects = [...localProjects];
  let activeFilter = "all";

  const categoryNames = {
    editing: "VIDEO EDITING",
    cinematography: "CINEMATOGRAPHY",
    "graphic-design": "GRAPHIC DESIGN",
    photography: "PHOTOGRAPHY"
  };

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function getYouTubeEmbedUrl(value) {
    if (!value) return "";
    try {
      const url = new URL(value);
      const host = url.hostname.replace(/^www\./, "");
      let id = "";
      if (host === "youtu.be") id = url.pathname.split("/").filter(Boolean)[0] || "";
      if (host === "youtube.com" || host === "m.youtube.com") {
        if (url.pathname === "/watch") id = url.searchParams.get("v") || "";
        if (url.pathname.startsWith("/embed/")) id = url.pathname.split("/")[2] || "";
        if (url.pathname.startsWith("/shorts/")) id = url.pathname.split("/")[2] || "";
      }
      if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return "";
      return `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
    } catch (_) {
      return "";
    }
  }

  function createProjectCard(project) {
    const card = makeElement("article", project.format === "reel" ? "project-card reel-card" : "project-card");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Preview ${project.title || "project"}`);

    const thumb = makeElement("div", "project-thumb");
    const image = document.createElement("img");
    image.src = project.thumbnailUrl || "assets/images/project-fallback.svg";
    image.alt = `${project.title || "Project"} thumbnail`;
    image.loading = "lazy";
    image.onerror = () => { image.src = "assets/images/project-fallback.svg"; };
    thumb.appendChild(image);
    thumb.appendChild(makeElement("div", "thumb-overlay"));
    thumb.appendChild(makeElement("span", "play-mark", project.mediaType === "video" ? "▶" : "↗"));

    const meta = makeElement("div", "project-meta");
    meta.appendChild(makeElement("h3", "", project.title || "Untitled project"));
    meta.appendChild(makeElement("span", "project-category", project.categoryLabel || categoryNames[project.category] || "PROJECT"));

    const subline = [project.client, project.year].filter(Boolean).join(" · ");
    const sub = makeElement("p", "project-subtitle", subline);
    card.append(thumb, meta, sub);

    card.addEventListener("click", () => openProject(project));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProject(project);
      }
    });
    return card;
  }

  function renderProjects() {
    if (!grid) return;
    grid.replaceChildren();
    const visibleProjects = allProjects.filter(project => activeFilter === "all" || project.category === activeFilter);
    if (!visibleProjects.length) {
      grid.appendChild(makeElement("p", "empty-message", "New work is on its way."));
      return;
    }
    const reelGrid = document.getElementById("reel-grid");
    if (reelGrid) reelGrid.replaceChildren();
    visibleProjects.forEach(project => {
      const target = project.format === "reel" && reelGrid ? reelGrid : grid;
      target.appendChild(createProjectCard(project));
    });
    if (reelGrid) reelGrid.parentElement.hidden = !reelGrid.children.length;
  }

  function showPreviewMessage(message) {
    dialogMedia.replaceChildren(makeElement("p", "dialog-placeholder", message));
  }

  function openProject(project) {
    if (!dialog || !dialogMedia) return;
    dialogMedia.replaceChildren();
    dialogMedia.classList.toggle("is-vertical", project.format === "reel");
    const mediaUrl = project.mediaUrl || project.media_url || "";
    const mediaType = project.mediaType || project.media_type || "video";
    const thumbnail = project.thumbnailUrl || project.thumbnail_url || "assets/images/project-fallback.svg";

    if (mediaType === "video") {
      const embedUrl = getYouTubeEmbedUrl(mediaUrl);
      if (embedUrl) {
        const iframe = document.createElement("iframe");
        iframe.src = embedUrl;
        iframe.title = project.title || "Portfolio video";
        iframe.loading = "lazy";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
        iframe.allowFullscreen = true;
        dialogMedia.appendChild(iframe);
      } else {
        showPreviewMessage("This video isn't available to preview yet.");
      }
    } else {
      const imageUrl = mediaUrl || thumbnail;
      const image = document.createElement("img");
      image.src = imageUrl;
      image.alt = project.title || "Portfolio image";
      image.onerror = () => showPreviewMessage("This image could not be loaded. Check the media URL for this project.");
      dialogMedia.appendChild(image);
    }

    document.getElementById("dialog-category").textContent = project.categoryLabel || categoryNames[project.category] || String(project.category || "PROJECT").toUpperCase();
    document.getElementById("dialog-title").textContent = project.title || "Untitled project";
    document.getElementById("dialog-description").textContent = project.description || "";
    dialog.showModal();
  }

  async function loadFromSupabase() {
    const hasCredentials = Boolean(config.supabaseUrl && config.supabasePublishableKey);
    if (!hasCredentials || !window.supabase || typeof window.supabase.createClient !== "function") return localProjects;

    try {
      const client = window.supabase.createClient(config.supabaseUrl, config.supabasePublishableKey);
      const { data, error } = await client
        .from("portfolio_projects")
        .select("id,title,category,description,thumbnail_url,media_url,media_type,client_name,year,featured,sort_order")
        .eq("is_published", true)
        .order("sort_order", { ascending: true });

      if (error) throw error;
      if (!Array.isArray(data) || data.length === 0) return localProjects;

      return data.map(row => ({
        ...row,
        thumbnailUrl: row.thumbnail_url,
        mediaUrl: row.media_url,
        mediaType: row.media_type,
        client: row.client_name,
        categoryLabel: categoryNames[row.category] || String(row.category || "PROJECT").toUpperCase()
      }));
    } catch (error) {
      console.error("Supabase project load failed. Showing local starter projects instead.", error);
      return localProjects;
    }
  }

  function setupFilters() {
    if (!filterContainer) return;
    filterContainer.addEventListener("click", event => {
      const button = event.target.closest("button[data-filter]");
      if (!button) return;
      activeFilter = button.dataset.filter;
      filterContainer.querySelectorAll(".filter-btn").forEach(item => {
        item.classList.toggle("active", item === button);
        item.removeAttribute("aria-pressed");
        if (item === button) item.setAttribute("aria-pressed", "true");
      });
      renderProjects();
    });
  }

  function setupNavigation() {
    if (!menuToggle || !mainNav) return;
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }));
  }

  function setupContactDetails() {
    const email = document.getElementById("contact-email");
    if (email && config.contactEmail) {
      email.textContent = `${config.contactEmail} ↗`;
      email.href = `mailto:${config.contactEmail}`;
    }
    const fab = document.getElementById("call-fab");
    if (fab && config.phone) {
      fab.href = `tel:${String(config.phone).replace(/[^\d+]/g, "")}`;
      fab.setAttribute("aria-label", `Call Vedant on ${config.phone}`);
    }
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function setupDialog() {
    const close = document.getElementById("dialog-close");
    if (close && dialog) close.addEventListener("click", () => dialog.close());
    if (dialog) {
      dialog.addEventListener("click", event => {
        if (event.target === dialog) dialog.close();
      });
      dialog.addEventListener("close", () => dialogMedia.replaceChildren());
    }
  }

  function initials(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "V";
    return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
  }

  function renderClients() {
    const container = document.getElementById("client-grid");
    if (!container) return;
    const clients = Array.isArray(window.PORTFOLIO_CLIENTS) ? window.PORTFOLIO_CLIENTS.slice(0, 3) : [];
    container.replaceChildren();
    clients.forEach((client, index) => {
      const hasQuote = Boolean(client.quote && client.quote.trim());
      const card = makeElement("figure", `client-card c${index + 1}${hasQuote ? "" : " is-empty"}`);

      const avatar = makeElement("div", "client-avatar");
      if (client.photo) {
        const img = document.createElement("img");
        img.src = client.photo;
        img.alt = client.name ? `Photo of ${client.name}` : "Client photo";
        img.loading = "lazy";
        img.onerror = () => { img.remove(); avatar.textContent = initials(client.name); };
        avatar.appendChild(img);
      } else {
        avatar.textContent = initials(client.name);
      }

      const quote = makeElement("blockquote", "client-quote", hasQuote ? client.quote.trim() : "Testimonial coming soon.");
      const caption = makeElement("figcaption", "client-name");
      caption.appendChild(makeElement("strong", "", client.name || "Client"));
      if (client.channel) caption.appendChild(makeElement("span", "client-channel", `▶ ${client.channel}`));
      if (client.role) caption.appendChild(makeElement("span", "", client.role));
      if (client.demo) card.appendChild(makeElement("em", "demo-tag", "DEMO"));

      card.append(avatar, quote, caption);
      container.appendChild(card);
    });
  }

  function setupShowreel() {
    const box = document.getElementById("showreel-player");
    const button = document.getElementById("showreel-play");
    const poster = document.getElementById("showreel-poster");
    const empty = document.getElementById("showreel-empty");
    if (!box || !button) return;

    const url = config.showreelUrl || "";
    const youTube = getYouTubeEmbedUrl(url);
    const isFile = /\.(mp4|webm|mov)(\?.*)?$/i.test(url);

    if (config.showreelPoster && poster) {
      poster.src = config.showreelPoster;
      poster.hidden = false;
    }
    if (!youTube && !isFile) {
      box.classList.add("is-empty");
      button.disabled = true;
      return;
    }
    if (empty) empty.hidden = true;

    button.addEventListener("click", () => {
      let media;
      if (youTube) {
        media = document.createElement("iframe");
        media.src = `${youTube}&autoplay=1`;
        media.title = "Vedant showreel";
        media.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        media.referrerPolicy = "strict-origin-when-cross-origin";
        media.allowFullscreen = true;
      } else {
        media = document.createElement("video");
        media.src = url;
        media.controls = true;
        media.autoplay = true;
        media.playsInline = true;
        if (config.showreelPoster) media.poster = config.showreelPoster;
      }
      box.replaceChildren(media);
      box.classList.add("is-playing");
    });
  }

  function setupMotion() {
    const header = document.querySelector(".site-header");
    const card = document.querySelector(".photo-card");
    const onScroll = () => {
      const y = window.scrollY || 0;
      if (header) header.classList.toggle("is-scrolled", y > 24);
      if (card && y < 900) card.style.setProperty("--py", `${Math.round(y * -0.06)}px`);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = document.querySelectorAll(".hero-copy > *, .hero-photo, .section-heading, .showreel-player, .project-card, .reel-block > .eyebrow, .client-card, .about-copy > *, .tools, .tool-list li, .contact-section > *, .contact-bottom > *");
    if (reduce || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    targets.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.setProperty("--d", `${(i % 4) * 90}ms`);
      io.observe(el);
    });
  }

  async function init() {
    setupFilters();
    setupNavigation();
    setupContactDetails();
    setupDialog();
    setupShowreel();
    renderClients();
    allProjects = await loadFromSupabase();
    renderProjects();
    setupMotion();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
