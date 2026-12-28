/* =========================================
   PORTFOLIO LOADING SCREEN
========================================= */

(function () {

    let loader = null;
    let showTimer = null;
    let safetyTimer = null;

    const loadingDelay = 180;


/* CREATE LOADING SCREEN */

    function showLoader() {

        if (loader) return;

        if (!document.body) {

            showTimer = setTimeout(showLoader, 50);
            return;

        }

        loader = document.createElement("div");

        loader.className = "portfolio-loader";

        loader.setAttribute("role", "status");
        loader.setAttribute("aria-live", "polite");

        loader.innerHTML = `

            <div class="loader-content">

                <svg class="loader-symbol"
                     viewBox="0 0 160 160"
                     aria-hidden="true">

                    <g class="loader-orbit">

                        <ellipse
                            cx="80"
                            cy="80"
                            rx="65"
                            ry="26"
                            transform="rotate(-25 80 80)"
                        />

                        <circle
                            cx="139"
                            cy="53"
                            r="3.5"
                        />

                    </g>

                    <path
                        class="loader-star"
                        d="M80 48
                           Q80 80 112 80
                           Q80 80 80 112
                           Q80 80 48 80
                           Q80 80 80 48Z"
                    />

                </svg>

                <p class="loader-name">
                    Shifali Dinesh
                </p>

                <p class="loader-message">
                    Loading
                </p>

            </div>

        `;

        document.body.appendChild(loader);

    }


/* REMOVE LOADING SCREEN */

    function hideLoader() {

        clearTimeout(showTimer);
        clearTimeout(safetyTimer);

        if (loader) {

            loader.remove();
            loader = null;

        }

    }


/* SCHEDULE LOADING SCREEN */

    function scheduleLoader() {

        clearTimeout(showTimer);
        clearTimeout(safetyTimer);

        showTimer = setTimeout(
            showLoader,
            loadingDelay
        );

        // Prevent the loading screen from getting stuck.

        safetyTimer = setTimeout(
            hideLoader,
            4500
        );

    }


/* INITIAL PAGE LOADING */

    if (document.readyState === "loading") {

        scheduleLoader();

        document.addEventListener(
            "DOMContentLoaded",
            hideLoader,
            { once: true }
        );

    }


/* INTERNAL PAGE NAVIGATION */

    document.addEventListener("click", function (event) {

        const link = event.target.closest("a[href]");

        if (!link) return;

        if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
        ) return;

        if (
            link.target &&
            link.target !== "_self"
        ) return;

        if (link.hasAttribute("download")) return;

        const destination = new URL(
            link.href,
            window.location.href
        );

        const current = new URL(
            window.location.href
        );

        // Ignore external websites.

        if (destination.origin !== current.origin) return;

        // Ignore section links within the current page.

        if (
            destination.pathname === current.pathname &&
            destination.search === current.search
        ) return;

        // Only show the loader for internal HTML pages.

        if (
            !destination.pathname.endsWith(".html") &&
            !destination.pathname.endsWith("/")
        ) return;

        scheduleLoader();

    });


/* BROWSER BACK AND FORWARD */

    window.addEventListener(
        "pageshow",
        hideLoader
    );

    window.addEventListener(
        "pagehide",
        hideLoader
    );

})();