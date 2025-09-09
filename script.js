// ========================================
// JavaScript for Lawyer Website
// ========================================

(function () {
  "use strict";

  // ========================================
  // DOM Elements
  // ========================================
  const header = document.getElementById("mainHeader");
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const faqItems = document.querySelectorAll(".faq-item");
  const contactForm = document.getElementById("contactForm");

  // ========================================
  // State Management
  // ========================================
  let isScrolled = false;
  let isMobileMenuOpen = false;

  // ========================================
  // Header Scroll Effect
  // ========================================
  function handleScroll() {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 50) {
      if (!isScrolled) {
        header.classList.add("scrolled");
        isScrolled = true;
      }
    } else {
      if (isScrolled) {
        header.classList.remove("scrolled");
        isScrolled = false;
      }
    }
  }

  // Throttle function for performance
  function throttle(func, delay) {
    let lastCall = 0;
    return function (...args) {
      const now = new Date().getTime();
      if (now - lastCall < delay) {
        return;
      }
      lastCall = now;
      return func(...args);
    };
  }

  // ========================================
  // Mobile Menu Toggle
  // ========================================
  function toggleMobileMenu() {
    isMobileMenuOpen = !isMobileMenuOpen;

    if (isMobileMenuOpen) {
      navMenu.classList.add("active");
      mobileMenuToggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    } else {
      navMenu.classList.remove("active");
      mobileMenuToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
  }

  function closeMobileMenu() {
    if (isMobileMenuOpen) {
      isMobileMenuOpen = false;
      navMenu.classList.remove("active");
      mobileMenuToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
  }

  // ========================================
  // Smooth Scroll for Navigation
  // ========================================
  function smoothScrollTo(targetId) {
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const headerHeight = header.offsetHeight;
      const targetPosition = targetElement.offsetTop - headerHeight - 20;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  }

  // ========================================
  // Active Link Highlighting
  // ========================================
  function updateActiveLink() {
    const sections = document.querySelectorAll("section[id]");
    const scrollY = window.scrollY;
    const headerHeight = header.offsetHeight;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - headerHeight - 50;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  // ========================================
  // FAQ Accordion
  // ========================================
  function initFAQ() {
    faqItems.forEach((item) => {
      const question = item.querySelector(".faq-question");

      question.addEventListener("click", function () {
        // Close other items
        faqItems.forEach((otherItem) => {
          if (otherItem !== item && otherItem.classList.contains("active")) {
            otherItem.classList.remove("active");
          }
        });

        // Toggle current item
        item.classList.toggle("active");
      });
    });
  }

  // ========================================
  // Phone Number Formatting
  // ========================================
  function formatPhoneInput() {
    const phoneInput = document.getElementById("phone");
    if (phoneInput) {
      phoneInput.addEventListener("input", function (e) {
        let value = e.target.value.replace(/\D/g, "");
        let formattedValue = "";

        if (value.length > 0) {
          if (value.length <= 4) {
            formattedValue = value;
          } else if (value.length <= 7) {
            formattedValue = value.slice(0, 4) + " " + value.slice(4);
          } else if (value.length <= 10) {
            formattedValue =
              value.slice(0, 4) +
              " " +
              value.slice(4, 7) +
              " " +
              value.slice(7);
          } else {
            formattedValue =
              value.slice(0, 4) +
              " " +
              value.slice(4, 7) +
              " " +
              value.slice(7, 10);
          }
        }

        e.target.value = formattedValue;
      });
    }
  }

  // ========================================
  // Intersection Observer for Animations
  // ========================================
  function initAnimations() {
    const animatedElements = document.querySelectorAll(
      ".practice-card, .result-card, .testimonial-card"
    );

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.style.opacity = "0";
              entry.target.style.transform = "translateY(20px)";

              setTimeout(() => {
                entry.target.style.transition = "all 0.6s ease";
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
              }, 100);

              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: "50px",
        }
      );

      animatedElements.forEach((element) => {
        observer.observe(element);
      });
    }
  }

  // ========================================
  // Accessibility Improvements
  // ========================================
  function handleEscapeKey(event) {
    if (event.key === "Escape" && isMobileMenuOpen) {
      closeMobileMenu();
      mobileMenuToggle.focus();
    }
  }

  // ========================================
  // Lazy Loading for Images
  // ========================================
  function initLazyLoading() {
    if ("IntersectionObserver" in window) {
      const lazyImages = document.querySelectorAll('img[loading="lazy"]');

      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute("data-src");
            }
            imageObserver.unobserve(img);
          }
        });
      });

      lazyImages.forEach((img) => imageObserver.observe(img));
    }
  }

  // ========================================
  // Event Listeners
  // ========================================
  function attachEventListeners() {
    // Scroll events
    window.addEventListener("scroll", throttle(handleScroll, 100));
    window.addEventListener("scroll", throttle(updateActiveLink, 200));

    // Mobile menu toggle
    if (mobileMenuToggle) {
      mobileMenuToggle.addEventListener("click", toggleMobileMenu);
    }

    // Navigation links
    navLinks.forEach((link) => {
      link.addEventListener("click", function (e) {
        const href = this.getAttribute("href");

        if (href.startsWith("#")) {
          e.preventDefault();
          smoothScrollTo(href);
          closeMobileMenu();
        }
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", function (e) {
      if (
        isMobileMenuOpen &&
        !navMenu.contains(e.target) &&
        !mobileMenuToggle.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });

    // Keyboard navigation
    document.addEventListener("keydown", handleEscapeKey);

    // Window resize
    let resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (window.innerWidth > 768 && isMobileMenuOpen) {
          closeMobileMenu();
        }
      }, 250);
    });

    // Prevent form submission on Enter in input fields (except textarea)
    const formInputs = document.querySelectorAll("input");
    formInputs.forEach((input) => {
      input.addEventListener("keypress", function (e) {
        if (e.key === "Enter" && e.target.type !== "submit") {
          e.preventDefault();
        }
      });
    });
  }

  // ========================================
  // Performance Monitoring
  // ========================================
  function measurePerformance() {
    if (window.performance && window.performance.timing) {
      window.addEventListener("load", function () {
        setTimeout(function () {
          const timing = window.performance.timing;
          const loadTime = timing.loadEventEnd - timing.navigationStart;
          console.log("Page load time:", loadTime + "ms");
        }, 0);
      });
    }
  }

  // ========================================
  // Initialize Everything
  // ========================================
  function init() {
    // Core functionality
    attachEventListeners();
    handleScroll();
    updateActiveLink();

    // Features
    initFAQ();
    initAnimations();
    initLazyLoading();
    formatPhoneInput();

    // Performance
    measurePerformance();

    console.log("Website initialized successfully");
  }

  // ========================================
  // DOM Ready
  // ========================================
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
