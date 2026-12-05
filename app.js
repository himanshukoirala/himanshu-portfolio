(() => {
  const data = window.PORTFOLIO;
  const projectGrid = document.querySelector("#project-grid");
  const stageList = document.querySelector("#stage-list");
  const educationList = document.querySelector("#education-list");
  const courseList = document.querySelector("#course-list");
  const dialog = document.querySelector("#project-dialog");
  const dialogTag = document.querySelector("#dialog-tag");
  const dialogContent = document.querySelector("#dialog-content");

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character]));

  const cardVariant = (project) => {
    switch (project.id) {
      case "ontario-skateboarding":
        return "project-card--featured";
      case "skatebrain":
        return "project-card--wide";
      case "voices-of-kitchener":
        return "project-card--dossier";
      case "skate-session-photography":
        return "project-card--portrait";
      case "discovery":
        return "project-card--schedule";
      case "nutratology":
        return "project-card--portrait";
      case "the-culinary-explorer":
        return "project-card--wide";
      default:
        return "project-card--standard";
    }
  };

  const renderProjectVisual = (project) => {
    const visual = project.visual || {};
    const tag = escapeHtml(visual.tag || "PROJECT");
    const statusLabel = project.pending ? "CREDITS TO CONFIRM" : escapeHtml(project.status);

    if (project.id === "ontario-skateboarding") {
      const mainStill = project.stills?.[0]?.src || project.poster;
      const sideStill = project.poster || project.stills?.[1]?.src;
      return `
        <div class="project-media-wrap">
          <div class="featured-duo">
            <div class="featured-duo-main">
              <img src="${escapeHtml(mainStill)}" alt="${escapeHtml(project.title)} — whiteboard interview frame" loading="eager" decoding="async" />
            </div>
            <div class="featured-duo-side">
              <img src="${escapeHtml(sideStill)}" alt="${escapeHtml(project.title)} — skatepark teardown frame" loading="eager" decoding="async" />
            </div>
          </div>
          <div class="media-scrim" aria-hidden="true"></div>
          <div class="media-badge-top mono">
            <span class="media-index">${escapeHtml(project.number)} / ${tag}</span>
            <span class="media-format-pill">${statusLabel}</span>
          </div>
        </div>`;
    }

    if (project.id === "skate-session-photography" && project.poster) {
      const strip = (project.stills || []).slice(0, 3);
      return `
        <div class="project-media-wrap">
          <img class="project-img" src="${escapeHtml(project.poster)}" alt="${escapeHtml(project.title)} — arena skate still" loading="lazy" decoding="async" />
          <div class="media-scrim" aria-hidden="true"></div>
          <div class="media-badge-top mono">
            <span class="media-index">${escapeHtml(project.number)} / ${tag}</span>
          </div>
          ${strip.length ? `
            <div class="contact-strip" aria-hidden="true">
              ${strip.map((still) => `<img src="${escapeHtml(still.src)}" alt="" loading="lazy" decoding="async" />`).join("")}
            </div>` : ""}
        </div>`;
    }

    if (project.poster) {
      return `
        <div class="project-media-wrap">
          <img class="project-img" src="${escapeHtml(project.poster)}" alt="${escapeHtml(project.title)} — production frame" loading="lazy" decoding="async" />
          <div class="media-scrim" aria-hidden="true"></div>
          <div class="media-badge-top mono">
            <span class="media-index">${escapeHtml(project.number)} / ${tag}</span>
            ${project.pending ? `<span class="media-format-pill">TO CONFIRM</span>` : ""}
          </div>
        </div>`;
    }

    const scheduleMarkup = project.id === "discovery"
      ? `<div class="dossier-schedule-strip mono" aria-hidden="true">
          <div class="dossier-day">DAY 01<small>THEATRE · 8H</small></div>
          <div class="dossier-day">DAY 02<small>THEATRE · 8H</small></div>
          <div class="dossier-day">DAY 03<small>HOUSE · NIGHT</small></div>
          <div class="dossier-day">DAY 04<small>PARK · EXT</small></div>
        </div>`
      : "";

    return `
      <div class="project-dossier-face">
        <div class="dossier-top mono">
          <span>${escapeHtml(project.number)} / ${tag}</span>
          <span class="dossier-stamp">${escapeHtml(project.noMedia?.title || "DOCUMENTATION ONLY")}</span>
        </div>
        <div class="dossier-center">
          <span class="dossier-code mono">${escapeHtml(visual.caption || project.type)}</span>
          <span class="dossier-headline">${escapeHtml(project.title)}</span>
        </div>
        ${scheduleMarkup}
      </div>`;
  };

  projectGrid.innerHTML = data.projects.map((project) => `
    <article class="project-card ${cardVariant(project)}" data-reveal>
      <button type="button" class="project-open" data-project="${escapeHtml(project.id)}" aria-label="Open ${escapeHtml(project.title)} case study">
        ${renderProjectVisual(project)}
        <div class="project-body">
          <div class="project-meta mono">
            <span>${escapeHtml(project.type)}</span>
            <span>${escapeHtml(project.year)}</span>
          </div>
          <div class="project-title-row">
            <span class="project-title">${escapeHtml(project.title)}</span>
            <span class="project-arrow" aria-hidden="true">↗</span>
          </div>
          <p class="project-summary">${escapeHtml(project.summary)}</p>
          <div class="project-footer">
            <span class="project-status mono">
              <i class="status-indicator${project.pending ? " is-pending" : ""}" aria-hidden="true"></i>
              <span>${escapeHtml(project.status)}</span>
            </span>
            <span class="project-cta-hint mono">Inspect dossier →</span>
          </div>
        </div>
      </button>
    </article>`).join("");

  stageList.innerHTML = data.stages.map((stage, index) => `
    <article class="stage-card" data-reveal>
      <div class="stage-head">
        <span class="stage-number mono">${escapeHtml(stage.number)}</span>
        <span class="stage-node mono">STAGE ${index + 1} / 3</span>
      </div>
      <h3 class="stage-title">${escapeHtml(stage.name)}</h3>
      <span class="stage-lead">${escapeHtml(stage.lead)}</span>
      <p class="stage-description">${escapeHtml(stage.description)}</p>
      <ul class="skill-list">
        ${stage.skills.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")}
      </ul>
    </article>`).join("");

  educationList.innerHTML = data.education.map((item) => `
    <article class="education-item">
      <span class="education-years mono">${escapeHtml(item.years)}</span>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.note)}</p>
      <span class="education-school mono">Conestoga College · Ontario, Canada</span>
    </article>`).join("");

  document.querySelector("#course-count").textContent = `${String(data.courses.length).padStart(2, "0")} COURSES`;
  courseList.innerHTML = data.courses.map((course, idx) => `
    <li>
      <span class="course-num mono">${String(idx + 1).padStart(2, "0")}</span>
      <span>${escapeHtml(course)}</span>
    </li>`).join("");

  document.querySelector("#year").textContent = new Date().getFullYear();

  const contact = data.contact || {};
  document.querySelector("#contact-location").textContent = contact.location || "";
  const timezoneEl = document.querySelector("#contact-timezone");
  if (timezoneEl && contact.timezone) {
    timezoneEl.textContent = contact.timezone;
  }

  document.querySelector("#contact-links").innerHTML = (contact.links || []).map((link) => `
    <a class="contact-link" href="${escapeHtml(link.href)}"${link.href.startsWith("http") ? ` target="_blank" rel="noopener noreferrer"` : ""}>
      <span class="contact-link-label mono">${escapeHtml(link.label)}</span>
      <span class="contact-link-value">${escapeHtml(link.value)}</span>
      <span class="contact-link-arrow" aria-hidden="true">↗</span>
    </a>`).join("");

  document.querySelector("#language-list").innerHTML = (contact.languages || [])
    .map((language) => `<span>${escapeHtml(language)}</span>`)
    .join("");

  const stageTemplate = (label, key, project) => `
    <div class="case-stage">
      <span>${label}</span>
      <p>${escapeHtml(project.stages[key])}</p>
    </div>`;

  const mediaTemplate = (project) => {
    const items = project.media || [];
    if (!items.length) {
      const missing = project.noMedia || {
        label: "MEDIA",
        title: "No media available",
        note: "No published media for this project."
      };
      return `
        <div class="no-media">
          <span class="mono">${escapeHtml(missing.label)}</span>
          <p>${escapeHtml(missing.title)}</p>
          <small>${escapeHtml(missing.note)}</small>
        </div>`;
    }
    return `
      <div class="case-media">
        ${items.map((item) => `
          <figure>
            <video controls preload="none" playsinline${item.poster ? ` poster="${escapeHtml(item.poster)}"` : ""} aria-label="${escapeHtml(item.label)} for ${escapeHtml(project.title)}">
              <source src="${escapeHtml(item.src)}" type="${escapeHtml(item.type)}" />
              Your browser does not support embedded video.
            </video>
            <figcaption>${escapeHtml(item.label)}</figcaption>
          </figure>`).join("")}
      </div>`;
  };

  const stillsTemplate = (project) => {
    const stills = project.stills || [];
    if (!stills.length) return "";
    return `
      <div class="case-stills">
        ${stills.map((still) => `
          <figure>
            <img src="${escapeHtml(still.src)}" alt="${escapeHtml(still.label)}" loading="lazy" decoding="async" />
            <figcaption>${escapeHtml(still.label)}</figcaption>
          </figure>`).join("")}
      </div>`;
  };

  projectGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-project]");
    if (!button) return;
    const project = data.projects.find((item) => item.id === button.dataset.project);
    if (!project) return;

    if (dialogTag) {
      dialogTag.textContent = `CASE STUDY ${project.number} // ${project.status.toUpperCase()}`;
    }

    dialogContent.innerHTML = `
      <div class="dialog-header">
        <p class="dialog-kicker mono">${escapeHtml(project.number)} / ${escapeHtml(project.type)} · ${escapeHtml(project.year)}</p>
        <h2 id="dialog-title">${escapeHtml(project.title)}</h2>
        <p class="case-summary">${escapeHtml(project.summary)}</p>
      </div>
      ${mediaTemplate(project)}
      ${stillsTemplate(project)}
      <div class="case-meta-grid">
        <div>
          <span class="case-block-label mono">Documented role</span>
          <p>${escapeHtml(project.role)}</p>
        </div>
        <div>
          <span class="case-block-label mono">Output / status</span>
          <p>${escapeHtml(project.output)}</p>
        </div>
      </div>
      <div class="case-stages">
        ${stageTemplate("01 · Pre-production", "pre", project)}
        ${stageTemplate("02 · Production", "production", project)}
        ${stageTemplate("03 · Post-production", "post", project)}
      </div>
      <p class="case-note">${escapeHtml(project.note)}</p>`;

    dialog.showModal();
  });

  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    dialogContent.querySelectorAll("video").forEach((video) => video.pause());
  });

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }
  });

  /* Header scroll state & active section highlight */
  const header = document.querySelector("#site-header");
  const updateHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  updateHeaderScroll();
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });

  const navLinks = Array.from(nav.querySelectorAll('a[href^="#"]:not(.nav-contact)'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && observedSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* Progressive scroll reveal */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealNodes = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!prefersReducedMotion && "IntersectionObserver" in window && revealNodes.length) {
    document.documentElement.classList.add("has-reveal");
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.08 }
    );
    revealNodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        node.classList.add("is-visible");
      } else {
        revealObserver.observe(node);
      }
    });
  }
})();
