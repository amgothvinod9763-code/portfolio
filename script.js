/* ==========================================================================
   PORTFOLIO DATA — Populated from Amgoth Vinod's CV & Gmail records
   Edit any field below to keep your portfolio up to date.
   ========================================================================== */

const PROFILE = {
  name: "Amgoth Vinod",
  initials: "AV",
  email: "amgothvinod9763@gmail.com",
  availability: "Open to internships & startup roles",
  focus: "AI, Computer Vision & Full-Stack",
  location: "Phagwara, Punjab, India",
  bioHTML:
    'I\'m <strong class="text-primary">Amgoth Vinod</strong>, a B.Tech CSE student at Lovely Professional University who enjoys spotting everyday problems and building practical AI tools, computer vision prototypes, and reliable web apps.',
  socials: [
    { label: "GitHub", url: "https://github.com/amgothvinod9763-code" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/amgoth-vinod-67a27628b/" },
    { label: "PetCare Hub Repo", url: "https://github.com/amgothvinod9763-code/petcare-hub" },
  ],
};

const PROJECTS = [
  {
    id: "restaurant-intelligence-ai",
    title: "Restaurant Intelligence AI SaaS",
    year: "2026",
    category: "AI & Vision",
    featured: true,
    image: "assets/synthesis.jpg",
    imageAlt: "Stylized dark-mode AI vision analytics interface representing Restaurant Intelligence AI SaaS",
    summary:
      "Computer-vision restaurant operations prototype that uses video to estimate table occupancy, guest flow, and events requiring staff attention.",
    tagline: "Turning restaurant camera feeds into actionable operational context.",
    role: "Independent Builder",
    timeline: "In development",
    outcome: "16/16 validation checks passed",
    overview:
      "Instead of expecting someone to continuously watch camera feeds and manually decide what needs attention, Restaurant Intelligence AI treats cameras as the eyes of a central AI layer with human oversight. I built Python data-handling and computer vision logic focused on imperfect real-world footage — including keeping a table marked occupied when a guest briefly disappears from view and validating incomplete inputs reliably.",
    highlights: [
      "Worked on occupancy persistence logic to handle temporary guest occlusion in video streams.",
      "Wrote Python code to handle missing data and tested behavior on incomplete inputs.",
      "Fixed a data validation issue and verified the fix with 16 passing local checks.",
    ],
    tags: ["Python", "OpenCV", "YOLO", "RF-DETR", "Object Tracking"],
    liveUrl: "",
    repoUrl: "https://github.com/amgothvinod9763-code",
  },
  {
    id: "petcare-hub",
    title: "PetCare Hub",
    year: "2026",
    category: "Web Apps",
    image: "assets/studyflow.jpg",
    imageAlt: "Stylized dark-mode web application mockup representing PetCare Hub",
    summary:
      "Full-stack MERN web application for managing pet profiles, uploaded photos, and adoption records with JWT-protected routes.",
    tagline: "End-to-end pet profile and adoption management built on MERN.",
    role: "Full-Stack Developer (Trainee)",
    timeline: "Jan – Jul 2026",
    outcome: "Public GitHub project",
    overview:
      "Developed during my six-month Full Stack Web Development training at Ziion Technology in Chandigarh. PetCare Hub connects clean React forms to Express.js REST endpoints and MongoDB persistence, secured with JWT authentication and thoroughly verified in Postman.",
    highlights: [
      "Connected React frontend forms to Express.js API endpoints storing and retrieving data in MongoDB.",
      "Implemented JWT authentication for protected user and adoption management routes.",
      "Tested image uploads, authenticated endpoints, and adoption request workflows in Postman.",
    ],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    liveUrl: "",
    repoUrl: "https://github.com/amgothvinod9763-code/petcare-hub",
  },
  {
    id: "web-dashboard",
    title: "Status Monitoring Web Dashboard",
    year: "2026",
    category: "Web Apps",
    image: "assets/aura-finance.jpg",
    imageAlt: "Stylized dark-mode status analytics dashboard representing Web Dashboard prototype",
    summary:
      "Lightweight web dashboard with clear status indicators designed so users can spot operational changes at a glance.",
    tagline: "At-a-glance status visibility powered by Python and FastAPI.",
    role: "Developer",
    timeline: "Prototype",
    outcome: "Working API prototype",
    overview:
      "Built as a fast, readable prototype focused on clarity over clutter. Using Python, FastAPI, and SQLAlchemy, the backend exposes structured status data to a minimal dashboard that highlights changing states immediately.",
    highlights: [
      "Designed clear visual status indicators for rapid change recognition.",
      "Structured API layer with FastAPI and SQLAlchemy ORM for clean database modeling.",
      "Built to integrate smoothly with data-driven and computer-vision pipelines.",
    ],
    tags: ["Python", "FastAPI", "SQLAlchemy", "REST APIs"],
    liveUrl: "",
    repoUrl: "https://github.com/amgothvinod9763-code",
  },
  {
    id: "ecommerce-website",
    title: "E-commerce & Ordering Platform",
    year: "2025",
    category: "Web Apps",
    image: "assets/obsidian-ui.jpg",
    imageAlt: "Stylized dark-mode interface specimen representing E-commerce Website",
    summary:
      "Full shopping experience featuring a cart, customer login, order management panel, and Razorpay test-mode checkout integration.",
    tagline: "Customer login, cart, order panel, and payment verification.",
    role: "Web Developer",
    timeline: "Nov 2025",
    outcome: "Verified checkout flow",
    overview:
      "A complete web storefront built with PHP, MySQL, and JavaScript to practice real-world transactional workflows. Covers customer authentication, persistent shopping carts, admin order management, and end-to-end checkout testing using Razorpay in test mode.",
    highlights: [
      "Built customer login, shopping cart state, and order management panel backed by MySQL.",
      "Integrated Razorpay in test mode to verify checkout flows without real transactions.",
      "Paired with subsequent restaurant ordering website practice.",
    ],
    tags: ["PHP", "MySQL", "JavaScript", "Razorpay"],
    liveUrl: "",
    repoUrl: "https://github.com/amgothvinod9763-code",
  },
  {
    id: "embedded-systems",
    title: "Embedded Sensor Response System",
    year: "2025",
    category: "Embedded",
    image: "assets/phoenix-notes.jpg",
    imageAlt: "Stylized dark-mode engineering interface representing Embedded Systems Project",
    summary:
      "Microcontroller hardware prototype connected to live sensors and programmed to respond to changing readings in real time.",
    tagline: "Real-time hardware sensing and automated microcontroller responses.",
    role: "Student Builder",
    timeline: "Apr 2025",
    outcome: "Live sensor response",
    overview:
      "Explored the bridge between physical sensors and software control logic. Wired environmental sensors to a microcontroller and wrote real-time response routines that react immediately when readings cross target thresholds.",
    highlights: [
      "Interfaced hardware sensors directly with a microcontroller for continuous reading.",
      "Programmed deterministic real-time logic responding to changing sensor inputs.",
      "Strengthened foundational skills in debugging hardware-software interactions.",
    ],
    tags: ["C", "C++", "Microcontroller", "Sensors"],
    liveUrl: "",
    repoUrl: "https://github.com/amgothvinod9763-code",
  },
  {
    id: "smart-classroom-ai",
    title: "Smart Classroom AI",
    year: "2026",
    category: "AI & Vision",
    image: "assets/campus-nav.jpg",
    imageAlt: "Stylized dark-mode 3D spatial wireframe representing Smart Classroom AI concept",
    summary:
      "Companion computer-vision concept exploring how camera-based awareness can support physical classroom workflows with human oversight.",
    tagline: "Extending real-world spatial AI from restaurants to classrooms.",
    role: "Concept Explorer",
    timeline: "Concept phase",
    outcome: "Early research concept",
    overview:
      "A related product direction inspired by my work on Restaurant Intelligence AI SaaS. Explores applying detection, tracking, and context understanding in campus spaces to cut manual coordination while keeping educators in control.",
    highlights: [
      "Shared architectural vision: cameras feed context into a supervised AI workflow.",
      "Focus on practical privacy-conscious automation for everyday academic spaces.",
      "Aligned with ongoing study of computer vision, OpenCV, YOLO, and data privacy.",
    ],
    tags: ["Computer Vision", "OpenCV", "YOLO", "Product Concept"],
    liveUrl: "",
    repoUrl: "https://github.com/amgothvinod9763-code",
  },
];

const EXPERIENCE = [
  {
    title: "Full Stack Web Development Training",
    org: "Ziion Technology · Chandigarh",
    date: "Jan 2026 – Jul 2026",
    bullets: [
      "Built PetCare Hub, a MERN application for managing pet profiles, photos, and adoption records.",
      "Connected React forms to Express.js endpoints that store and retrieve data in MongoDB.",
      "Implemented JWT authentication and tested protected routes, image uploads, and adoption requests in Postman.",
    ],
  },
];

const CERTIFICATES = [
  {
    title: "Absolute Guide to Cybersecurity",
    org: "Udemy",
    date: "Jul 2026",
    note: "Studied social engineering, malware, identity and access management (IAM), and data privacy.",
  },
];

const EDUCATION = [
  {
    title: "B.Tech in Computer Science & Engineering (Lateral Entry)",
    org: "Lovely Professional University · Phagwara, Punjab",
    date: "Aug 2026 – Present",
    note: "Expected graduation: 2029",
  },
  {
    title: "Diploma in Computer Science & Engineering",
    org: "Lovely Professional University · Phagwara, Punjab",
    date: "Aug 2023 – Jul 2026",
    note: "CGPA: 7.44 / 10",
  },
  {
    title: "Class X",
    org: "TTWREIS, Ibrahimpatnam · Hyderabad, Telangana",
    date: "May 2022",
    note: "Score: 92%",
  },
];

const SKILLS = [
  {
    title: "Programming",
    items: ["Python", "JavaScript", "C", "C++", "Java", "PHP", "SQL"],
  },
  {
    title: "Computer Vision",
    items: ["OpenCV", "YOLO", "RF-DETR", "Object Detection", "Tracking"],
  },
  {
    title: "Web Development",
    items: ["HTML", "CSS", "React.js", "Node.js", "Express.js"],
  },
  {
    title: "Frameworks & APIs",
    items: ["FastAPI", "Flask", "REST APIs", "SQLAlchemy"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    title: "Tools & Platforms",
    items: ["Git", "GitHub", "Linux", "Postman", "Wireshark"],
  },
  {
    title: "CS Fundamentals",
    items: ["Data Structures & Algorithms", "OOP", "Computer Networks"],
  },
  {
    title: "Spoken Languages",
    items: ["Telugu", "English", "Marathi", "Hindi", "Kannada"],
  },
];

/* ==========================================================================
   App State & DOM References
   ========================================================================== */
const CATEGORIES = ["All", ...new Set(PROJECTS.map((p) => p.category))];
let activeCategory = "All";
let currentFilteredProjects = [...PROJECTS];
let activeProjectId = null;

const filterBar = document.getElementById("filter-bar");
const projectsGrid = document.getElementById("projects-grid");
const projectsEmpty = document.getElementById("projects-empty");
const dialog = document.getElementById("project-dialog");
const toast = document.getElementById("toast");

/* ==========================================================================
   Hydrate Profile & Resume Sections
   ========================================================================== */
function hydrateProfile() {
  document.title = `${PROFILE.name} — Portfolio & Projects`;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  const setHref = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.href = val;
  };

  setText("brand-name", PROFILE.name);
  const brandMark = document.querySelector(".brand-mark");
  if (brandMark) brandMark.textContent = PROFILE.initials;

  setText("availability-text", PROFILE.availability);
  const heroBio = document.getElementById("hero-bio");
  if (heroBio) heroBio.innerHTML = PROFILE.bioHTML;

  setText("meta-focus", PROFILE.focus);
  setText("meta-count", `${String(PROJECTS.length).padStart(2, "0")} Projects`);
  setText("meta-location", PROFILE.location);

  setHref("header-email-link", `mailto:${PROFILE.email}`);
  setHref("footer-email-link", `mailto:${PROFILE.email}`);
  setText("footer-email-text", PROFILE.email);

  setText("footer-name", PROFILE.name);
  setText("current-year", String(new Date().getFullYear()));

  const socialLinks = document.getElementById("social-links");
  if (socialLinks) {
    socialLinks.innerHTML = PROFILE.socials
      .map(
        (s) =>
          `<li><a href="${escapeAttr(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)} <span aria-hidden="true">↗</span></a></li>`
      )
      .join("");
  }
}

function renderBackground() {
  const expList = document.getElementById("experience-list");
  const certList = document.getElementById("certificate-list");
  const eduList = document.getElementById("education-list");
  const skillsGrid = document.getElementById("skills-grid");

  if (expList) {
    expList.innerHTML = EXPERIENCE.map(
      (item) => `
        <article class="record-card">
          <div class="record-top">
            <h4 class="record-title">${escapeHtml(item.title)}</h4>
            <span class="record-date">${escapeHtml(item.date)}</span>
          </div>
          <p class="record-org">${escapeHtml(item.org)}</p>
          <ul class="record-bullets">
            ${item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
        </article>
      `
    ).join("");
  }

  if (certList) {
    certList.innerHTML = CERTIFICATES.map(
      (item) => `
        <article class="record-card">
          <div class="record-top">
            <h4 class="record-title">${escapeHtml(item.title)}</h4>
            <span class="record-date">${escapeHtml(item.date)}</span>
          </div>
          <p class="record-org">${escapeHtml(item.org)} · Certificate</p>
          <p class="record-note">${escapeHtml(item.note)}</p>
        </article>
      `
    ).join("");
  }

  if (eduList) {
    eduList.innerHTML = EDUCATION.map(
      (item) => `
        <article class="record-card">
          <div class="record-top">
            <h4 class="record-title">${escapeHtml(item.title)}</h4>
            <span class="record-date">${escapeHtml(item.date)}</span>
          </div>
          <p class="record-org">${escapeHtml(item.org)}</p>
          <p class="record-note">${escapeHtml(item.note)}</p>
        </article>
      `
    ).join("");
  }

  if (skillsGrid) {
    skillsGrid.innerHTML = SKILLS.map(
      (group) => `
        <div class="skill-card">
          <h3 class="skill-card-title">${escapeHtml(group.title)}</h3>
          <ul class="skill-pills">
            ${group.items.map((skill) => `<li class="tag">${escapeHtml(skill)}</li>`).join("")}
          </ul>
        </div>
      `
    ).join("");
  }
}

/* ==========================================================================
   Filter Bar & Project Grid Rendering
   ========================================================================== */
function renderFilters() {
  filterBar.innerHTML = CATEGORIES.map((category) => {
    const count =
      category === "All"
        ? PROJECTS.length
        : PROJECTS.filter((p) => p.category === category).length;
    const isPressed = category === activeCategory;
    return `
      <button
        type="button"
        class="filter-btn"
        data-category="${escapeAttr(category)}"
        aria-pressed="${isPressed}"
      >
        <span>${escapeHtml(category)}</span>
        <span class="filter-count">${count}</span>
      </button>
    `;
  }).join("");

  filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextCategory = btn.dataset.category;
      if (nextCategory === activeCategory) return;
      activeCategory = nextCategory;
      updateView();
    });
  });
}

