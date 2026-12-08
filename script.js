/*
  script.js
  Construit dynamiquement la page à partir de PORTFOLIO_DATA (data.js).
*/

(function () {
  const d = PORTFOLIO_DATA;

  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  };

  // ---- NAVIGATION MOBILE -----------------------------------------
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---- HERO ------------------------------------------------------
  if (document.getElementById("heroName")) document.getElementById("heroName").textContent = d.profile.name;
  if (document.getElementById("heroTagline")) document.getElementById("heroTagline").textContent = d.profile.tagline;
  if (document.getElementById("heroAvailability")) document.getElementById("heroAvailability").textContent = d.profile.availability;
  if (document.getElementById("summaryText")) document.getElementById("summaryText").textContent = d.profile.summary;

  const ctaCv = document.getElementById("ctaCv");
  if (ctaCv) ctaCv.href = d.profile.cvFile;

  const ctaE4Pdf = document.getElementById("ctaE4Pdf");
  if (ctaE4Pdf && d.profile.e4File) ctaE4Pdf.href = d.profile.e4File;

  const e4MatrixPdf = document.getElementById("e4MatrixPdf");
  if (e4MatrixPdf && d.profile.e4File) e4MatrixPdf.href = d.profile.e4File;

  const ctaGithub = document.getElementById("ctaGithub");
  if (ctaGithub) ctaGithub.href = d.profile.github;

  const ctaLinkedin = document.getElementById("ctaLinkedin");
  if (ctaLinkedin) ctaLinkedin.href = d.profile.linkedin;

  const typedEl = document.getElementById("typedRole");
  if (typedEl) {
    const roleText = d.profile.role;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      typedEl.textContent = roleText;
    } else {
      let i = 0;
      (function type() {
        if (i <= roleText.length) {
          typedEl.textContent = roleText.slice(0, i);
          i++;
          setTimeout(type, 24);
        }
      })();
    }
  }

  // ---- SOFT SKILLS & PARCOURS ------------------------------------
  const softSkillsList = document.getElementById("softSkillsList");
  if (softSkillsList && d.profile.softSkills) {
    d.profile.softSkills.forEach(skill => {
      softSkillsList.appendChild(el("span", null, skill));
    });
  }

  const eduList = document.getElementById("eduList");
  if (eduList) {
    d.education.forEach(item => {
      const li = el("li", "edu-item");
      const detailHtml = item.detail ? `<div class="detail">${item.detail}</div>` : "";
      li.innerHTML = `
        <div class="period">${item.period}</div>
        <h3>${item.title}</h3>
        <div class="place">${item.place}</div>
        ${detailHtml}
      `;
      eduList.appendChild(li);
    });
  }

  if (document.getElementById("goalTitle")) document.getElementById("goalTitle").textContent = d.educationGoal.title;
  if (document.getElementById("goalDetail")) document.getElementById("goalDetail").textContent = d.educationGoal.detail;

  // ---- COMPÉTENCES (AVEC LIEN E4) --------------------------------
  const skillsGrid = document.getElementById("skillsGrid");
  if (skillsGrid) {
    d.skillGroups.forEach(group => {
      const wrap = el("div", "skill-group");
      const h3 = el("h3", null, group.category);
      wrap.appendChild(h3);

      if (group.e4Bloc) {
        const e4Badge = el("a", "skill-group__e4", group.e4Bloc);
        e4Badge.href = "#e4-matrice";
        e4Badge.title = "Voir le détail dans le tableau E4";
        wrap.appendChild(e4Badge);
      }

      const ul = el("ul");
      group.skills.forEach(s => {
        const li = el("li");
        if (typeof s === "string") {
          li.innerHTML = `<span class="skill-name">${s}</span>`;
        } else {
          const proofHtml = s.proof ? `<span class="skill-proof">${s.proof}</span>` : "";
          li.innerHTML = `<span class="skill-name">${s.name}</span>${proofHtml}`;
        }
        ul.appendChild(li);
      });
      wrap.appendChild(ul);
      skillsGrid.appendChild(wrap);
    });
  }

  // ---- EXPÉRIENCE ------------------------------------------------
  const xpList = document.getElementById("xpList");
  if (xpList) {
    xpList.innerHTML = "";
    d.experience.forEach(xp => {
      const item = el("div", "xp-item");
      const tasks = xp.tasks.map(t => `<li>${t}</li>`).join("");

      const placeContent = (xp.url && xp.url.trim() !== "")
        ? `<a href="${xp.url}" target="_blank" rel="noopener noreferrer">${xp.place} ↗</a>`
        : xp.place;

      item.innerHTML = `
        <div class="period">${xp.period}</div>
        <div>
          <h3>${xp.title}</h3>
          <div class="place">${placeContent}</div>
          <ul>${tasks}</ul>
        </div>
      `;
      xpList.appendChild(item);
    });
  }

  // ---- PROJETS DÉTAILLÉS -----------------------------------------
  const projectsList = document.getElementById("projectsList");
  if (projectsList) {
    d.projects.forEach(p => {
      const item = el("div", "project");
      const stack = p.stack.map(s => `<span>${s}</span>`).join("");
      const contextBadge = p.context ? `<span class="project__context">${p.context}</span>` : "";
      const bulletsHtml = (p.highlights && p.highlights.length)
        ? `<ul class="project__bullets">${p.highlights.map(h => `<li>${h}</li>`).join("")}</ul>`
        : "";
      const e4Html = p.e4Competences ? `<div class="project__e4">${p.e4Competences}</div>` : "";

      let links = "";
      if (p.link) links += `<a href="${p.link}" target="_blank" rel="noopener noreferrer">Voir en ligne →</a>`;
      if (p.repo) links += `<a href="${p.repo}" target="_blank" rel="noopener noreferrer">Dépôt GitHub →</a>`;

      item.innerHTML = `
        <div>
          <div class="project__header">
            <span class="project__period">${p.period}</span>
            ${contextBadge}
          </div>
          <h3 class="project__title">${p.title}</h3>
          <p class="project__desc">${p.description}</p>
          ${bulletsHtml}
          ${e4Html}
          <div class="stack">${stack}</div>
        </div>
        <div class="project__links">${links}</div>
      `;
      projectsList.appendChild(item);
    });
  }

  // ---- ÉPREUVE E4 ------------------------------------------------
  if (d.e4) {
    if (document.getElementById("e4Title")) document.getElementById("e4Title").textContent = d.e4.title;
    if (document.getElementById("e4Subtitle")) document.getElementById("e4Subtitle").textContent = d.e4.subtitle;

    const tbody = document.getElementById("e4TableBody");
    if (tbody && d.e4.rows) {
      tbody.innerHTML = "";
      d.e4.rows.forEach(row => {
        const tr = el("tr");
        tr.innerHTML = `
          <td>${row.bloc}</td>
          <td>${row.attendus}</td>
          <td>${row.preuves}</td>
        `;
        tbody.appendChild(tr);
      });
    }
  }

  // ---- VEILLE ----------------------------------------------------
  if (document.getElementById("veilleSubject")) document.getElementById("veilleSubject").textContent = d.veille.subject;
  if (document.getElementById("veilleSummary")) document.getElementById("veilleSummary").textContent = d.veille.summary;

  const veilleHighlights = document.getElementById("veilleHighlights");
  if (veilleHighlights && d.veille.highlights) {
    d.veille.highlights.forEach(h => {
      veilleHighlights.appendChild(el("li", null, h));
    });
  }

  const veilleDownload = document.getElementById("veilleDownload");
  if (veilleDownload && d.veille.articlePage) {
    veilleDownload.href = d.veille.articlePage;
  }

  // ---- CONTACT ---------------------------------------------------
  const contactGrid = document.getElementById("contactGrid");
  if (contactGrid) {
    contactGrid.innerHTML = "";
    const contactItems = [
      { label: "Email", value: d.profile.email, href: `mailto:${d.profile.email}` },
      { label: "Téléphone", value: d.profile.phone, href: `tel:${d.profile.phone.replace(/\s/g, "")}` },
      { label: "GitHub", value: "github.com/killian-nkounkou", href: d.profile.github }
    ];

    if (d.profile.linkedin && d.profile.linkedin.trim() !== "") {
      contactItems.push({ label: "LinkedIn", value: "Killian Nkounkou", href: d.profile.linkedin });
    }
    if (d.profile.location) {
      contactItems.push({ label: "Localisation", value: d.profile.location, href: null });
    }

    contactItems.forEach(c => {
      const wrap = el("div", "contact__item");
      const inner = c.href ? `<a href="${c.href}" target="_blank" rel="noopener noreferrer">${c.value}</a>` : `<span>${c.value}</span>`;
      wrap.innerHTML = `<span class="contact__label">${c.label}</span>${inner}`;
      contactGrid.appendChild(wrap);
    });
  }
})();
