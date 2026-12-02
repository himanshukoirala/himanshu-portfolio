(() => {
  const data = window.PORTFOLIO;
  const projectGrid = document.querySelector("#project-grid");
  const stageList = document.querySelector("#stage-list");
  const educationList = document.querySelector("#education-list");
  const courseList = document.querySelector("#course-list");
  const dialog = document.querySelector("#project-dialog");
  const dialogContent = document.querySelector("#dialog-content");

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);

  const projectVisual = (project) => {
    const visual = project.visual || {};
    const poster = project.poster ? ` style="background-image:url('${escapeHtml(project.poster)}')"` : "";
    return `<div class="project-visual tone-${escapeHtml(visual.tone || "olive")}"${poster}>
      <span class="visual-grain"></span>
      <span class="visual-number">${escapeHtml(project.number)} / ${escapeHtml(visual.tag || "PROJECT")}</span>
      <span class="visual-type">${escapeHtml(visual.title || project.title)}<br /><em>${escapeHtml(visual.sub || "")}</em></span>
      <span class="visual-caption">${escapeHtml(visual.caption || "")}</span>
      <span class="visual-corner" aria-hidden="true">↘</span>
    </div>`;
  };

  projectGrid.innerHTML = data.projects.map((project) => `
    <article class="project-card">
      <button type="button" class="project-open" data-project="${escapeHtml(project.id)}" aria-label="View ${escapeHtml(project.title)} case study">
        ${projectVisual(project)}
        <span class="project-meta"><span>${escapeHtml(project.type)}</span><span>${escapeHtml(project.year)}</span></span>
        <span class="project-title-row"><span class="project-title">${escapeHtml(project.title)}</span><span class="project-arrow" aria-hidden="true">↗</span></span>
        <span class="project-summary">${escapeHtml(project.summary)}</span>
        <span class="project-status"><i></i>${escapeHtml(project.status)}</span>
      </button>
    </article>`).join("");

  stageList.innerHTML = data.stages.map((stage) => `
    <article class="stage-row">
      <span class="stage-number mono">${escapeHtml(stage.number)}</span>
      <div class="stage-title"><h3>${escapeHtml(stage.name)}</h3><span>${escapeHtml(stage.lead)}</span></div>
      <p class="stage-description">${escapeHtml(stage.description)}</p>
      <ul class="skill-list">${stage.skills.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")}</ul>
    </article>`).join("");

  educationList.innerHTML = data.education.map((item) => `
    <article class="education-item"><span class="education-years mono">${escapeHtml(item.years)}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.note)}</p><span class="education-school">Conestoga College</span></article>`).join("");
  document.querySelector("#course-count").textContent = `${String(data.courses.length).padStart(2, "0")} courses`;
  courseList.innerHTML = data.courses.map((course) => `<span>${escapeHtml(course)}</span>`).join("");
  document.querySelector("#year").textContent = new Date().getFullYear();

  const contact = data.contact || {};
  document.querySelector("#contact-location").textContent = contact.location || "";
  document.querySelector("#contact-links").innerHTML = (contact.links || []).map((link) => `
    <a class="contact-link" href="${escapeHtml(link.href)}"${link.href.startsWith("http") ? ` target="_blank" rel="noopener noreferrer"` : ""}>
      <span class="contact-link-label">${escapeHtml(link.label)}</span>
      <span class="contact-link-value">${escapeHtml(link.value)}</span>
      <span class="contact-link-arrow" aria-hidden="true">↗</span>
    </a>`).join("");
  document.querySelector("#language-list").innerHTML = (contact.languages || []).map((language) => `<span>${escapeHtml(language)}</span>`).join("");

  const stageTemplate = (label, key, project) => `<div class="case-stage"><span>${label}</span><p>${escapeHtml(project.stages[key])}</p></div>`;

  const mediaTemplate = (project) => {
    const items = project.media || [];
    if (!items.length) {
      const missing = project.noMedia || { label: "MEDIA", title: "No media available", note: "No published media for this project." };
      return `<div class="no-media"><span class="mono">${escapeHtml(missing.label)}</span><p>${escapeHtml(missing.title)}</p><small>${escapeHtml(missing.note)}</small></div>`;
    }
    return `<div class="case-media">${items.map((item) => `<figure><video controls preload="none" playsinline${item.poster ? ` poster="${escapeHtml(item.poster)}"` : ""} aria-label="${escapeHtml(item.label)} for ${escapeHtml(project.title)}"><source src="${escapeHtml(item.src)}" type="${escapeHtml(item.type)}" />Your browser does not support embedded video.</video><figcaption>${escapeHtml(item.label)}</figcaption></figure>`).join("")}</div>`;
  };

  const stillsTemplate = (project) => {
    const stills = project.stills || [];
    if (!stills.length) return "";
    return `<div class="case-stills">${stills.map((still) => `<figure><img src="${escapeHtml(still.src)}" alt="${escapeHtml(still.label)}" loading="lazy" decoding="async" /><figcaption>${escapeHtml(still.label)}</figcaption></figure>`).join("")}</div>`;
  };

  projectGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-project]");
    if (!button) return;
    const project = data.projects.find((item) => item.id === button.dataset.project);
    if (!project) return;
    dialogContent.innerHTML = `
      <p class="eyebrow">${escapeHtml(project.number)} / Case study · ${escapeHtml(project.year)}</p>
      <h2 id="dialog-title">${escapeHtml(project.title)}</h2>
      <p class="case-summary">${escapeHtml(project.summary)}</p>
      ${mediaTemplate(project)}
      ${stillsTemplate(project)}
      <div class="case-role"><span class="eyebrow">Documented role</span><p>${escapeHtml(project.role)}</p></div>
      <div class="case-stages">${stageTemplate("Pre-production", "pre", project)}${stageTemplate("Production", "production", project)}${stageTemplate("Post-production", "post", project)}</div>
      <div class="case-output"><span class="eyebrow">Output / status</span><p>${escapeHtml(project.output)}</p></div>
      <p class="case-note">${escapeHtml(project.note)}</p>`;
    dialog.showModal();
  });

  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { dialogContent.querySelectorAll("video").forEach((video) => video.pause()); });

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
})();
