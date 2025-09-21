(() => {
  const educationEntries = [
    {
      title: "B.S. in Computer Science",
      institution: "Universidad Politecnica de Madrid",
      period: "2018-2022",
      location: "Madrid, Spain",
      summary: "Specialized in software engineering, distributed systems, and data visualization.",
      achievements: [
        "Graduated in the top 10 percent with a research thesis on real time collaboration tools.",
        "Led the student developer club delivering a campus attendance application adopted by 5,000+ users."
      ],
      extras: [
        { label: "Key courses", value: "Advanced algorithms, cloud architectures, product design studio." },
        { label: "Thesis", value: "Designed a multiplayer design system editor powered by CRDTs." }
      ]
    },
    {
      title: "Erasmus Exchange in Human-Computer Interaction",
      institution: "Technical University of Munich",
      period: "Spring 2021",
      location: "Munich, Germany",
      summary: "Immersive semester focused on tangible interfaces and user research.",
      achievements: [
        "Shipped a tangible prototype for museum storytelling featured during the semester showcase.",
        "Collaborated with an international team applying design sprints and rapid prototyping."
      ],
      extras: [
        { label: "Focus", value: "Interactive media, user testing, augmented reality toolkits." },
        { label: "Takeaway", value: "Improved cross-cultural collaboration and workshop facilitation skills." }
      ]
    },
    {
      title: "Product Engineering Nanodegree",
      institution: "Udacity",
      period: "2023",
      location: "Remote",
      summary: "Six-month mentorship program oriented around building full-stack side projects.",
      achievements: [
        "Designed a design system starter kit reused across four personal products.",
        "Automated CI/CD workflows with accessibility and performance gates, cutting deployment time by 25 percent."
      ],
      extras: [
        { label: "Stack", value: "React, TypeScript, Node.js, Playwright, GitHub Actions." },
        { label: "Mentorship", value: "Coached a cohort of eight peers on testing culture and delivery habits." }
      ]
    }
  ];

  const projectEntries = [
    {
      title: "Journey Atlas",
      period: "2024",
      summary: "Responsive travel planning companion that aggregates destinations, budgets, and weather insights.",
      impact: "200+ active users with a 40 percent return rate after the redesign sprint.",
      achievements: [
        "Crafted a drag-and-drop itinerary builder with offline persistence through IndexedDB.",
        "Integrated third-party APIs with resilient fallbacks to keep the experience responsive on slow networks.",
        "Implemented automated Lighthouse checks lifting the performance score from 62 to 93."
      ],
      tags: ["web", "react", "ui"],
      links: [
        { label: "Live demo", url: "https://journey-atlas.example.com" },
        { label: "Case study", url: "https://medium.com/@alvaro/journey-atlas" }
      ],
      extras: [
        { label: "Role", value: "Product designer and full stack engineer." },
        { label: "Stack", value: "React, Zustand, Tailwind, Cloudflare Workers." }
      ]
    },
    {
      title: "Sensorium",
      period: "2023",
      summary: "Real-time dashboard translating IoT sensor data into sustainability insights for small offices.",
      impact: "Helped cut energy usage by 18 percent during the pilot thanks to alert driven interventions.",
      achievements: [
        "Designed a modular data pipeline and visual alerting system using WebSockets and D3.js.",
        "Implemented a rules engine to surface anomalies and recommendations from time series data.",
        "Developed exportable analytics packs in PDF and CSV for stakeholder reporting."
      ],
      tags: ["data", "visualization", "node"],
      links: [
        { label: "GitHub", url: "https://github.com/illa402/sensorium" }
      ],
      extras: [
        { label: "Stack", value: "Node.js, PostgreSQL, D3.js, WebSocket." },
        { label: "Challenge", value: "Balanced live updates with battery constraints on edge devices." }
      ]
    },
    {
      title: "StoryForge",
      period: "2022",
      summary: "Narrative prototyping toolkit helping UX teams co-create interactive storyboards with stakeholders.",
      impact: "Adopted by six design teams, accelerating narrative prototyping cycles by roughly 30 percent.",
      achievements: [
        "Built collaborative editing with operational transformation to support multi-user sessions.",
        "Scripted guided facilitation modes that adapt to remote and in-person workshops.",
        "Recorded analytics funnels to surface engagement drop-offs and inform content tweaks."
      ],
      tags: ["product", "collaboration", "design"],
      links: [
        { label: "Playground", url: "https://storyforge.example.com" }
      ],
      extras: [
        { label: "Stack", value: "SvelteKit, Firebase, WebRTC." },
        { label: "Highlight", value: "Hosted 15+ workshops blending physical and digital storyboards." }
      ]
    }
  ];

  document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    const educationList = document.querySelector("[data-education-list]");
    const projectList = document.querySelector("[data-project-list]");
    const filterBar = document.querySelector("[data-filter-bar]");
    const navButtons = document.querySelectorAll("[data-target]");
    const themeToggle = document.querySelector("[data-theme-toggle]");

    if (educationList) {
      renderEducation(educationList);
    }

    if (filterBar && projectList) {
      initProjects(filterBar, projectList);
    }

    initNavigation(navButtons);
    initThemeToggle(themeToggle, root);
  });

  function renderEducation(container) {
    container.innerHTML = "";
    const fragment = document.createDocumentFragment();
    educationEntries.forEach(entry => {
      fragment.appendChild(createEducationCard(entry));
    });
    container.appendChild(fragment);
  }

  function initProjects(filterBar, projectList) {
    let activeFilter = "All";
    const controls = [];
    const uniqueTags = Array.from(new Set(projectEntries.flatMap(project => project.tags))).sort((a, b) => a.localeCompare(b));

    const createChip = (tag) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "filter-chip";
      button.dataset.filter = tag;
      button.textContent = tag === "All" ? "All" : formatTag(tag);
      button.setAttribute("aria-pressed", tag === activeFilter ? "true" : "false");
      button.addEventListener("click", () => {
        if (activeFilter === tag) {
          return;
        }
        activeFilter = tag;
        controls.forEach(ctrl => ctrl.setAttribute("aria-pressed", ctrl.dataset.filter === activeFilter ? "true" : "false"));
        renderProjectCards();
      });
      controls.push(button);
      return button;
    };

    filterBar.appendChild(createChip("All"));
    uniqueTags.forEach(tag => filterBar.appendChild(createChip(tag)));

    const renderProjectCards = () => {
      projectList.innerHTML = "";
      const entries = activeFilter === "All"
        ? projectEntries
        : projectEntries.filter(project => project.tags.includes(activeFilter));
      const fragment = document.createDocumentFragment();
      entries.forEach(entry => fragment.appendChild(createProjectCard(entry)));
      projectList.appendChild(fragment);
    };

    renderProjectCards();
  }

  function initNavigation(buttons) {
    if (!buttons || buttons.length === 0) {
      return;
    }
    buttons.forEach(button => {
      button.addEventListener("click", () => {
        const targetId = button.dataset.target;
        if (!targetId) {
          return;
        }
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          highlightSection(target);
        }
      });
    });
  }

  function initThemeToggle(button, root) {
    if (!button || !root) {
      return;
    }

    const storageKey = "interactive-cv-theme";
    const prefersDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    const storedTheme = readStoredTheme();
    const hasStoredTheme = typeof storedTheme === "string";

    applyTheme(hasStoredTheme ? storedTheme : prefersDark && prefersDark.matches ? "dark" : "light");

    button.addEventListener("click", () => {
      const currentTheme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      storeTheme(nextTheme);
    });

    if (prefersDark && typeof prefersDark.addEventListener === "function") {
      prefersDark.addEventListener("change", event => {
        if (readStoredTheme()) {
          return;
        }
        applyTheme(event.matches ? "dark" : "light");
      });
    }

    function applyTheme(theme) {
      if (theme === "dark") {
        root.setAttribute("data-theme", "dark");
      } else {
        root.removeAttribute("data-theme");
      }
      updateButton(theme);
    }

    function updateButton(theme) {
      button.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      button.textContent = theme === "dark" ? "Use light theme" : "Use dark theme";
    }

    function readStoredTheme() {
      try {
        return window.localStorage.getItem(storageKey);
      } catch (error) {
        return null;
      }
    }

    function storeTheme(theme) {
      try {
        window.localStorage.setItem(storageKey, theme);
      } catch (error) {
        // no-op when storage is not available
      }
    }
  }

  function createEducationCard(entry) {
    const card = document.createElement("article");
    card.className = "info-card timeline-card";
    card.dataset.expanded = "false";

    const header = document.createElement("div");
    header.className = "info-card__header";

    const title = document.createElement("h3");
    title.className = "info-card__title";
    title.textContent = entry.title;
    header.appendChild(title);

    const meta = document.createElement("p");
    meta.className = "info-card__meta";
    meta.textContent = [entry.institution, entry.location, entry.period].filter(Boolean).join(" | ");
    header.appendChild(meta);

    card.appendChild(header);

    const body = document.createElement("div");
    body.className = "info-card__body";

    if (entry.summary) {
      const summary = document.createElement("p");
      summary.textContent = entry.summary;
      body.appendChild(summary);
    }

    if (Array.isArray(entry.achievements) && entry.achievements.length) {
      const list = document.createElement("ul");
      list.className = "info-card__list";
      entry.achievements.forEach(item => {
        const listItem = document.createElement("li");
        listItem.textContent = item;
        list.appendChild(listItem);
      });
      body.appendChild(list);
    }

    card.appendChild(body);

    if (Array.isArray(entry.extras) && entry.extras.length) {
      const toggle = createDetailsToggle(card);
      const details = createDetailsBlock(entry.extras);
      card.appendChild(toggle);
      card.appendChild(details);
    }

    return card;
  }

  function createProjectCard(entry) {
    const card = document.createElement("article");
    card.className = "info-card project-card";
    card.dataset.expanded = "false";
    card.dataset.tags = entry.tags.join(",");

    const header = document.createElement("div");
    header.className = "info-card__header";

    const title = document.createElement("h3");
    title.className = "info-card__title";
    title.textContent = entry.title;
    header.appendChild(title);

    const meta = document.createElement("p");
    meta.className = "info-card__meta";
    meta.textContent = [entry.period, entry.impact].filter(Boolean).join(" | ");
    header.appendChild(meta);

    card.appendChild(header);

    const body = document.createElement("div");
    body.className = "info-card__body";

    if (entry.summary) {
      const summary = document.createElement("p");
      summary.textContent = entry.summary;
      body.appendChild(summary);
    }

    if (Array.isArray(entry.achievements) && entry.achievements.length) {
      const list = document.createElement("ul");
      list.className = "info-card__list";
      entry.achievements.forEach(item => {
        const listItem = document.createElement("li");
        listItem.textContent = item;
        list.appendChild(listItem);
      });
      body.appendChild(list);
    }

    card.appendChild(body);

    if (Array.isArray(entry.tags) && entry.tags.length) {
      const tagsWrapper = document.createElement("div");
      tagsWrapper.className = "info-card__tags";
      entry.tags.forEach(tag => {
        const chip = document.createElement("span");
        chip.className = "tag";
        chip.textContent = formatTag(tag);
        tagsWrapper.appendChild(chip);
      });
      card.appendChild(tagsWrapper);
    }

    if (Array.isArray(entry.links) && entry.links.length) {
      const links = document.createElement("div");
      links.className = "project-card__links";
      entry.links.forEach(linkItem => {
        const link = document.createElement("a");
        link.href = linkItem.url;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = linkItem.label;
        links.appendChild(link);
      });
      card.appendChild(links);
    }

    if (Array.isArray(entry.extras) && entry.extras.length) {
      const toggle = createDetailsToggle(card);
      const details = createDetailsBlock(entry.extras);
      card.appendChild(toggle);
      card.appendChild(details);
    }

    return card;
  }

  function createDetailsToggle(card) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "info-card__toggle";
    button.setAttribute("aria-expanded", "false");
    button.textContent = "View details";

    button.addEventListener("click", () => {
      const expanded = card.getAttribute("data-expanded") === "true";
      card.setAttribute("data-expanded", expanded ? "false" : "true");
      button.setAttribute("aria-expanded", expanded ? "false" : "true");
      button.textContent = expanded ? "View details" : "Hide details";
    });

    return button;
  }

  function createDetailsBlock(entries) {
    const details = document.createElement("div");
    details.className = "info-card__details";

    entries.forEach(item => {
      const row = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = `${item.label}:`;
      row.appendChild(strong);
      row.appendChild(document.createTextNode(` ${item.value}`));
      details.appendChild(row);
    });

    return details;
  }

  function highlightSection(section) {
    section.classList.add("section--pulse");
    clearTimeout(section._highlightTimeout);
    section._highlightTimeout = setTimeout(() => {
      section.classList.remove("section--pulse");
    }, 1200);
  }

  function formatTag(tag) {
    if (tag.length <= 3) {
      return tag.toUpperCase();
    }
    return tag.charAt(0).toUpperCase() + tag.slice(1);
  }
})();

