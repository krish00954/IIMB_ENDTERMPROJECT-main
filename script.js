import { initCrownLoader } from "./loading-screen.js";
import { initCrownStats } from "./stats-counter.js";

const savedTheme = localStorage.getItem("crown-gym-theme");
if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.dataset.theme = savedTheme;
}

/* ==========================================================================
   CROWN GYM KHARAR - SHARED INTERACTIONS
   ========================================================================== */

function initializePage() {
    initCrownLoader();
    initCrownStats();
    initDayClock();
    initHeroSpotlight();
    initMachineStories();

    // 1. Mobile Navigation Menu Toggle
    const menuToggleBtn = document.getElementById("menu-toggle");
    const navLinksMenu = document.querySelector(".nav-links");

    if (menuToggleBtn && navLinksMenu) {
        menuToggleBtn.addEventListener("click", function () {
            const isOpen = navLinksMenu.classList.toggle("open");
            menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
            menuToggleBtn.setAttribute("aria-label", isOpen ? "Close Navigation Menu" : "Open Navigation Menu");
        });

        navLinksMenu.addEventListener("click", function (event) {
            if (event.target.closest("a")) {
                navLinksMenu.classList.remove("open");
                menuToggleBtn.setAttribute("aria-expanded", "false");
                menuToggleBtn.setAttribute("aria-label", "Open Navigation Menu");
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && navLinksMenu.classList.contains("open")) {
                navLinksMenu.classList.remove("open");
                menuToggleBtn.setAttribute("aria-expanded", "false");
                menuToggleBtn.setAttribute("aria-label", "Open Navigation Menu");
                menuToggleBtn.focus();
            }
        });
    }

    // 2. Dark / Light Mode Toggle
    const themeToggleBtn = document.getElementById("theme-toggle");
    if (themeToggleBtn) {
        themeToggleBtn.setAttribute("aria-pressed", String(document.documentElement.dataset.theme === "light"));
        themeToggleBtn.addEventListener("click", function () {
            const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
            document.documentElement.dataset.theme = nextTheme;
            localStorage.setItem("crown-gym-theme", nextTheme);
            themeToggleBtn.setAttribute("aria-pressed", String(nextTheme === "light"));
        });
    }

    // Reveal page sections as they enter view unless motion is reduced or observers are unavailable.
    const revealTargets = document.querySelectorAll(".content-section .container, .page-banner .container, .quote-banner .container");
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealTargets.forEach(function (target) {
            target.classList.add("reveal");
            revealObserver.observe(target);
        });
    } else {
        revealTargets.forEach(function (target) {
            target.classList.add("is-visible");
        });
    }

    // Replace missing local photography with a clear, styled placeholder instead of a broken image icon.
    document.querySelectorAll(".floating-photo-card img, .equipment-image").forEach(function (image) {
        image.addEventListener("error", function () {
            image.hidden = true;
            const photoCard = image.closest(".floating-photo-card");
            const equipmentCard = image.closest(".zine-card");
            if (photoCard) {
                photoCard.classList.add("photo-missing");
            } else if (equipmentCard) {
                equipmentCard.classList.add("equipment-missing");
            }
        }, { once: true });
    });

    // Testimonial Polaroid Slider (testimonials.html)
    const sliderTrack = document.getElementById("testimonial-slider");
    const prevSlideBtn = document.getElementById("slide-prev");
    const nextSlideBtn = document.getElementById("slide-next");
    const slideCounter = document.getElementById("slide-counter");

    if (sliderTrack && prevSlideBtn && nextSlideBtn) {
        const slides = sliderTrack.querySelectorAll(".carousel-slide");
        let currentIndex = 0;

        function showSlide(index) {
            for (let i = 0; i < slides.length; i++) {
                slides[i].classList.remove("active-slide");
            }
            slides[index].classList.add("active-slide");

            if (slideCounter) {
                slideCounter.textContent = (index + 1) + " / " + slides.length;
            }
        }

        showSlide(currentIndex);

        nextSlideBtn.addEventListener("click", function () {
            currentIndex = (currentIndex + 1) % slides.length;
            showSlide(currentIndex);
        });

        prevSlideBtn.addEventListener("click", function () {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            showSlide(currentIndex);
        });
    }

    // Free Trial Inquiry Form Validation (contact.html)
    const inquiryForm = document.getElementById("trial-inquiry-form");
    const errorBox = document.getElementById("form-error-status");
    const successBox = document.getElementById("form-success-status");

    if (inquiryForm && errorBox && successBox) {
        inquiryForm.addEventListener("submit", function (e) {
            e.preventDefault();

            errorBox.classList.add("hidden-box");
            successBox.classList.add("hidden-box");
            errorBox.textContent = "";
            successBox.textContent = "";

            const fullName = document.getElementById("usrname").value.trim();
            const userEmail = document.getElementById("email").value.trim();
            const phoneNumber = document.getElementById("contact-phone").value.trim();
            const phoneDigits = phoneNumber.replace(/\D/g, "");
            const errors = [];

            if (fullName.length < 2) {
                errors.push("Please enter your full name (at least 2 characters).");
            }

            if (userEmail.indexOf("@") === -1 || userEmail.indexOf(".") === -1) {
                errors.push("Please enter a valid email address.");
            }

            if (phoneDigits.length < 10 || phoneDigits.length > 15) {
                errors.push("Please enter a valid 10-digit phone or WhatsApp number.");
            }

            if (errors.length > 0) {
                errorBox.textContent = errors.join(" ");
                errorBox.classList.remove("hidden-box");
                return;
            }

            successBox.textContent = "Your details are valid, " + fullName + ". This demo form is not connected to a club inbox, so no request was sent. Please call Crown Gym at 9872519155 to follow up.";
            successBox.classList.remove("hidden-box");
            inquiryForm.reset();
        });
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializePage, { once: true });
} else {
    initializePage();
}

