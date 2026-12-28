// ========================================
// SHIFALI DINESH — PERSONAL PORTFOLIO
// ========================================


// ========================================
// 02. LIGHT AND DARK MODE
// ========================================

(function () {

    const root = document.documentElement;

    const themeToggle = document.getElementById("theme-toggle");


    const moonIcon = document.querySelector(".moon-icon");

    const sunIcon = document.querySelector(".sun-icon");


    function applyTheme(theme) {

        root.setAttribute("data-theme", theme);


        if (theme === "dark") {


            if (moonIcon) {

                moonIcon.setAttribute("hidden", "");

            }

            if (sunIcon) {

                sunIcon.removeAttribute("hidden");

            }

        } else {


            if (moonIcon) {

                moonIcon.removeAttribute("hidden");

            }

            if (sunIcon) {

                sunIcon.setAttribute("hidden", "");

            }

        }


        try {

            localStorage.setItem("portfolio-theme", theme);

        } catch (error) {

            console.log("Theme preference could not be saved.");

        }

    }


    let savedTheme = "light";


    try {

        const storedTheme =
            localStorage.getItem("portfolio-theme");

        if (storedTheme === "light" || storedTheme === "dark") {

            savedTheme = storedTheme;

        }

    } catch (error) {

        console.log("Theme preference could not be loaded.");

    }


    applyTheme(savedTheme);


    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            const currentTheme =
                root.getAttribute("data-theme");

            applyTheme(

                currentTheme === "dark"

                    ? "light"

                    : "dark"

            );

            themeToggle.classList.remove("theme-rotating");

            requestAnimationFrame(function () {

                themeToggle.classList.add("theme-rotating");

            });

        });


        themeToggle.addEventListener("animationend", function () {

            themeToggle.classList.remove("theme-rotating");

        });

    }

})();


// ========================================
// 04. RESEARCH ACCORDION
// ========================================

(function () {

    const buttons =
        document.querySelectorAll(".research-toggle");


    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            const card =
                button.closest(".research-card");

            const panel =
                document.getElementById(

                    button.getAttribute("aria-controls")

                );


            if (!card || !panel) {

                return;

            }


            const isOpen =

                button.getAttribute("aria-expanded") === "true";


            const nextState = !isOpen;


            card.classList.toggle("is-open", nextState);


            button.setAttribute(

                "aria-expanded",

                String(nextState)

            );


            panel.setAttribute(

                "aria-hidden",

                String(!nextState)

            );


            if (nextState) {

                panel.removeAttribute("inert");

            } else {

                panel.setAttribute("inert", "");

            }

        });

    });

})();


// ========================================
// 05. HOMEPAGE ORBITAL ANIMATION
// ========================================

(function () {

    const backOrbit =
        document.querySelector(".orbit-back");

    const frontOrbit =
        document.querySelector(".orbit-front");


    if (!backOrbit || !frontOrbit) {

        return;

    }


    if (frontOrbit.querySelector(".animated-orbital-marker")) {

        return;

    }


    const svgNS = "http://www.w3.org/2000/svg";


    const orbitPath =

        "M351.54 143.88 " +

        "A185 70 -35 0 1 48.46 356.12 " +

        "A185 70 -35 0 1 351.54 143.88";


    function createMarker(layer, isFront) {

        const marker = document.createElementNS(

            svgNS,

            "circle"

        );


        marker.setAttribute(

            "class",

            "animated-orbital-marker"

        );

        marker.setAttribute("r", "4.5");

        marker.setAttribute(

            "opacity",

            isFront ? "1" : "0"

        );


        const motion = document.createElementNS(

            svgNS,

            "animateMotion"

        );


        motion.setAttribute("dur", "14s");

        motion.setAttribute("repeatCount", "indefinite");

        motion.setAttribute("path", orbitPath);


        const visibility = document.createElementNS(

            svgNS,

            "animate"

        );


        visibility.setAttribute(

            "attributeName",

            "opacity"

        );

        visibility.setAttribute(

            "values",

            isFront ? "1;0;0" : "0;1;1"

        );

        visibility.setAttribute("keyTimes", "0;0.5;1");

        visibility.setAttribute("calcMode", "discrete");

        visibility.setAttribute("dur", "14s");

        visibility.setAttribute("repeatCount", "indefinite");


        marker.appendChild(motion);

        marker.appendChild(visibility);

        layer.appendChild(marker);

    }


    const staticMarker =
        frontOrbit.querySelector(".orbital-marker");


    if (staticMarker) {

        staticMarker.classList.add("static-orbital-marker");

    }


    createMarker(backOrbit, false);

    createMarker(frontOrbit, true);

})();


