// ===== PREVIEW CONTENT =====

const previewContent = {
  projects: {
    color: "#a96bff",
    titleHighlight: "Projects",
    subtitle: "Selected Work",
    bodyHtml: `
      <p>
        A curated selection of interfaces and experiences crafted by
        <strong>Prathamesh Khedkar</strong> — from polished client-facing dashboards
        to bold personal experiments inspired by sci-fi, holographic HUDs and cinematic
        motion design.
      </p>
      <p>
        I like building projects that feel alive: micro-interactions, soft glows,
        subtle physics and smooth transitions that make the UI feel responsive and
        intentional, not just “animated for the sake of it”.
      </p>
      <ul>
        <li><strong>Futuristic Portfolio HUD</strong> – this interface, focused on glassmorphism, video backdrops and responsive layout.</li>
        <li><strong>Interactive Project Gallery</strong> – card-based layout with keyboard navigation, filters and animated previews.</li>
        <li><strong>Concept Dashboards</strong> – analytics views that mix bold gradients, clean typography and accessible contrast.</li>
      </ul>
      <p>
        More projects are being added as I refine my visual language and explore
        WebGL, 3D assets and richer storytelling inside the browser.
      </p>
    `
  },
  about: {
    color: "#42e8ff",
    titleHighlight: "About Me",
    subtitle: "Who I Am",
    bodyHtml: `
      <p>
        I’m <strong>Prathamesh Khedkar</strong>, a frontend developer and interface designer
        who loves mixing clean layouts with cinematic, sci-fi inspired visuals.
        My favorite things to build are those little moments where a UI feels like
        a control panel from the future but still stays simple and usable.
      </p>
      <p>
        I enjoy the full journey: sketching ideas, refining them into components,
        and finally shipping smooth, performant experiences. I care a lot about
        motion that feels meaningful, typography that communicates hierarchy clearly,
        and color systems that still work in dark and light themes.
      </p>
      <ul>
        <li><strong>Focus areas:</strong> design-heavy frontends, landing pages, dashboards, portfolios.</li>
        <li><strong>Personality:</strong> detail-oriented, curious, always looking for that “extra 5%” polish.</li>
        <li><strong>Goal:</strong> build interfaces that people remember, not just scroll past.</li>
      </ul>
      <p>
        Outside of coding, I like exploring motion design references, observing real-world interfaces
        (car dashboards, control panels, product UIs) and imagining how they’d look re-designed for the web.
      </p>
    `
  },
  skills: {
    color: "#6bffb5",
    titleHighlight: "Skills",
    subtitle: "Orbiting Stack",
    bodyHtml: `
      <p>
        My skillset orbits around modern frontend development and visual design. I’m comfortable
        jumping between code and layout tools, and I love translating static designs into
        expressive live interfaces.
      </p>
      <ul>
        <li><strong>Core Web:</strong> HTML5, modern CSS, JavaScript (ES6+)</li>
        <li><strong>Frameworks:</strong> React basics, component-driven design, SPA thinking</li>
        <li><strong>Styling:</strong> Flexbox & Grid layouts, responsive design, glassmorphism, theming</li>
        <li><strong>Motion:</strong> CSS transitions & keyframes, micro-interactions, hover and scroll states</li>
        <li><strong>Practices:</strong> clean structure, reusable components, accessible color contrast</li>
      </ul>
      <p>
        I’m currently expanding into <strong>3D/WebGL concepts</strong>, more advanced animation tooling,
        and design systems thinking — building UIs that can scale, not just look great in a single screen.
      </p>
    `
  },
  contact: {
    color: "#ffcc66",
    titleHighlight: "Contact",
    subtitle: "Open Channel",
    bodyHtml: `
      <p>
        I’m open to collaborations, roles and experiments that push interfaces forward — whether that’s a
        portfolio, a landing page, a dashboard or something a bit more unusual.
      </p>
      <p>
        If you’d like to work together or just talk about ideas, feel free to reach out:
      </p>
      <ul>
        <!-- TODO: replace with your real contact links -->
        <li><strong>Email:</strong> your.email@example.com</li>
        <li><strong>GitHub:</strong> github.com/your-username</li>
        <li><strong>LinkedIn:</strong> linkedin.com/in/your-username</li>
        <li><strong>Dribbble / Behance:</strong> (optional) for visual experiments</li>
      </ul>
      <p>
        Send over a short description of what you’d like to build, and we can explore a direction that blends
        strong visuals with reliable engineering.
      </p>
    `
  }
};

// ===== PANEL + NAV + PREVIEW INTERACTION =====

const panels = document.querySelectorAll(".panel");
const navItems = document.querySelectorAll(".nav-item");
const preview = document.getElementById("section-preview");
const previewTitleEl = preview.querySelector(".section-preview-title");
const previewBodyEl = preview.querySelector(".section-preview-body");

function setActiveSection(sectionKey) {
  // Activate correct panel
  panels.forEach((panel) => {
    const isActive = panel.dataset.section === sectionKey;
    panel.classList.toggle("active", isActive);
    panel.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  // Activate correct nav item
  navItems.forEach((item) => {
    const isActive = item.dataset.section === sectionKey;
    item.classList.toggle("active", isActive);
    item.setAttribute("aria-current", isActive ? "page" : "false");
  });

  // Update preview text + accent color
  const data = previewContent[sectionKey];
  if (!data) return;

  preview.style.setProperty("--preview-accent", data.color);
  previewTitleEl.innerHTML =
    `<span class="section-preview-highlight">${data.titleHighlight}</span> · ${data.subtitle}`;
  previewBodyEl.innerHTML = data.bodyHtml;
}

// Bind events
panels.forEach((panel) => {
  const key = panel.dataset.section;
  panel.addEventListener("mouseenter", () => setActiveSection(key));
  panel.addEventListener("focus", () => setActiveSection(key));
  panel.addEventListener("click", () => setActiveSection(key));
});

navItems.forEach((item) => {
  const key = item.dataset.section;
  item.addEventListener("click", () => setActiveSection(key));
});

// Initial state
setActiveSection("projects");

// ===== THEME TOGGLE LOGIC =====

const themeCheckbox = document.getElementById("theme-toggle-checkbox");

function applySavedTheme() {
  const saved = localStorage.getItem("theme");

  if (saved === "light") {
    document.body.classList.add("light");
    if (themeCheckbox) themeCheckbox.checked = true;
  } else if (saved === "dark") {
    document.body.classList.remove("light");
    if (themeCheckbox) themeCheckbox.checked = false;
  } else {
    // No saved theme: match system preference if available
    const prefersLight = window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: light)").matches;
    if (prefersLight) {
      document.body.classList.add("light");
      if (themeCheckbox) themeCheckbox.checked = true;
    }
  }
}

applySavedTheme();

if (themeCheckbox) {
  themeCheckbox.addEventListener("change", () => {
    if (themeCheckbox.checked) {
      document.body.classList.add("light");
      localStorage.setItem("theme", "light");
    } else {
      document.body.classList.remove("light");
      localStorage.setItem("theme", "dark");
    }
  });
}
