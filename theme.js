// Applique le thème enregistré avant l'affichage (évite le flash au changement de page).
// Le thème sombre est le thème par défaut ; le clair s'active avec le bouton.
(function () {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch (e) { /* stockage indisponible */ }
    if (saved === "light") document.documentElement.setAttribute("data-theme", "light");
    document.documentElement.classList.add("js");
})();

document.addEventListener("DOMContentLoaded", function () {
    const root = document.documentElement;

    /* ---------- Thème clair / sombre ---------- */
    const toggleBtn = document.getElementById("themeToggle");
    if (toggleBtn) {
        const refresh = function () {
            const light = root.getAttribute("data-theme") === "light";
            toggleBtn.textContent = light ? "Mode sombre" : "Mode clair";
            toggleBtn.setAttribute("aria-label", light ? "Activer le mode sombre" : "Activer le mode clair");
        };
        refresh();
        toggleBtn.addEventListener("click", function () {
            const light = root.getAttribute("data-theme") === "light";
            if (light) root.removeAttribute("data-theme");
            else root.setAttribute("data-theme", "light");
            try { localStorage.setItem("theme", light ? "dark" : "light"); } catch (e) { /* ignoré */ }
            refresh();
        });
    }

    /* ---------- Menu mobile ---------- */
    const navToggle = document.getElementById("navToggle");
    const mainNav = document.getElementById("mainNav");
    if (navToggle && mainNav) {
        const setMenu = function (open) {
            mainNav.classList.toggle("open", open);
            navToggle.setAttribute("aria-expanded", open ? "true" : "false");
            navToggle.textContent = open ? "Fermer" : "Menu";
        };
        navToggle.addEventListener("click", function () { setMenu(!mainNav.classList.contains("open")); });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && mainNav.classList.contains("open")) { setMenu(false); navToggle.focus(); }
        });
        window.matchMedia("(min-width: 769px)").addEventListener("change", function (e) { if (e.matches) setMenu(false); });
    }

    /* ---------- Apparition douce au scroll ---------- */
    const items = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
            });
        }, { threshold: 0.12 });
        items.forEach(function (el, i) {
            el.style.transitionDelay = (i % 3) * 70 + "ms";
            io.observe(el);
        });
    } else {
        items.forEach(function (el) { el.classList.add("in"); });
    }

    /* ---------- Filtre des projets (B1 / B2 / B3) ---------- */
    const filters = document.querySelectorAll(".filter");
    const projects = document.querySelectorAll(".project");
    filters.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const bloc = btn.dataset.filter;
            filters.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
            projects.forEach(function (p) {
                const show = bloc === "all" || p.dataset.bloc === bloc;
                p.hidden = !show;
                if (show) p.classList.add("in");
            });
        });
    });

    /* ---------- Copier l'adresse e-mail ---------- */
    const copyBtn = document.getElementById("copyEmail");
    if (copyBtn) {
        const hint = document.getElementById("copyHint");
        const text = copyBtn.dataset.copy;
        const done = function (ok) {
            copyBtn.classList.toggle("copied", ok);
            copyBtn.textContent = ok ? "Copié" : "Copier l'adresse";
            if (hint) hint.textContent = ok ? "Adresse copiée dans le presse-papiers." : "Copie impossible : sélectionnez l'adresse à la main.";
            setTimeout(function () {
                copyBtn.classList.remove("copied");
                copyBtn.textContent = "Copier l'adresse";
                if (hint) hint.textContent = "";
            }, 2200);
        };
        copyBtn.addEventListener("click", function () {
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
            } else {
                const ta = document.createElement("textarea");
                ta.value = text; ta.setAttribute("readonly", "");
                ta.style.position = "fixed"; ta.style.opacity = "0";
                document.body.appendChild(ta); ta.select();
                let ok = false;
                try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
                document.body.removeChild(ta);
                done(ok);
            }
        });
    }
    /* ---------- Barre de progression de lecture ---------- */
    const bar = document.createElement("div");
    bar.className = "progress";
    bar.setAttribute("aria-hidden", "true");
    const nav = document.querySelector(".navbar");
    if (nav) {
        nav.appendChild(bar);
        const update = function () {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            bar.style.transform = "scaleX(" + (max > 400 ? Math.min(window.scrollY / max, 1) : 0) + ")";
        };
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        update();
    }
});
