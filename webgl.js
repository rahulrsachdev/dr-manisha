// 2026 Awwwards Standard GSAP Logic
// Replaces generic WebGL with high-end DOM manipulation

const hasGSAP = () => typeof window.gsap !== "undefined";
const hasScrollTrigger = () =>
  hasGSAP() && typeof window.ScrollTrigger !== "undefined";

const initFooterCredit = () => {
  document.querySelectorAll(".site-footer").forEach((footer) => {
    const legalCol = Array.from(footer.querySelectorAll(".footer-col")).find(
      (col) => col.textContent.includes("Legal"),
    );

    if (legalCol) {
      legalCol.remove();
    }

    if (!footer.querySelector(".footer-meta")) {
      const meta = document.createElement("div");
      meta.className = "footer-meta";
      meta.innerHTML =
        '<a href="privacy-policy.html">Privacy Policy</a><span>&copy; 2026 Dr. Manisha\'s Multispeciality Dental Clinic</span>';
      footer.appendChild(meta);
    }

    if (footer.querySelector(".footer-credit")) return;

    const credit = document.createElement("div");
    credit.className = "footer-credit";
    credit.innerHTML =
      'Built with <span class="footer-credit-heart" aria-hidden="true">&#9829;</span> by <a href="mailto:rahulrsachdev@gmail.com">Rahul Sachdev</a>';
    footer.appendChild(credit);
  });
};

// 1. Dark Mode Toggle & Mobile Menu
const initDarkMode = () => {
  const toggleBtns = document.querySelectorAll(".dark-mode-toggle");

  // Check local storage for preference
  if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
  }

  toggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("darkMode", "enabled");
      } else {
        localStorage.setItem("darkMode", null);
      }
    });
  });
};

// 2. Loader Sequence
const initLoader = () => {
  const loader = document.querySelector(".loader");

  if (!loader) {
    initHeroAnimations();
    return;
  }

  const finishLoader = () => {
    if (hasGSAP()) {
      window.gsap.to(loader, {
        yPercent: -100,
        duration: 0.25,
        ease: "power4.inOut",
        onComplete: () => {
          loader.style.display = "none";
          initHeroAnimations();
        },
      });
      return;
    }

    // Fallback for production/CDN failures: never trap the page behind the loader.
    loader.style.transform = "translateY(-100%)";
    loader.style.transition = "transform 0.2s ease";
    setTimeout(() => {
      loader.style.display = "none";
      initHeroAnimations();
    }, 200);
  };

  setTimeout(finishLoader, 0);
};

// 3. Hero Animations
const initHeroAnimations = () => {
  const titles = document.querySelectorAll(".hero-title, .page-title");
  const nav = document.querySelector(".site-nav");

  if (!hasGSAP()) {
    if (nav) {
      nav.style.transform = "translateY(0)";
      nav.style.opacity = "1";
    }
    titles.forEach((title) => {
      title.style.transform = "translateY(0)";
      title.style.opacity = "1";
    });
    document.querySelectorAll(".hero-bottom, .page-hero p").forEach((item) => {
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
    });
    return;
  }

  if (nav) {
    window.gsap.to(nav, {
      y: 0,
      opacity: 1,
      duration: 0.45,
      ease: "power2.out",
    });
  }

  window.gsap.to(titles, {
    y: 0,
    opacity: 1,
    duration: 0.65,
    stagger: 0.08,
    ease: "power4.out",
  });

  window.gsap.from(".hero-bottom, .page-hero p", {
    opacity: 0,
    y: 20,
    duration: 0.45,
    delay: 0.1,
    ease: "power2.out",
  });
};

// 4. Mobile Menu Toggle
const initMobileMenu = () => {
  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".desktop-nav");
  const dropdownLinks = document.querySelectorAll(".dropdown-link");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      menuBtn.classList.toggle("active");
      nav.classList.toggle("active");
      document.body.style.overflow = nav.classList.contains("active") ? "hidden" : "auto";
    });

    // Close menu when clicking links
    const navLinks = nav.querySelectorAll(".desktop-link:not(.dropdown-link)");
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        menuBtn.classList.remove("active");
        nav.classList.remove("active");
        document.body.style.overflow = "auto";
      });
    });
  }

  // Mobile Dropdown Toggle
  dropdownLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      if (window.innerWidth > 600 && window.innerWidth <= 1024) {
        e.preventDefault();
        const dropdown = link.parentElement;
        dropdown.classList.toggle("active");
      }
    });
  });
};

// 5. Scroll Animations
const initScrollAnimations = () => {
  initMobileMenu();

  if (!hasGSAP() || !hasScrollTrigger()) {
    document
      .querySelectorAll(".animate-up, .fade-up")
      .forEach((item) => item.classList.add("is-visible"));
    return;
  }

  window.gsap.registerPlugin(window.ScrollTrigger);

  // Animate-up items
  const animateItems = document.querySelectorAll(".animate-up, .fade-up");
  animateItems.forEach((item) => {
    window.ScrollTrigger.create({
      trigger: item,
      start: "top 85%",
      onEnter: () => item.classList.add("is-visible"),
      once: true
    });
  });

  // Image Parallax
  const imgWrapper = document.querySelector(".editorial-img-wrapper img");
  if (imgWrapper) {
    window.gsap.to(imgWrapper, {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: ".editorial-img-wrapper",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  }

  // Section Reveals
  const sections = document.querySelectorAll(".section-padding");
  sections.forEach((sec) => {
    const title = sec.querySelector(".section-title");
    const p = sec.querySelector("p");

    if (title) {
      window.gsap.from(title, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sec,
          start: "top 80%",
        },
      });
    }
    if (p) {
      window.gsap.from(p, {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sec,
          start: "top 80%",
        },
      });
    }
  });

  // Magnetic Button Effect
  const magneticBtn = document.querySelector(".magnetic-btn");
  if (magneticBtn) {
    magneticBtn.addEventListener("mousemove", (e) => {
      const rect = magneticBtn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      window.gsap.to(magneticBtn, {
        x: x * 0.4,
        y: y * 0.4,
        duration: 0.3,
        ease: "power2.out",
      });
    });

    magneticBtn.addEventListener("mouseleave", () => {
      window.gsap.to(magneticBtn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)",
      });
    });
  }
};

// Boot up
document.addEventListener("DOMContentLoaded", () => {
  initFooterCredit();

  if (typeof window.lucide !== "undefined") {
    window.lucide.createIcons();
  }
  initDarkMode();

  try {
    initScrollAnimations();
  } catch (error) {
    console.error("Scroll animation init failed:", error);
  }

  try {
    initLoader();
  } catch (error) {
    console.error("Loader init failed:", error);
    const loader = document.querySelector(".loader");
    if (loader) {
      loader.style.display = "none";
    }
    initHeroAnimations();
  }
});