// ========================================
// 06. BACKGROUND CONSTELLATIONS
// ========================================

(function () {

    const main = document.querySelector(".main-content");


    if (!main) {

        return;

    }


    const sky = document.createElement("div");

    sky.className = "portfolio-sky";

    sky.setAttribute("aria-hidden", "true");


    sky.innerHTML = `

        <svg class="sky-constellation sky-top-right"
             viewBox="0 0 220 180"
             fill="none">

            <path d="M15 60 L65 25 L110 70
                     L160 32 L195 100 L135 145"
                  stroke="currentColor"
                  stroke-width="0.8"
                  stroke-dasharray="3 5"/>

            <g fill="currentColor">

                <circle cx="15" cy="60" r="2"/>

                <circle cx="65" cy="25" r="2.5"/>

                <circle cx="110" cy="70" r="2"/>

                <circle cx="160" cy="32" r="3"/>

                <circle cx="195" cy="100" r="2"/>

                <circle cx="135" cy="145" r="2.5"/>

            </g>

        </svg>

        <svg class="sky-constellation sky-bottom-left"
             viewBox="0 0 220 180"
             fill="none">

            <path d="M15 130 L55 75 L95 105
                     L145 40 L195 65"
                  stroke="currentColor"
                  stroke-width="0.8"
                  stroke-dasharray="3 5"/>

            <g fill="currentColor">

                <circle cx="15" cy="130" r="2"/>

                <circle cx="55" cy="75" r="2"/>

                <circle cx="95" cy="105" r="2.5"/>

                <circle cx="145" cy="40" r="2"/>

                <circle cx="195" cy="65" r="3"/>

            </g>

        </svg>

        <span class="sky-star sky-star-one">✦</span>

        <span class="sky-star sky-star-two">✧</span>

        <span class="sky-star sky-star-three">✦</span>

    `;


    main.prepend(sky);

})();


// ========================================
// 07. PAGE ENTRANCE ANIMATIONS
// ========================================

(function () {

    const selectors = [

        ".hero-text",

        ".hero-visual",

        ".about-page-title",

        ".about-content",

        ".page-header",

        ".flagship-card",

        ".research-header",

        ".research-card",

        ".case-hero"

    ];


    const elements = [

        ...document.querySelectorAll(selectors.join(","))

    ];


    elements.slice(0, 8).forEach(function (element, index) {

        element.classList.add("portfolio-enter");

        element.style.setProperty(

            "--entrance-delay",

            Math.min(index * 90, 360) + "ms"

        );

    });

})();


// ========================================
// 08. PROJECT HOVER EFFECTS
// ========================================

(function () {

    const cards = document.querySelectorAll(

        ".project-card, " +

        ".flagship-card, " +

        ".technical-project-card"

    );


    cards.forEach(function (card) {

        if (card.classList.contains("portfolio-project-hover")) {

            return;

        }


        card.classList.add("portfolio-project-hover");


        ["tl", "tr", "bl", "br"].forEach(function (position) {

            const corner = document.createElement("span");

            corner.className =

                "project-hover-corner corner-" + position;

            corner.setAttribute("aria-hidden", "true");

            card.appendChild(corner);

        });

    });

})();


