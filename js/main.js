/* ==========================================================================
   Ganesh Viraaditya — Site Behaviour
   Vanilla JS only — no external dependencies.
   Reusable pieces are exposed on window.CRG so page-specific scripts
   (e.g. project-details.js) can re-bind behaviour after injecting
   dynamic content.
   ========================================================================== */
(function () {
  "use strict";
  window.CRG = window.CRG || {};

  /* ---------- Sticky header shadow ---------- */
  function initHeaderScroll() {
    const header = document.getElementById("siteHeader");
    if (!header) return;
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile menu ---------- */
  function initMobileMenu() {
    const hamburger = document.getElementById("hamburger");
    const mobilePanel = document.getElementById("mobilePanel");
    if (!hamburger || !mobilePanel) return;
    hamburger.addEventListener("click", () => {
      const isOpen = mobilePanel.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });
    mobilePanel.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobilePanel.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Mark active nav link ---------- */
  function markActiveNav() {
    const currentFile = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll(".nav-links a, .mobile-panel a").forEach((a) => {
      const href = (a.getAttribute("href") || "").split("#")[0].toLowerCase();
      if (href === currentFile || (href === "index.html" && currentFile === "")) {
        a.setAttribute("aria-current", "page");
      }
    });
  }

  /* ---------- Populate site config placeholders ---------- */
  function populateSiteConfig() {
    if (typeof siteConfig === "undefined") return;
    document.querySelectorAll("[data-field='whatsapp']").forEach((el) => { el.textContent = siteConfig.whatsappDisplay; });
    document.querySelectorAll("[data-field='email']").forEach((el) => { el.textContent = siteConfig.email; });
    document.querySelectorAll("[data-field='address']").forEach((el) => { el.textContent = siteConfig.address; });

    const waMessages = {
      "site-visit": siteConfig.whatsappMessageSiteVisit,
      "nri": siteConfig.whatsappMessageNRI,
      "brochure": siteConfig.whatsappMessageBrochure
    };
    const waLink = (msg) => `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    document.querySelectorAll(".js-whatsapp-link").forEach((el) => {
      const key = el.getAttribute("data-wa-key");
      const msg = (key && waMessages[key]) || siteConfig.whatsappMessage;
      el.setAttribute("href", waLink(msg));
    });

    document.querySelectorAll(".js-maps-embed").forEach((el) => el.setAttribute("src", siteConfig.mapsEmbedSrc));
    document.querySelectorAll(".js-maps-link").forEach((el) => el.setAttribute("href", siteConfig.mapsDirectionsUrl));

    document.querySelectorAll(".js-social-facebook").forEach((el) => el.setAttribute("href", siteConfig.social.facebook));
    document.querySelectorAll(".js-social-instagram").forEach((el) => el.setAttribute("href", siteConfig.social.instagram));
    document.querySelectorAll(".js-social-linkedin").forEach((el) => el.setAttribute("href", siteConfig.social.linkedin));
    document.querySelectorAll(".js-social-youtube").forEach((el) => el.setAttribute("href", siteConfig.social.youtube));
    document.querySelectorAll(".js-social-x").forEach((el) => el.setAttribute("href", siteConfig.social.x));
    document.querySelectorAll(".js-social-threads").forEach((el) => el.setAttribute("href", siteConfig.social.threads));
  }

  /* ---------- Scroll reveal (re-callable for dynamically injected content) ---------- */
  function bindReveal(scope) {
    const root = scope || document;
    const revealEls = root.querySelectorAll(".reveal:not(.in-view)");
    if (!revealEls.length) return;
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("in-view"));
    }
  }

  /* ---------- Animated counters (re-callable) ---------- */
  function animateCounters(scope) {
    const root = scope || document;
    const counters = root.querySelectorAll("[data-counter]:not([data-counted])");
    if (!counters.length) return;
    const animateCounter = (el) => {
      el.setAttribute("data-counted", "true");
      const target = parseFloat(el.getAttribute("data-counter"));
      const suffix = el.getAttribute("data-suffix") || "";
      const duration = 1400;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target + suffix;
      };
      requestAnimationFrame(step);
    };
    if ("IntersectionObserver" in window) {
      const cio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              cio.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      counters.forEach((el) => cio.observe(el));
    } else {
      counters.forEach(animateCounter);
    }
  }

  /* ---------- FAQ accordion (re-callable) ---------- */
  function bindFaqAccordions(scope) {
    const root = scope || document;
    root.querySelectorAll(".faq-item:not([data-bound])").forEach((item) => {
      item.setAttribute("data-bound", "true");
      const question = item.querySelector(".faq-question");
      const answer = item.querySelector(".faq-answer");
      if (!question || !answer) return;
      question.setAttribute("aria-expanded", "false");
      question.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        item.closest(".faq-list")?.querySelectorAll(".faq-item.open").forEach((openItem) => {
          if (openItem !== item) {
            openItem.classList.remove("open");
            openItem.querySelector(".faq-answer").style.maxHeight = null;
            openItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
          }
        });
        if (isOpen) {
          item.classList.remove("open");
          answer.style.maxHeight = null;
          question.setAttribute("aria-expanded", "false");
        } else {
          item.classList.add("open");
          answer.style.maxHeight = answer.scrollHeight + "px";
          question.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ---------- Lightbox (shared #lightbox element, re-callable with new item sets) ---------- */
  const lightboxState = { items: [] };
  function setupLightboxControls() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox || lightbox.dataset.bound) return;
    lightbox.dataset.bound = "true";
    const lbImg = lightbox.querySelector("img");
    const lbCap = lightbox.querySelector(".lightbox-cap");
    let current = 0;
    const show = (i) => {
      const items = lightboxState.items;
      if (!items.length) return;
      current = (i + items.length) % items.length;
      lbImg.src = items[current].src;
      lbImg.alt = items[current].caption || "";
      lbCap.textContent = items[current].caption || "";
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    };
    const close = () => {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    };
    lightbox.querySelector(".lightbox-close")?.addEventListener("click", close);
    lightbox.querySelector(".lightbox-next")?.addEventListener("click", () => show(current + 1));
    lightbox.querySelector(".lightbox-prev")?.addEventListener("click", () => show(current - 1));
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") show(current + 1);
      if (e.key === "ArrowLeft") show(current - 1);
    });
    window.CRG._lightboxShow = show;
  }

  function attachLightboxImages(containerEl, items) {
    if (!containerEl) return;
    setupLightboxControls();
    lightboxState.items = items;
    containerEl.querySelectorAll("img").forEach((img, i) => {
      img.addEventListener("click", () => window.CRG._lightboxShow(i));
    });
  }

  /* ---------- Gallery page: filters + grid render ---------- */
  function initGalleryPage() {
    const galleryGrid = document.getElementById("galleryGrid");
    if (!galleryGrid || typeof galleryItems === "undefined") return;

    const renderGallery = (filter) => {
      const items = galleryItems.filter((item) => filter === "all" || item.category === filter);
      if (!items.length) {
        galleryGrid.innerHTML = `<p style="color:var(--grey); grid-column:1/-1; text-align:center; padding:32px 0;">No images available.</p>`;
        return;
      }
      galleryGrid.innerHTML = items
        .map(
          (item) => `
        <figure class="g-item">
          <figcaption class="g-cap">${item.caption}</figcaption>
        </figure>`
        )
        .join("");
    };

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderGallery(btn.getAttribute("data-filter"));
      });
    });

    renderGallery("all");
  }

  /* ---------- i18n-aware field/text pickers ---------- */
  window.CRG.lang = window.CRG.lang || "en";
  function pick(obj, field) {
    const teField = obj[field + "_te"];
    return (window.CRG.lang === "te" && teField) ? teField : obj[field];
  }
  const statusLabels = {
    en: { ongoing: "Ongoing", upcoming: "Upcoming", completed: "Completed" },
    te: { ongoing: "కొనసాగుతోంది", upcoming: "త్వరలో", completed: "పూర్తయింది" }
  };
  const uiText = {
    en: { viewProject: "View Project →" },
    te: { viewProject: "ప్రాజెక్ట్ చూడండి →" }
  };

  /* ---------- Project card markup (shared by home + projects listing) ---------- */
  function projectCardHTML(p) {
    const lang = window.CRG.lang === "te" ? "te" : "en";
    const statusLabel = (statusLabels[lang] && statusLabels[lang][p.status]) || p.status;
    const url = `project-${p.slug}.html`;
    return `
      <article class="project-card reveal">
        <a class="thumb" href="${url}" aria-label="View ${p.name}">
          ${p.image ? `<img src="${p.image}" alt="${p.name} — ${pick(p, "location")}" loading="lazy">` : ""}
          <span class="status-badge ${p.status}">${statusLabel}</span>
        </a>
        <div class="body">
          <div class="meta">
            <span>${pick(p, "type")}</span>
          </div>
          <h3><a href="${url}">${p.name} (${pick(p, "location")})</a></h3>
          <p>${pick(p, "tagline")}</p>
          <a class="card-link" href="${url}">${uiText[lang].viewProject}</a>
        </div>
      </article>
    `;
  }

  function renderProjectCards() {
    if (typeof projects === "undefined") return;
    const featuredGrid = document.getElementById("featuredProjectsGrid");
    if (featuredGrid) featuredGrid.innerHTML = projects.slice(0, 3).map(projectCardHTML).join("");
    const allProjectsGrid = document.getElementById("allProjectsGrid");
    if (allProjectsGrid) allProjectsGrid.innerHTML = projects.map(projectCardHTML).join("");
  }

  /* ---------- Testimonials ---------- */
  function renderTestimonials() {
    const testimonialGrid = document.getElementById("testimonialGrid");
    if (!testimonialGrid || typeof testimonials === "undefined") return;
    testimonialGrid.innerHTML = testimonials
      .map((t) => {
        const stars = t.rating
          ? `<div class="stars" aria-label="${t.rating} out of 5 stars">${"★".repeat(t.rating)}${"☆".repeat(5 - t.rating)}</div>`
          : "";
        const person = t.name
          ? `<div class="testimonial-person">
              <div class="avatar-ring">${t.name.charAt(0)}</div>
              <div>
                <div class="name">${t.name}</div>
                <div class="loc">${t.location || ""}${t.project ? " · " + t.project : ""}</div>
              </div>
            </div>`
          : `<div class="testimonial-person"><div class="name">— Customer</div></div>`;
        return `
      <div class="testimonial-card reveal">
        ${stars}
        <p class="quote">&ldquo;${pick(t, "quote")}&rdquo;</p>
        ${person}
      </div>
    `;
      })
      .join("");
  }

  /* ---------- Contact / enquiry forms (placeholder submission handler) ---------- */
  function bindForms(scope) {
    const root = scope || document;
    root.querySelectorAll("form[data-enquiry-form]:not([data-bound])").forEach((form) => {
      form.setAttribute("data-bound", "true");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        /* INTEGRATION POINT:
           Replace this handler with a POST to your CRM/email endpoint
           (e.g. Formspree, HubSpot, a serverless function, etc). */
        const successBox = form.querySelector(".form-success") || form.parentElement.querySelector(".form-success");
        if (successBox) successBox.classList.add("show");
        form.reset();
      });
    });
  }

  /* ---------- Expose reusable pieces ---------- */
  window.CRG.bindReveal = bindReveal;
  window.CRG.animateCounters = animateCounters;
  window.CRG.bindFaqAccordions = bindFaqAccordions;
  window.CRG.attachLightboxImages = attachLightboxImages;
  window.CRG.bindForms = bindForms;
  window.CRG.projectCardHTML = projectCardHTML;
  window.CRG.markActiveNav = markActiveNav;
  window.CRG.renderProjectCards = renderProjectCards;
  window.CRG.renderTestimonials = renderTestimonials;

  /* ---------- Run on this page ---------- */
  initHeaderScroll();
  initMobileMenu();
  markActiveNav();
  populateSiteConfig();
  renderProjectCards();
  renderTestimonials();
  initGalleryPage();
  bindFaqAccordions(document);
  bindForms(document);
  bindReveal(document);
  animateCounters(document);
})();
