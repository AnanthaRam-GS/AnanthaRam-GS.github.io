(function () {
    const data = window.portfolioData || {};
    const doc = document.documentElement;
    const navToggle = document.querySelector("[data-nav-toggle]");
    const navList = document.querySelector("[data-nav-list]");
    const themeToggle = document.querySelector("[data-theme-toggle]");
    const themeLabel = document.querySelector("[data-theme-label]");
    const progressBar = document.querySelector("[data-scroll-progress]");
    const projectSearch = document.querySelector("[data-project-search]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const createElement = (tag, className, text) => {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (text) element.textContent = text;
        return element;
    };

    const createLink = (href, text, className) => {
        const link = createElement("a", className, text);
        link.href = href;
        if (/^https?:\/\//.test(href)) {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        }
        return link;
    };

    const clearHydratedFallback = (target) => {
        if (target?.hasAttribute("data-hydrate")) target.replaceChildren();
    };

    const renderTags = (items) => {
        const list = createElement("ul", "tag-list");
        (items || []).forEach((item) => {
            const tag = createElement("li", "tag", item);
            list.append(tag);
        });
        return list;
    };

    const renderCard = ({ eyebrow, title, summary, tags, notes, link, linkText }) => {
        const article = createElement("article", "content-card");
        if (eyebrow) article.append(createElement("p", "content-card__eyebrow", eyebrow));
        if (title) article.append(createElement("h3", "", title));
        if (summary) article.append(createElement("p", "content-card__summary", summary));
        if (tags && tags.length) article.append(renderTags(tags));
        if (notes) article.append(createElement("p", "todo-note", notes));
        if (link) article.append(createLink(link, linkText || "Open link", "text-link"));
        return article;
    };

    const renderFocus = () => {
        const target = document.querySelector("[data-focus-list]");
        if (!target) return;
        clearHydratedFallback(target);
        (data.focus || []).forEach((item, index) => {
            const card = renderCard({
                eyebrow: item.status,
                title: item.title,
                summary: item.summary
            });
            card.style.setProperty("--card-index", index);
            target.append(card);
        });
    };

    const renderSkills = () => {
        const target = document.querySelector("[data-skills-list]");
        if (!target) return;
        clearHydratedFallback(target);
        (data.skills || []).forEach((group, index) => {
            const card = renderCard({
                eyebrow: "Skill group",
                title: group.group,
                tags: group.items
            });
            card.style.setProperty("--card-index", index);
            target.append(card);
        });
    };

    const renderExperience = () => {
        const target = document.querySelector("[data-experience-list]");
        if (!target) return;
        clearHydratedFallback(target);
        (data.experience || []).forEach((item) => {
            const entry = createElement("article", "timeline__item content-card");
            entry.append(createElement("p", "content-card__eyebrow", item.period));
            entry.append(createElement("h3", "", item.role));
            entry.append(createElement("p", "content-card__meta", item.organization));
            entry.append(createElement("p", "content-card__summary", item.summary));
            (item.details || []).forEach((detail) => entry.append(createElement("p", "content-card__summary", detail)));
            if (item.link) entry.append(createLink(item.link, "Open experience link", "text-link"));
            target.append(entry);
        });
    };

    const renderFeaturedProjects = () => {
        const target = document.querySelector("[data-featured-projects]");
        if (!target) return;
        clearHydratedFallback(target);
        (data.projects || []).filter((project) => project.featured).forEach((project, index) => {
            const article = renderProjectCard(project);
            article.style.setProperty("--card-index", index);
            target.append(article);
        });
    };

    const renderProjectCard = (project) => {
        const article = createElement("article", "project-card");
        article.dataset.projectCategory = project.category || "All";
        article.append(createElement("p", "content-card__eyebrow", `${project.category || "Project"} · ${project.period}`));
        article.append(createElement("h3", "", project.title));
        article.append(createElement("p", "content-card__meta", project.subtitle || project.summary || project.status || ""));
        article.append(createElement("p", "project-card__label", "Problem"));
        article.append(createElement("p", "content-card__summary", project.problem || "Problem statement not listed in the source material."));
        article.append(createElement("p", "project-card__label", "Contribution"));
        article.append(createElement("p", "content-card__summary", project.contribution || "Contribution summary not listed in the source material."));
        article.append(createElement("p", "project-card__label", "Architecture"));
        article.append(createElement("p", "content-card__summary", project.architecture || "Architecture notes not listed in the source material."));
        article.append(createElement("p", "project-card__label", "Outcome"));
        article.append(createElement("p", "content-card__summary", project.outcome || "Verified outcome not listed in the source material."));
        article.append(renderTags(project.stack));

        const details = createElement("details", "case-study");
        const summary = createElement("summary", "", "Case-study notes");
        const list = createElement("ul", "clean-list");
        (project.highlights || []).forEach((highlight) => {
            list.append(createElement("li", "", highlight));
        });
        if (project.details) list.append(createElement("li", "", project.details));
        details.append(summary, list);
        article.append(details);

        const actions = createElement("div", "card-actions");
        if (project.repo) actions.append(createLink(project.repo, "Repository", "text-link"));
        if (project.demo) actions.append(createLink(project.demo, "Demo", "text-link"));
        if (!project.demo) actions.append(createElement("span", "content-card__meta", "No live demo listed"));
        article.append(actions);
        return article;
    };

    const renderProjectArchive = () => {
        const target = document.querySelector("[data-project-archive]");
        if (!target) return;
        target.innerHTML = "";
        const projects = getFilteredProjects();
        if (!projects.length) {
            const row = document.createElement("tr");
            const cell = createElement("td", "archive-empty", `No confirmed projects match this ${getActiveFilter()} view yet.`);
            cell.colSpan = 6;
            row.append(cell);
            target.append(row);
            return;
        }
        projects.forEach((project) => {
            const row = document.createElement("tr");
            row.dataset.projectCategory = project.category || "All";
            row.append(createElement("th", "", project.title));
            row.lastElementChild.scope = "row";
            row.append(createElement("td", "", project.category || "Uncategorized"));
            row.append(createElement("td", "", project.period));
            row.append(createElement("td", "", (project.stack || []).join(", ")));
            row.append(createElement("td", "", project.status || "Status not listed"));
            const linkCell = document.createElement("td");
            linkCell.append(project.repo ? createLink(project.repo, "Repository", "text-link") : createElement("span", "content-card__meta", "No repository listed"));
            row.append(linkCell);
            target.append(row);
        });
    };

    const getActiveFilter = () => document.querySelector("[data-filter][aria-pressed='true']")?.dataset.filter || "All";

    const getFilteredProjects = () => {
        const activeFilter = getActiveFilter();
        const query = (projectSearch?.value || "").trim().toLowerCase();
        return (data.projects || []).filter((project) => {
            const matchesFilter = activeFilter === "All" || project.category === activeFilter || (project.stack || []).includes(activeFilter);
            const haystack = [
                project.title,
                project.subtitle,
                project.category,
                project.problem,
                project.contribution,
                project.architecture,
                project.outcome,
                project.period,
                project.status,
                ...(project.stack || [])
            ].join(" ").toLowerCase();
            return matchesFilter && (!query || haystack.includes(query));
        });
    };

    const renderProjectFilters = () => {
        const target = document.querySelector("[data-project-filters]");
        if (!target) return;
        (data.projectFilters || ["All"]).forEach((filter, index) => {
            const button = createElement("button", "filter-button", filter);
            button.type = "button";
            button.dataset.filter = filter;
            button.setAttribute("aria-pressed", index === 0 ? "true" : "false");
            button.addEventListener("click", () => {
                target.querySelectorAll("[data-filter]").forEach((item) => item.setAttribute("aria-pressed", "false"));
                button.setAttribute("aria-pressed", "true");
                renderProjectArchive();
            });
            target.append(button);
        });
    };

    const renderResearch = () => {
        const target = document.querySelector("[data-research-list]");
        if (!target) return;
        (data.research || []).forEach((item) => {
            const card = renderCard({
                eyebrow: `${item.venue} · ${item.year}`,
                title: item.title,
                summary: `${item.summary} ${item.contribution ? item.contribution : ""}`,
                notes: `${item.status ? `Status: ${item.status}. ` : ""}${item.notes || ""}`,
                link: item.link,
                linkText: "Open publication"
            });
            card.classList.add("research-card");
            target.append(card);
        });
    };

    const renderAchievements = () => {
        const target = document.querySelector("[data-achievements-list]");
        if (!target) return;
        (data.achievements || []).forEach((item, index) => {
            const card = renderCard({
                eyebrow: item.year,
                title: item.title,
                summary: item.context,
                notes: item.notes
            });
            card.classList.add("achievement-card");
            card.style.setProperty("--card-index", index);
            target.append(card);
        });
    };

    const renderCertifications = () => {
        const target = document.querySelector("[data-certifications-list]");
        if (!target) return;
        (data.certifications || []).forEach((item) => {
            target.append(renderCard({
                eyebrow: item.date,
                title: item.title,
                summary: item.issuer,
                link: item.credentialUrl,
                linkText: "Open credential"
            }));
        });
    };

    const renderEducation = () => {
        const target = document.querySelector("[data-education-list]");
        if (!target) return;
        (data.education || []).forEach((item) => {
            const card = renderCard({
                eyebrow: item.period,
                title: item.degree,
                summary: item.institution
            });
            const list = createElement("ul", "clean-list");
            (item.details || []).forEach((detail) => {
                list.append(createElement("li", "", detail));
            });
            card.append(list);
            target.append(card);
        });
    };

    const renderContact = () => {
        const target = document.querySelector("[data-contact-list]");
        const profile = data.profile || {};
        if (!target) return;
        [
            { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
            { label: "Phone", value: profile.phone, href: `tel:${String(profile.phone || "").replace(/\s+/g, "")}` },
            { label: "GitHub", value: "AnanthaRam-GS", href: profile.github },
            { label: "LinkedIn", value: "anantharam-g-s", href: profile.linkedin },
            { label: "Resume", value: "PDF", href: profile.resume }
        ].forEach((item) => {
            if (!item.value || !item.href) return;
            target.append(renderCard({
                eyebrow: item.label,
                title: item.value,
                link: item.href,
                linkText: `Open ${item.label}`
            }));
        });
    };

    const setTheme = (theme) => {
        doc.dataset.theme = theme;
        window.localStorage.setItem("portfolio-theme", theme);
        if (themeLabel) themeLabel.textContent = theme === "dark" ? "Light" : "Dark";
    };

    const initTheme = () => {
        const savedTheme = window.localStorage.getItem("portfolio-theme");
        const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
        setTheme(doc.dataset.theme || savedTheme || preferredTheme);
        themeToggle?.addEventListener("click", () => {
            setTheme(doc.dataset.theme === "dark" ? "light" : "dark");
        });
    };

    const initNavigation = () => {
        const setMenuState = (isOpen, moveFocus = false) => {
            navToggle?.setAttribute("aria-expanded", String(isOpen));
            navToggle?.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
            navList?.toggleAttribute("data-open", isOpen);
            if (isOpen && moveFocus) navList?.querySelector("a")?.focus();
        };

        navToggle?.addEventListener("click", () => {
            const isOpen = navToggle.getAttribute("aria-expanded") === "true";
            setMenuState(!isOpen, !isOpen);
        });

        navList?.addEventListener("click", (event) => {
            if (event.target instanceof HTMLAnchorElement) {
                setMenuState(false);
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key !== "Escape" || navToggle?.getAttribute("aria-expanded") !== "true") return;
            setMenuState(false);
            navToggle?.focus();
        });

        const links = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
        const sections = links.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                links.forEach((link) => link.removeAttribute("aria-current"));
                const active = document.querySelector(`.site-nav a[href="#${entry.target.id}"]`);
                active?.setAttribute("aria-current", "page");
            });
        }, { rootMargin: "-45% 0px -45% 0px", threshold: 0.01 });

        sections.forEach((section) => observer.observe(section));
    };

    const initMetadata = () => {
        const year = document.querySelector("[data-current-year]");
        if (year) year.textContent = new Date().getFullYear();
    };

    const initProjectSearch = () => {
        projectSearch?.addEventListener("input", renderProjectArchive);
    };

    const initRoleRotator = () => {
        const target = document.querySelector("[data-role-label]");
        const roles = data.roles || [];
        if (!target || roles.length < 2 || reduceMotion.matches) return;
        let index = 0;
        window.setInterval(() => {
            index = (index + 1) % roles.length;
            target.dataset.changing = "true";
            window.setTimeout(() => {
                target.textContent = roles[index];
                target.dataset.changing = "false";
            }, 180);
        }, 2600);
    };

    const initReveal = () => {
        const targets = document.querySelectorAll(".section-shell, .content-card, .project-card, .archive-table-wrap");
        targets.forEach((target) => target.dataset.reveal = "pending");
        if (reduceMotion.matches) {
            targets.forEach((target) => target.dataset.reveal = "visible");
            return;
        }
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.dataset.reveal = "visible";
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12 });
        targets.forEach((target) => observer.observe(target));
    };

    const initPointerEffect = () => {
        if (!window.matchMedia("(pointer: fine)").matches || reduceMotion.matches) return;
        document.querySelectorAll(".content-card, .project-card, .signal-panel").forEach((card) => {
            card.addEventListener("pointermove", (event) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
                card.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
            });
        });
    };

    const initScrollProgress = () => {
        if (!progressBar) return;
        const updateProgress = () => {
            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
            progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
        };
        updateProgress();
        window.addEventListener("scroll", updateProgress, { passive: true });
        window.addEventListener("resize", updateProgress);
    };

    renderProjectFilters();
    renderFocus();
    renderSkills();
    renderExperience();
    renderFeaturedProjects();
    renderProjectArchive();
    renderResearch();
    renderAchievements();
    renderCertifications();
    renderEducation();
    renderContact();
    initTheme();
    initNavigation();
    initMetadata();
    initProjectSearch();
    initRoleRotator();
    initReveal();
    initPointerEffect();
    initScrollProgress();
}());