function initDayClock() {
    const clock = document.getElementById("day-clock");
    const timeLabel = document.getElementById("local-clock-time");
    const ticks = document.getElementById("clock-ticks");
    const numbers = document.getElementById("clock-numbers");
    const hourHand = document.getElementById("clock-hour-hand");
    const minuteHand = document.getElementById("clock-minute-hand");
    const secondHand = document.getElementById("clock-second-hand");
    const periodMessage = document.getElementById("period-message");
    const panel = clock ? clock.closest(".day-clock-panel") : null;

    if (!clock || !panel || !timeLabel || !ticks || !numbers || !hourHand || !minuteHand || !secondHand || !periodMessage) return;

    const svgNamespace = "http://www.w3.org/2000/svg";
    const periods = {
        early: {
            start: 4,
            end: 10,
            message: "Start before the day's demands arrive. Make one deliberate choice for yourself."
        },
        day: {
            start: 10,
            end: 18,
            message: "Make a little room in the middle of the day, then return with a fresh perspective."
        },
        night: {
            start: 18,
            end: 28,
            message: "Close the day on your terms. Choose a session that fits the rhythm of your life."
        }
    };

    function pointAt(hour, radius) {
        const angle = (hour / 24) * Math.PI * 2 - Math.PI / 2;
        return {
            x: 180 + Math.cos(angle) * radius,
            y: 180 + Math.sin(angle) * radius
        };
    }

    function makeArc(start, end, radius) {
        const startPoint = pointAt(start, radius);
        const endPoint = pointAt(end, radius);
        const largeArc = end - start > 12 ? 1 : 0;
        return "M " + startPoint.x.toFixed(2) + " " + startPoint.y.toFixed(2)
            + " A " + radius + " " + radius + " 0 " + largeArc + " 1 "
            + endPoint.x.toFixed(2) + " " + endPoint.y.toFixed(2);
    }

    const tickFragment = document.createDocumentFragment();
    const numberFragment = document.createDocumentFragment();

    for (let hour = 0; hour < 24; hour++) {
        const isMajor = hour % 6 === 0;
        const start = pointAt(hour, 135);
        const end = pointAt(hour, isMajor ? 146 : 141);
        const tick = document.createElementNS(svgNamespace, "line");
        tick.setAttribute("x1", start.x.toFixed(2));
        tick.setAttribute("y1", start.y.toFixed(2));
        tick.setAttribute("x2", end.x.toFixed(2));
        tick.setAttribute("y2", end.y.toFixed(2));
        tick.setAttribute("class", isMajor ? "clock-tick is-major" : "clock-tick");
        tickFragment.appendChild(tick);

        const labelPoint = pointAt(hour, 121);
        const label = document.createElementNS(svgNamespace, "text");
        label.setAttribute("x", labelPoint.x.toFixed(2));
        label.setAttribute("y", labelPoint.y.toFixed(2));
        label.setAttribute("class", "clock-number");
        label.textContent = String(hour).padStart(2, "0");
        numberFragment.appendChild(label);
    }

    ticks.appendChild(tickFragment);
    numbers.appendChild(numberFragment);

    clock.querySelectorAll("[data-clock-segment]").forEach(function (arc) {
        const period = periods[arc.dataset.clockSegment];
        if (period) arc.setAttribute("d", makeArc(period.start, period.end, 157));
    });

    function updateClock() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();
        const hourAngle = (hours + minutes / 60 + seconds / 3600) * 15;
        const minuteAngle = (minutes + seconds / 60) * 6;
        const secondAngle = seconds * 6;
        const localTime = String(hours).padStart(2, "0") + ":"
            + String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
        const localDateTime = [
            now.getFullYear(),
            String(now.getMonth() + 1).padStart(2, "0"),
            String(now.getDate()).padStart(2, "0")
        ].join("-") + "T" + localTime;

        if (timeLabel.textContent === localTime && timeLabel.dateTime === localDateTime) return;

        hourHand.setAttribute("transform", "rotate(" + hourAngle + " 180 180)");
        minuteHand.setAttribute("transform", "rotate(" + minuteAngle + " 180 180)");
        secondHand.setAttribute("transform", "rotate(" + secondAngle + " 180 180)");
        timeLabel.textContent = localTime;
        timeLabel.dateTime = localDateTime;
    }

    let timerId = null;

    function scheduleClockUpdate() {
        window.clearTimeout(timerId);
        timerId = null;
        if (document.visibilityState === "hidden") return;

        timerId = window.setTimeout(function () {
            timerId = null;
            updateClock();
            scheduleClockUpdate();
        }, 1000 - new Date().getMilliseconds());
    }

    function refreshClock() {
        updateClock();
        scheduleClockUpdate();
    }

    refreshClock();
    document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible") {
            refreshClock();
        } else {
            window.clearTimeout(timerId);
            timerId = null;
        }
    });
    window.addEventListener("pageshow", refreshClock);

    const periodButtons = panel.querySelectorAll("[data-period]");
    periodButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const periodName = button.dataset.period;
            if (!periods[periodName]) return;

            periodButtons.forEach(function (item) {
                item.setAttribute("aria-pressed", String(item === button));
            });
            clock.querySelectorAll("[data-clock-segment]").forEach(function (arc) {
                arc.classList.toggle("is-active", arc.dataset.clockSegment === periodName);
            });
            periodMessage.textContent = periods[periodName].message;
        });
    });
}

