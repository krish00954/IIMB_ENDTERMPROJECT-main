/* ==========================================================================
   CROWN GYM - HOME PAGE ANIMATED STATISTICS
   Vanilla JS count-up. Scoped to the .crown-stats section only.
   - IntersectionObserver starts the count once ~30% of the section is visible
   - requestAnimationFrame + ease-out, time-based (not frame-based)
   - Runs once per page visit; never resets when the visitor scrolls away
   - Reduced motion / no IntersectionObserver / no JS: final values stay visible
   ========================================================================== */

const COUNT_DURATION_MS = 1800;   // 1.5 - 2 second target
const COUNT_STAGGER_MS = 110;     // very subtle stagger between the three numbers
const VISIBILITY_THRESHOLD = 0.3; // 25 - 40% of the section visible

function easeOutCubic(progress) {
    return 1 - Math.pow(1 - progress, 3);
}

/* If the intro loading screen is showing, wait for it so the count is seen. */
function whenIntroFinished(callback) {
    const root = document.documentElement;
    if (!root.classList.contains("crown-loader-active")) {
        callback();
        return;
    }

    let hasRun = false;
    const run = function () {
        if (hasRun) return;
        hasRun = true;
        callback();
    };

    document.addEventListener("crown-loader:done", run, { once: true });
    window.setTimeout(run, 6200); // safety net, slightly after the loader's own failsafe
}

export function initCrownStats() {
    const section = document.querySelector("[data-crown-stats]");
    if (!section) return;

    const counters = Array.from(section.querySelectorAll("[data-crown-count-to]"));
    if (counters.length === 0) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window) || !window.requestAnimationFrame) {
        // Final values are already in the HTML; make sure they are exact and stop.
        counters.forEach(function (counter) {
            counter.textContent = String(parseInt(counter.dataset.crownCountTo, 10));
        });
        return;
    }

    const targets = counters.map(function (counter) {
        return parseInt(counter.dataset.crownCountTo, 10);
    });

    // Arm the section: numbers start at zero and the entrance animation is primed.
    section.classList.add("crown-stats--armed");
    counters.forEach(function (counter) {
        counter.textContent = "0";
    });

    let hasStarted = false;

    function startCounting() {
        if (hasStarted) return;
        hasStarted = true;
        section.classList.add("is-in");

        const startTime = performance.now();
        const totalTime = COUNT_DURATION_MS + COUNT_STAGGER_MS * (counters.length - 1);

        function frame(now) {
            const elapsed = now - startTime;

            counters.forEach(function (counter, index) {
                const localElapsed = elapsed - COUNT_STAGGER_MS * index;
                const progress = Math.min(Math.max(localElapsed / COUNT_DURATION_MS, 0), 1);
                counter.textContent = String(Math.round(targets[index] * easeOutCubic(progress)));
            });

            if (elapsed < totalTime) {
                window.requestAnimationFrame(frame);
            } else {
                // Guarantee the exact final values.
                counters.forEach(function (counter, index) {
                    counter.textContent = String(targets[index]);
                });
            }
        }

        window.requestAnimationFrame(frame);
    }

    whenIntroFinished(function () {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                observer.disconnect(); // one run per page visit
                startCounting();
            });
        }, { threshold: VISIBILITY_THRESHOLD });

        observer.observe(section);
    });
}
