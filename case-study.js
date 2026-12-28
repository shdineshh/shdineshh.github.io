document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       REDUCED MOTION PREFERENCE
    ====================================== */

    const reducedMotion = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    );


    /* =====================================
       INTERACTIVE ASSEMBLY
    ====================================== */

    const components = {

        traversal: {

            number: "01",

            title:
                "Traversal and rotational mechanism",

            description:

                "A snap mechanism provides tactile and audible feedback during axial movement, helping the operator maintain awareness of position while traversing the flexline."

        },

        pole: {

            number: "02",

            title:
                "Pole and vacuum hose",

            description:

                "The pole enables manual positioning and rotation of the cleaning head, while the integrated vacuum hose transports extracted foreign object debris out of the flexline."

        },

        nozzle: {

            number: "03",

            title:
                "Modular nozzle hub",

            description:

                "The nozzle hub combines interchangeable supports, rolling contact elements and a replaceable cleaning nozzle. Its modular geometry enables individual components to be modified for different flexline geometries."

        }

    };


    const componentButtons = document.querySelectorAll(

        ".cs-component-button"

    );

    const componentNumber = document.getElementById(

        "cs-component-number"

    );

    const componentTitle = document.getElementById(

        "cs-component-title"

    );

    const componentText = document.getElementById(

        "cs-component-text"

    );


    componentButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const component =

                components[button.dataset.component];

            if (

                !component ||

                !componentNumber ||

                !componentTitle ||

                !componentText

            ) {

                return;

            }


            /* Remove previous selection */

            componentButtons.forEach((otherButton) => {

                otherButton.classList.remove(

                    "is-active"

                );

                otherButton.setAttribute(

                    "aria-pressed",

                    "false"

                );

            });


            /* Highlight selected button */

            button.classList.add(

                "is-active"

            );

            button.setAttribute(

                "aria-pressed",

                "true"

            );


            /* Change component description */

            componentNumber.textContent =

                `SUBSYSTEM / ${component.number}`;

            componentTitle.textContent =

                component.title;

            componentText.textContent =

                component.description;

        });

    });


    /* =====================================
       HORIZONTAL STICKY NAVIGATION
    ====================================== */

    const navigation = document.querySelector(

        ".cs-section-nav"

    );

    const sectionLinks = Array.from(

        document.querySelectorAll(

            ".cs-section-nav a"

        )

    );


    const sections = sectionLinks

        .map((link) => {

            const sectionId =

                link.getAttribute("href").slice(1);

            return document.getElementById(

                sectionId

            );

        })

        .filter(Boolean);


    /* =====================================
       ACTIVE SECTION TRACKING
    ====================================== */

    function updateActiveSection() {

        if (sections.length === 0) {

            return;

        }


        let activeSection = sections[0].id;


        const offset = navigation

            ? navigation.offsetHeight + 80

            : 120;


        sections.forEach((section) => {

            const position =

                section.getBoundingClientRect();

            if (position.top <= offset) {

                activeSection = section.id;

            }

        });


        /* Activate final section at page bottom */

        const distanceFromBottom =

            document.documentElement.scrollHeight

            - window.innerHeight

            - window.scrollY;


        if (distanceFromBottom <= 35) {

            activeSection =

                sections[sections.length - 1].id;

        }


        /* Update active navigation link */

        sectionLinks.forEach((link) => {

            const isActive =

                link.getAttribute("href")

                === `#${activeSection}`;


            link.classList.toggle(

                "is-active",

                isActive

            );


            if (isActive) {

                link.setAttribute(

                    "aria-current",

                    "location"

                );

            } else {

                link.removeAttribute(

                    "aria-current"

                );

            }

        });

    }


    /* =====================================
       SMOOTH SECTION SCROLLING
    ====================================== */

    sectionLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const sectionId =

                link.getAttribute("href").slice(1);


            const section =

                document.getElementById(sectionId);


            if (!section) {

                return;

            }


            event.preventDefault();


            /* Overview goes to the very top */

            if (sectionId === "overview") {

                window.scrollTo({

                    top: 0,

                    behavior: reducedMotion.matches

                        ? "auto"

                        : "smooth"

                });

            } else {

                section.scrollIntoView({

                    behavior: reducedMotion.matches

                        ? "auto"

                        : "smooth",

                    block: "start"

                });

            }


            /* Update the URL */

            history.replaceState(

                null,

                "",

                `#${sectionId}`

            );

        });

    });


    /* =====================================
       STAR SCROLL PROGRESS
    ====================================== */

    const scrollStar = document.querySelector(

        ".cs-scroll-star"

    );

    const scrollFill = document.querySelector(

        ".cs-scroll-fill"

    );


    function updateScrollProgress() {

        if (!scrollStar || !scrollFill) {

            return;

        }


        const scrollHeight =

            document.documentElement.scrollHeight

            - window.innerHeight;


        const progress = scrollHeight > 0

            ? Math.min(

                100,

                Math.max(

                    0,

                    (window.scrollY / scrollHeight) * 100

                )

            )

            : 0;


        scrollStar.style.top =

            `${progress}%`;

        scrollFill.style.height =

            `${progress}%`;

    }


    /* =====================================
       SCROLL EVENT
    ====================================== */

    let ticking = false;


    function updateOnScroll() {

        if (ticking) {

            return;

        }

        ticking = true;


        window.requestAnimationFrame(() => {

            updateActiveSection();

            updateScrollProgress();

            ticking = false;

        });

    }


    window.addEventListener(

        "scroll",

        updateOnScroll,

        { passive: true }

    );


    window.addEventListener(

        "resize",

        updateOnScroll

    );


    window.addEventListener(

        "load",

        updateOnScroll

    );


    if (document.fonts) {

        document.fonts.ready.then(() => {

            updateOnScroll();

        });

    }


    updateOnScroll();


    /* =====================================
       EXPERIMENTAL CHART ANIMATION
    ====================================== */

    const chart = document.getElementById(

        "cs-chart"

    );


    if (

        chart &&

        "IntersectionObserver" in window &&

        !reducedMotion.matches

    ) {

        const chartObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        chart.classList.add(

                            "cs-chart-visible"

                        );

                        observer.unobserve(chart);

                    }

                });

            },

            {

                threshold: 0.2

            }

        );


        chartObserver.observe(chart);

    }


    /* =====================================
       EXPANDABLE PROTOTYPE CARDS
    ====================================== */

    const prototypeCards = document.querySelectorAll(

        ".cs-prototype-card"

    );


    prototypeCards.forEach((card) => {

        card.addEventListener("toggle", () => {

            const label = card.querySelector(

                ".cs-expand-label"

            );


            if (label) {

                label.textContent = card.open

                    ? "Close design"

                    : "Explore design";

            }


            updateOnScroll();

        });

    });


    /* =====================================
       EXPANDABLE CONSTRAINTS
    ====================================== */

    const constraints = document.querySelectorAll(

        ".cs-constraint"

    );


    constraints.forEach((constraint) => {

        constraint.addEventListener(

            "toggle",

            updateOnScroll

        );

    });


    /* =====================================
       OPTIONAL EXISTING BACK-TO-TOP BUTTON
    ====================================== */

    const backToTop = document.querySelector(

        ".cs-back-top"

    );


    if (backToTop) {

        backToTop.addEventListener("click", (event) => {

            event.preventDefault();


            window.scrollTo({

                top: 0,

                behavior: reducedMotion.matches

                    ? "auto"

                    : "smooth"

            });

        });

    }

});