// ========================================
// 09. CASE STUDY READING PROGRESS
// ========================================

(function () {

    const navigation =
        document.querySelector(".case-navigation");

    const content =
        document.querySelector(".case-content");


    if (!navigation || !content) {

        return;

    }


    const progress = document.createElement("div");

    progress.className = "portfolio-reading-progress";

    progress.setAttribute("aria-hidden", "true");


    progress.innerHTML = `

        <span class="portfolio-progress-fill"></span>

        <span class="portfolio-progress-star">

            <svg viewBox="0 0 24 24">

                <path d="M12 0
                         Q12 12 24 12
                         Q12 12 12 24
                         Q12 12 0 12
                         Q12 12 12 0Z"/>

            </svg>

        </span>

    `;


    navigation.appendChild(progress);


    function updateProgress() {

        const top =

            content.getBoundingClientRect().top

            + window.scrollY;


        const start =

            top - window.innerHeight * 0.2;


        const length = Math.max(

            content.offsetHeight - window.innerHeight * 0.6,

            1

        );


        const fraction = Math.max(

            0,

            Math.min(

                1,

                (window.scrollY - start) / length

            )

        );


        progress.style.setProperty(

            "--reading-progress",

            fraction * 100 + "%"

        );

    }


    window.addEventListener("scroll", updateProgress, {

        passive: true

    });

    window.addEventListener("resize", updateProgress);


    updateProgress();

})();


// ========================================
// 10. INTERACTIVE ENGINEERING TOOLKIT
// ========================================

(function () {

    const main = document.querySelector(".main-content");


    if (!main) {

        return;

    }


    const headings = [

        ...main.querySelectorAll("h2, h3")

    ];


    const toolkitHeading = headings.find(function (heading) {

        return heading.textContent

            .toLowerCase()

            .includes("toolkit");

    });


    if (!toolkitHeading) {

        return;

    }


    const section = toolkitHeading.closest("section") || main;


    let grid = section.querySelector(

        ".toolkit-grid, .skills-grid, .toolkit-cards"

    );


    if (!grid) {

        grid = main.querySelector(

            ".toolkit-grid, .skills-grid, .toolkit-cards"

        );

    }


    let cards = [];


    if (grid) {

        cards = [...grid.children].filter(function (child) {

            return child.querySelector("h3, h4");

        });

    }


    if (!cards.length) {

        cards = [

            ...section.querySelectorAll(

                ".toolkit-card, .skill-card, " +

                ".toolkit-category, .skill-category, " +

                ".skill-group, .toolkit-item, .skill-block"

            )

        ].filter(function (card) {

            return card.querySelector("h3, h4");

        });


        if (

            cards.length &&

            cards.every(function (card) {

                return card.parentElement === cards[0].parentElement;

            })

        ) {

            grid = cards[0].parentElement;

        }

    }


    if (!grid || cards.length < 2) {

        return;

    }


    cards = cards.filter(function (card) {

        return card.parentElement === grid;

    });


    if (cards.length < 2) {

        return;

    }


    const map = document.createElement("div");

    map.className = "portfolio-toolkit-map";

    map.setAttribute("role", "group");

    map.setAttribute(

        "aria-label",

        "Explore engineering skill categories"

    );


    if (cards.length === 6) {

        map.innerHTML = `

            <svg class="portfolio-toolkit-connections"
                 viewBox="0 0 600 240"
                 preserveAspectRatio="none"
                 aria-hidden="true">

                <g fill="none"
                   stroke="currentColor"
                   stroke-width="1"
                   stroke-dasharray="4 4">

                    <path d="M100 37L300 120"/>

                    <path d="M300 37V120"/>

                    <path d="M500 37L300 120"/>

                    <path d="M100 203L300 120"/>

                    <path d="M300 203V120"/>

                    <path d="M500 203L300 120"/>

                </g>

            </svg>

        `;

    } else {

        map.style.gridTemplateRows = "auto";

    }


    const core = document.createElement("div");

    core.className = "portfolio-toolkit-core";


    core.innerHTML = `

        <svg viewBox="0 0 24 24" aria-hidden="true">

            <path d="M12 0
                     Q12 12 24 12
                     Q12 12 12 24
                     Q12 12 0 12
                     Q12 12 12 0Z"/>

        </svg>

        <span>Toolkit</span>

    `;


    map.appendChild(core);


    if (cards.length !== 6) {

        core.style.gridRow = "1";

        core.style.gridColumn = "1 / -1";

    }


    const buttons = [];


    function selectCategory(selectedIndex) {

        cards.forEach(function (card, index) {

            const selected = index === selectedIndex;

            card.hidden = !selected;

            buttons[index].setAttribute(

                "aria-pressed",

                String(selected)

            );

        });

    }


    cards.forEach(function (card, index) {

        const title =

            card.querySelector("h3, h4")

                .textContent

                .trim();


        const button = document.createElement("button");

        button.className = "portfolio-toolkit-button";

        button.type = "button";

        button.textContent = title;

        button.setAttribute("aria-pressed", "false");


        if (!card.id) {

            card.id = "portfolio-skill-category-" + index;

        }


        button.setAttribute("aria-controls", card.id);

        card.classList.add("portfolio-toolkit-card");


        if (cards.length === 6) {

            button.style.gridColumn = String(index % 3 + 1);

            button.style.gridRow = index < 3 ? "1" : "3";

        }


        button.addEventListener("click", function () {

            selectCategory(index);

        });


        buttons.push(button);

        map.appendChild(button);

    });


    grid.before(map);

    grid.classList.add("portfolio-toolkit-grid");

    selectCategory(0);

})();


