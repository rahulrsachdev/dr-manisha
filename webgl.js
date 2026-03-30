// 2026 Awwwards Standard GSAP Logic
// Replaces generic WebGL with high-end DOM manipulation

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

  // Simulate loading time for the animation to play
  setTimeout(() => {
    gsap.to(loader, {
      yPercent: -100,
      duration: 1.2,
      ease: "power4.inOut",
      onComplete: initHeroAnimations,
    });
  }, 2500);
};

// 3. Hero Animations
const initHeroAnimations = () => {
  const titles = document.querySelectorAll(".hero-title, .page-title");
  const nav = document.querySelector(".site-nav");

  if (nav) {
    gsap.to(nav, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "power2.out",
    });
  }

  gsap.to(titles, {
    y: 0,
    opacity: 1,
    duration: 1.5,
    stagger: 0.2,
    ease: "power4.out",
  });

  gsap.from(".hero-bottom, .page-hero p", {
    opacity: 0,
    y: 20,
    duration: 1,
    delay: 0.8,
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
      if (window.innerWidth <= 1024) {
        e.preventDefault();
        const dropdown = link.parentElement;
        dropdown.classList.toggle("active");
      }
    });
  });
};

// 5. Scroll Animations
const initScrollAnimations = () => {
  gsap.registerPlugin(ScrollTrigger);
  initMobileMenu();

  // Animate-up items
  const animateItems = document.querySelectorAll(".animate-up, .fade-up");
  animateItems.forEach((item) => {
    ScrollTrigger.create({
      trigger: item,
      start: "top 85%",
      onEnter: () => item.classList.add("is-visible"),
      once: true
    });
  });

  // Image Parallax
  const imgWrapper = document.querySelector(".editorial-img-wrapper img");
  if (imgWrapper) {
    gsap.to(imgWrapper, {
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
      gsap.from(title, {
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
      gsap.from(p, {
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

      gsap.to(magneticBtn, {
        x: x * 0.4,
        y: y * 0.4,
        duration: 0.3,
        ease: "power2.out",
      });
    });

    magneticBtn.addEventListener("mouseleave", () => {
      gsap.to(magneticBtn, {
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
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  initDarkMode();
  initScrollAnimations();

  // Start loader sequence (which triggers hero animations)
  initLoader();
});
