/* ==========================================================================
   CROWN GYM - HOME PAGE INTRO LOADING SCREEN
   The tiny inline script in <head> in index.html decides whether the intro
   should play (once per browser-tab session) and adds `crown-loader-active`
   to <html> before first paint. This module then:
   - waits for essential content (fonts + hero image), a short minimum so the
     character gets to perform, and a hard maximum so nobody is ever trapped
   - fades the overlay out, restores scrolling, and removes the overlay
   ========================================================================== */

const MIN_VISIBLE_MS = 1800;         // short, deliberate introduction
const MIN_VISIBLE_REDUCED_MS = 450;  // reduced motion: no unnecessary waiting
const MAX_VISIBLE_MS = 4500;         // never trap the visitor
const FADE_OUT_MS = 500;             // matches the CSS opacity transition

function waitForFonts() {
    if (!document.fonts || !document.fonts.ready) return Promise.resolve();
    return document.fonts.ready.catch(function () {});
}

function waitForHeroImage() {
    const preload = document.querySelector('link[rel="preload"][as="image"]');
    if (!preload || !preload.href) return Promise.resolve();

    return new Promise(function (resolve) {
        const image = new Image();
        image.onload = resolve;
        image.onerror = resolve; // a missing image must never block the site
        image.src = preload.href;
        if (image.complete) resolve();
    });
}

export function initCrownLoader() {
    const root = document.documentElement;
    const overlay = document.getElementById("crown-loader");
    if (!overlay) return;

    // Intro not needed for this tab session: remove the dormant overlay.
    if (!root.classList.contains("crown-loader-active")) {
        overlay.remove();
        return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startedAt = performance.now();
    let hasFinished = false;

    function removeOverlay() {
        root.classList.remove("crown-loader-active", "crown-loader-leaving");
        overlay.remove();
        document.dispatchEvent(new CustomEvent("crown-loader:done"));
    }

    function finish() {
        if (hasFinished) return;
        hasFinished = true;

        overlay.setAttribute("aria-hidden", "true");
        root.classList.add("crown-loader-leaving"); // starts the opacity fade, disables clicks

        let isRemoved = false;
        const cleanUp = function () {
            if (isRemoved) return;
            isRemoved = true;
            removeOverlay();
        };

        overlay.addEventListener("transitionend", function (event) {
            if (event.target === overlay && event.propertyName === "opacity") cleanUp();
        });
        window.setTimeout(cleanUp, FADE_OUT_MS + 150); // in case transitionend never fires
    }

    // Hard stop: the overlay can never outlive this.
    window.setTimeout(finish, MAX_VISIBLE_MS);

    const minimumTime = prefersReducedMotion ? MIN_VISIBLE_REDUCED_MS : MIN_VISIBLE_MS;

    Promise.all([waitForFonts(), waitForHeroImage()]).then(function () {
        const remaining = Math.max(0, minimumTime - (performance.now() - startedAt));
        window.setTimeout(finish, remaining);
    });
}