function createProjectCard(project) {
  const tagsHtml = project.tags
    .slice(0, 5)
    .map((tag) => `<li class="tag">${escapeHtml(tag)}</li>`)
    .join("");

  return `
    <article class="project-card" data-id="${escapeAttr(project.id)}">
      <div class="project-card-inner">
        <button
          type="button"
          class="card-trigger"
          data-open-project="${escapeAttr(project.id)}"
          aria-label="Open details for ${escapeAttr(project.title)}"
        ></button>

        <div class="card-media">
          <img src="${escapeAttr(project.image)}" alt="${escapeAttr(project.imageAlt)}" loading="lazy" decoding="async">
          <span class="card-badge">${escapeHtml(project.category)}</span>
        </div>

        <div class="card-body">
          <div class="card-meta-row">
            <span>${escapeHtml(project.timeline)} · ${escapeHtml(project.role)}</span>
            <span class="card-arrow" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M7 17 17 7M7 7h10v10"/>
              </svg>
            </span>
          </div>

          <h3 class="card-title">${escapeHtml(project.title)}</h3>
          <p class="card-summary">${escapeHtml(project.summary)}</p>

          <div class="card-footer">
            <ul class="tag-list" aria-label="Technologies used">
              ${tagsHtml}
            </ul>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderProjects() {
  currentFilteredProjects =
    activeCategory === "All"
      ? [...PROJECTS]
      : PROJECTS.filter((p) => p.category === activeCategory);

  projectsGrid.classList.toggle("is-all-view", activeCategory === "All");

  if (currentFilteredProjects.length === 0) {
    projectsGrid.innerHTML = "";
    projectsEmpty.hidden = false;
    return;
  }

  projectsEmpty.hidden = true;
  projectsGrid.innerHTML = currentFilteredProjects.map(createProjectCard).join("");

  attachCardInteractions();
  observeCardsForReveal();
}

function updateView() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const applyUpdate = () => {
    renderFilters();
    renderProjects();
  };

  if (typeof document.startViewTransition === "function" && !prefersReduced) {
    document.startViewTransition(applyUpdate);
  } else {
    applyUpdate();
  }
}

/* ==========================================================================
   Card Interactions: Spotlight Glow & Modal Trigger
   ========================================================================== */
function attachCardInteractions() {
  const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  projectsGrid.querySelectorAll(".project-card").forEach((card) => {
    if (supportsHover) {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
      });
    }

    const trigger = card.querySelector("[data-open-project]");
    if (trigger) {
      trigger.addEventListener("click", () => {
        openProjectDialog(trigger.dataset.openProject);
      });
    }
  });
}

function observeCardsForReveal() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cards = projectsGrid.querySelectorAll(".project-card");
  if (prefersReduced || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          entry.target.classList.remove("will-reveal");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  cards.forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      card.classList.add("is-visible");
    } else {
      card.classList.add("will-reveal");
      card.style.transitionDelay = `${Math.min(index * 45, 180)}ms`;
      observer.observe(card);
    }
  });
}

/* ==========================================================================
   Native <dialog> Case Study Modal + Top-Layer Exit & Light-Dismiss Fallbacks
   ========================================================================== */
function populateDialog(project) {
  activeProjectId = project.id;

  document.getElementById("dialog-category").textContent = project.category;
  document.getElementById("dialog-year").textContent = project.year;

  const img = document.getElementById("dialog-image");
  img.src = project.image;
  img.alt = project.imageAlt;

  document.getElementById("dialog-title").textContent = project.title;
  document.getElementById("dialog-tagline").textContent = project.tagline;
  document.getElementById("dialog-role").textContent = project.role;
  document.getElementById("dialog-timeline").textContent = project.timeline;
  document.getElementById("dialog-outcome").textContent = project.outcome;
  document.getElementById("dialog-overview").textContent = project.overview;

  document.getElementById("dialog-highlights").innerHTML = project.highlights
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  document.getElementById("dialog-tags").innerHTML = project.tags
    .map((tag) => `<li class="tag">${escapeHtml(tag)}</li>`)
    .join("");

  const liveLink = document.getElementById("dialog-live-link");
  const repoLink = document.getElementById("dialog-repo-link");
  liveLink.href = project.liveUrl || "#";
  repoLink.href = project.repoUrl || "#";
  liveLink.hidden = !project.liveUrl;
  repoLink.hidden = !project.repoUrl;
  repoLink.textContent = project.repoUrl?.includes("petcare-hub") ? "View on GitHub" : "GitHub Profile";

  const idx = currentFilteredProjects.findIndex((p) => p.id === project.id);
  const total = currentFilteredProjects.length;
  const safeIdx = idx === -1 ? 0 : idx;
  document.getElementById("dialog-counter").textContent = `${safeIdx + 1} / ${total}`;

  document.getElementById("dialog-prev").disabled = total <= 1;
  document.getElementById("dialog-next").disabled = total <= 1;
  dialog.scrollTop = 0;
}

function openProjectDialog(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;
  populateDialog(project);
  if (!dialog.open) {
    dialog.showModal();
  }
}

function navigateDialog(direction) {
  if (currentFilteredProjects.length <= 1) return;
  const currentIdx = currentFilteredProjects.findIndex((p) => p.id === activeProjectId);
  const nextIdx =
    (currentIdx + direction + currentFilteredProjects.length) %
    currentFilteredProjects.length;
  populateDialog(currentFilteredProjects[nextIdx]);
}

document.getElementById("dialog-prev").addEventListener("click", () => navigateDialog(-1));
document.getElementById("dialog-next").addEventListener("click", () => navigateDialog(1));

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

async function closeTopLayer(element) {
  if (!element.open) return;
  if (!supportsTopLayerExit()) {
    element.setAttribute("data-closing", "");
    const animations = element.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    }
    if (!element.hasAttribute("data-closing")) return;
    element.removeAttribute("data-closing");
  }
  element.close();
}

dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeTopLayer(dialog);
});

dialog.addEventListener("close", () => {
  dialog.returnValue = "";
  dialog.removeAttribute("data-closing");
});

dialog.querySelector(".dialog-close").addEventListener("click", (event) => {
  if (!supportsTopLayerExit()) {
    event.preventDefault();
    closeTopLayer(dialog);
  }
});

if (!("closedBy" in HTMLDialogElement.prototype)) {
  const isOutside = (event, el) => {
    const rect = el.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  let pressedOutside = false;
  dialog.addEventListener("pointerdown", (event) => {
    pressedOutside = isOutside(event, dialog);
  });
  dialog.addEventListener("pointerup", (event) => {
    if (pressedOutside && isOutside(event, dialog)) {
      closeTopLayer(dialog);
    }
  });
}

dialog.addEventListener("keydown", (event) => {
  if (!dialog.open) return;
  if (event.key === "ArrowLeft") navigateDialog(-1);
  if (event.key === "ArrowRight") navigateDialog(1);
});

/* ==========================================================================
   Copy Email Utility & Toast Feedback
   ========================================================================== */
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(PROFILE.email);
    showToast(`Copied ${PROFILE.email} to clipboard`);
  } catch {
    const input = document.createElement("textarea");
    input.value = PROFILE.email;
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    input.remove();
    showToast(`Copied ${PROFILE.email}`);
  }
}

document.querySelectorAll("[data-copy-email]").forEach((btn) => {
  btn.addEventListener("click", copyEmail);
});

/* ==========================================================================
   Helpers & Init
   ========================================================================== */
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttr(str) {
  return escapeHtml(str);
}

hydrateProfile();
renderBackground();
renderFilters();
renderProjects();