function initHeroSpotlight() {
    const hero = document.querySelector(".hero-section");
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches
        || window.matchMedia("(hover: none)").matches) return;

    let updateFrame = 0;
    let pointerPosition;

    hero.addEventListener("pointermove", function (event) {
        if (event.pointerType !== "mouse") return;
        pointerPosition = { x: event.clientX, y: event.clientY };
        if (updateFrame) return;

        updateFrame = window.requestAnimationFrame(function () {
            const bounds = hero.getBoundingClientRect();
            const x = ((pointerPosition.x - bounds.left) / bounds.width) * 100;
            const y = ((pointerPosition.y - bounds.top) / bounds.height) * 100;
            hero.style.setProperty("--spotlight-x", x.toFixed(2) + "%");
            hero.style.setProperty("--spotlight-y", y.toFixed(2) + "%");
            updateFrame = 0;
        });
    }, { passive: true });

    hero.addEventListener("pointerleave", function () {
        hero.style.removeProperty("--spotlight-x");
        hero.style.removeProperty("--spotlight-y");
    });
}

function initMachineStories() {
    const panels = Array.from(document.querySelectorAll("[data-machine-panel]"));
    if (panels.length === 0) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
        panels.forEach(function (panel) {
            panel.classList.add("is-visible");
        });
        return;
    }

    panels.forEach(function (panel) {
        panel.classList.add("has-reveal");
    });

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12 });
        panels.forEach(function (panel) {
            revealObserver.observe(panel);
        });
    } else {
        panels.forEach(function (panel) {
            panel.classList.add("is-visible");
        });
    }

    if (window.matchMedia("(max-width: 860px)").matches
        || window.matchMedia("(hover: none)").matches) return;

    let updateFrame = 0;

    function updateParallax() {
        updateFrame = 0;
        panels.forEach(function (panel) {
            const bounds = panel.getBoundingClientRect();
            if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
            const progress = (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height);
            const offset = (progress - 0.5) * 40;
            const image = panel.querySelector(".machine-backdrop");
            if (image) image.style.setProperty("--parallax-offset", offset.toFixed(1) + "px");
        });
    }

    function scheduleParallax() {
        if (updateFrame) return;
        updateFrame = window.requestAnimationFrame(updateParallax);
    }

    window.addEventListener("scroll", scheduleParallax, { passive: true });
    window.addEventListener("resize", scheduleParallax);
    updateParallax();
}
