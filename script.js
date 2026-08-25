document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     MOBILE MENU
  ========================================= */

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("open");
      menuToggle.classList.toggle("active");
    });

    // Close menu when clicking a navigation link
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.classList.remove("active");
      });
    });
  }


  /* =========================================
     SCROLL REVEAL ANIMATION
  ========================================= */

  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {

        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          // Stop observing after animation
          observer.unobserve(entry.target);
        }

      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });


  /* =========================================
     SMOOTH SCROLLING
  ========================================= */

  document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);

      if (target) {

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    });

  });


  /* =========================================
     ACTIVE NAVIGATION
  ========================================= */

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav a");

  const sectionObserver = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (!entry.isIntersecting) {
          return;
        }

        const currentId = entry.target.id;

        navLinks.forEach((link) => {

          const linkTarget = link.getAttribute("href");

          if (linkTarget === `#${currentId}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }

        });

      });

    },
    {
      threshold: 0.35
    }
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });


  /* =========================================
     HEADER SCROLL EFFECT
  ========================================= */

  const header = document.querySelector(".site-header");

  function updateHeader() {

    if (!header) {
      return;
    }

    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();


  /* =========================================
     CURSOR GLOW EFFECT
  ========================================= */

  const cursorGlow = document.querySelector(".cursor-glow");

  if (
    cursorGlow &&
    window.matchMedia("(pointer: fine)").matches
  ) {

    let mouseX = 0;
    let mouseY = 0;

    let currentX = 0;
    let currentY = 0;

    window.addEventListener("pointermove", (event) => {

      mouseX = event.clientX;
      mouseY = event.clientY;

    });

    function animateCursor() {

      currentX += (mouseX - currentX) * 0.1;
      currentY += (mouseY - currentY) * 0.1;

      cursorGlow.style.transform =
        `translate3d(
          ${currentX - 150}px,
          ${currentY - 150}px,
          0
        )`;

      requestAnimationFrame(animateCursor);
    }

    animateCursor();
  }


  /* =========================================
     PROFILE IMAGE PARALLAX
  ========================================= */

  const profileFrame = document.querySelector(".profile-frame");
  const profileImage = document.querySelector(".profile-image");

  if (
    profileFrame &&
    profileImage &&
    window.matchMedia("(pointer: fine)").matches
  ) {

    profileFrame.addEventListener("mousemove", (event) => {

      const rect = profileFrame.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) / rect.width - 0.5;

      const y =
        (event.clientY - rect.top) / rect.height - 0.5;

      profileImage.style.transform =
        `scale(1.07)
         translate(${x * 8}px, ${y * 8}px)`;
    });


    profileFrame.addEventListener("mouseleave", () => {

      profileImage.style.transform =
        "scale(1.03)";

    });

  }


  /* =========================================
     PROJECT HOVER EFFECT
  ========================================= */

  const projects = document.querySelectorAll(".project");

  projects.forEach((project) => {

    const visual =
      project.querySelector(".project-visual");

    if (!visual) {
      return;
    }

    project.addEventListener("mouseenter", () => {

      visual.style.transform =
        "scale(1.015)";

    });


    project.addEventListener("mouseleave", () => {

      visual.style.transform =
        "scale(1)";

    });

  });


  /* =========================================
     CURRENT YEAR
  ========================================= */

  const yearElements =
    document.querySelectorAll(".current-year");

  yearElements.forEach((element) => {

    element.textContent =
      new Date().getFullYear();

  });


  /* =========================================
     BUTTON / LINK RIPPLE EFFECT
  ========================================= */

  const buttons =
    document.querySelectorAll(".button, .header-cta");

  buttons.forEach((button) => {

    button.addEventListener("click", function () {

      this.classList.add("clicked");

      setTimeout(() => {
        this.classList.remove("clicked");
      }, 300);

    });

  });


  /* =========================================
     ESC KEY — CLOSE MOBILE MENU
  ========================================= */

  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

      if (nav) {
        nav.classList.remove("open");
      }

      if (menuToggle) {
        menuToggle.classList.remove("active");
      }

    }

  });


  /* =========================================
     PAGE LOADED
  ========================================= */

  document.body.classList.add("loaded");

});