// ========================================
// 11. STAR BACK-TO-TOP BUTTON
// ========================================

(function () {

    const main = document.querySelector(".main-content");


    if (!main) {

        return;

    }


    const button = document.createElement("button");

    button.className = "portfolio-back-top";

    button.type = "button";

    button.setAttribute("aria-label", "Back to top");

    button.title = "Back to top";

    button.tabIndex = -1;


    button.innerHTML = `

        <svg viewBox="0 0 40 40" aria-hidden="true">

            <path d="M20 0
                     Q20 20 40 20
                     Q20 20 20 40
                     Q20 20 0 20
                     Q20 20 20 0Z"
                  fill="currentColor"/>

            <path d="M20 27V13
                     M14 19L20 13L26 19"
                  fill="none"
                  stroke="var(--color-surface)"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>

        </svg>

    `;


    document.body.appendChild(button);


    function updateVisibility() {

        const visible = window.scrollY > 350;

        button.classList.toggle("is-visible", visible);

        button.tabIndex = visible ? 0 : -1;

    }


    function updateDockOffset() {

        const sidebar = document.querySelector(".sidebar");

        let offset = 0;


        if (sidebar && window.innerWidth <= 760) {

            offset = Math.max(

                0,

                window.innerHeight

                    - sidebar.getBoundingClientRect().top

            );

        }


        document.documentElement.style.setProperty(

            "--portfolio-dock-offset",

            offset + "px"

        );

    }


    button.addEventListener("click", function () {

        const reducedMotion = window.matchMedia(

            "(prefers-reduced-motion: reduce)"

        ).matches;


        if (!main.hasAttribute("tabindex")) {

            main.setAttribute("tabindex", "-1");

        }


        main.focus({

            preventScroll: true

        });


        window.scrollTo({

            top: 0,

            behavior: reducedMotion

                ? "instant"

                : "smooth"

        });

    });


    window.addEventListener("scroll", updateVisibility, {

        passive: true

    });


    window.addEventListener("resize", updateDockOffset);


    const sidebar = document.querySelector(".sidebar");


    if (sidebar && "ResizeObserver" in window) {

        const observer = new ResizeObserver(updateDockOffset);

        observer.observe(sidebar);

    }


    updateVisibility();

    updateDockOffset();

})();