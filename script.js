(() => {
  const educationEntries = [
    {
      title: "B.Sc. in Computer Science",
      institution: "Universidad Publica de Navarra",
      period: "Sep 2022 - Present",
      location: "Pamplona, Spain",
      summary: "Final-year student focused on artificial intelligence and emerging technologies within a 240 ECTS curriculum.",
      achievements: [
        "Shaping the final degree project around integrating applied machine learning into a partner company's workflow.",
        "Advanced coursework across machine learning, data wrangling, visualization, and natural language processing."
      ],
      extras: [
        { label: "EQF level", value: "Level 6 bachelor degree" },
        { label: "Credits", value: "240 ECTS" }
      ]
    },
    {
      title: "Deep Learning Specialization",
      institution: "Coursera / DeepLearning.AI",
      period: "2024",
      location: "Remote",
      summary: "Multi-course program covering convolutional, recurrent, and transformer architectures with TensorFlow.",
      achievements: [
        "Implemented CNN, RNN, and transformer models to tackle computer vision and NLP assignments.",
        "Applied regularization, hyperparameter tuning, and error analysis practices to deliver reliable models."
      ],
      extras: [
        { label: "Focus", value: "CNNs, RNNs, transformers, project guidance, regularization, object detection" },
        { label: "Credential", value: "coursera.org/specializations/deep-learning" }
      ]
    },
    {
      title: "Machine Learning Learning Plan (MLAC01)",
      institution: "Amazon Web Services Skill Builder",
      period: "2024",
      location: "Remote",
      summary: "Self-paced training exploring the AWS machine learning stack from data preparation to deployment.",
      achievements: [
        "Built end-to-end experiments on SageMaker covering data labeling, training, and model hosting.",
        "Reviewed responsible AI concepts and monitoring tactics to maintain models in production."
      ],
      extras: [
        { label: "Credential", value: "explore.skillbuilder.aws/learn/learning-plans/28/machine-learning-learning-plan" },
        { label: "Topics", value: "SageMaker pipelines, model evaluation, MLOps fundamentals" }
      ]
    }
  ];

  const projectEntries = [
    {
      title: "Structured ML Pipeline",
      period: "2024",
      summary: "Designed a reproducible scikit-learn workflow to clean, transform, and model tabular datasets.",
      impact: "Delivered a feature analysis toolkit that improved model stability on messy real-world inputs.",
      achievements: [
        "Automated detection and treatment of outliers and missing values with configurable preprocessing steps.",
        "Engineered feature selection routines and cross-validation loops to surface the most predictive signals.",
        "Packaged the pipeline for rapid experimentation and reporting to project stakeholders."
      ],
      tags: ["machine-learning", "python", "scikit-learn"],
      links: [],
      extras: [
        { label: "Role", value: "Independent data science project" },
        { label: "Tools", value: "Python, scikit-learn, pandas, matplotlib" }
      ]
    },
    {
      title: "LiDAR Deep Learning Experiments",
      period: "2025",
      summary: "Explored convolutional neural networks for LiDAR imagery classification using transfer learning and custom models.",
      impact: "Defined training, validation, and fine-tuning routines that elevated accuracy while keeping inference efficient.",
      achievements: [
        "Adapted ImageNet pre-trained backbones to accelerate convergence on sparse LiDAR datasets.",
        "Trained bespoke CNN architectures from scratch to benchmark against transfer learning baselines.",
        "Documented evaluation playbooks covering data augmentation, metrics tracking, and model selection."
      ],
      tags: ["deep-learning", "computer-vision", "pytorch"],
      links: [],
      extras: [
        { label: "Role", value: "Research-driven personal project" },
        { label: "Tools", value: "PyTorch, torchvision, NumPy" }
      ]
    },
    {
      title: "AI Fundamentals Tutoring Program",
      period: "2025 - Present",
      summary: "Designing and teaching an introductory AI curriculum for students aged 12-15.",
      impact: "Helped learners complete hands-on Python projects and understand responsible AI concepts.",
      achievements: [
        "Authored lesson plans that blend Python basics with core machine learning ideas.",
        "Mentored small groups through exercises on data exploration, simple models, and evaluation.",
        "Collected feedback from students and staff to iterate on the curriculum and engagement format."
      ],
      tags: ["education", "ai", "python"],
      links: [],
      extras: [
        { label: "Context", value: "Algorithmics tutoring initiative" },
        { label: "Focus", value: "Project-based learning, collaboration, communication" }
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

