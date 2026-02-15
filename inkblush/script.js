document.addEventListener("DOMContentLoaded", () => {
  // --- 1. CUSTOM CURSOR (Desktop only) ---
  const dot = document.getElementById("cursor-dot");
  const outline = document.getElementById("cursor-outline");

  // Check if device supports fine pointer (desktop) and is not touch device
  const isTouchDevice =
    "ontouchstart" in window || navigator.maxTouchPoints > 0;
  const isDesktop =
    window.matchMedia("(pointer: fine)").matches && window.innerWidth > 768;

  if (isDesktop && !isTouchDevice && dot && outline) {
    let mouseX = 0;
    let mouseY = 0;
    let dotX = 0;
    let dotY = 0;
    let outlineX = 0;
    let outlineY = 0;

    // Smooth follow animation
    const ease = 0.15;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      // Dot follows immediately
      dotX = mouseX;
      dotY = mouseY;
      dot.style.left = `${dotX}px`;
      dot.style.top = `${dotY}px`;

      // Outline follows with easing
      let dx = mouseX - outlineX;
      let dy = mouseY - outlineY;
      outlineX += dx * ease;
      outlineY += dy * ease;

      outline.style.left = `${outlineX}px`;
      outline.style.top = `${outlineY}px`;

      requestAnimationFrame(animateCursor);
    }

    // Start animation
    animateCursor();

    // Hover effects
    const interactiveElements = document.querySelectorAll(
      "a, .gallery-item, .nav-btn, .outline-btn, .glass-card",
    );

    interactiveElements.forEach((element) => {
      element.addEventListener("mouseenter", () => {
        outline.style.width = "60px";
        outline.style.height = "60px";
        outline.style.backgroundColor = "rgba(255, 182, 193, 0.1)";
        outline.style.borderColor = "var(--blush-pink)";
      });

      element.addEventListener("mouseleave", () => {
        outline.style.width = "40px";
        outline.style.height = "40px";
        outline.style.backgroundColor = "transparent";
        outline.style.borderColor = "var(--soft-pink)";
      });
    });

    // Show cursor
    dot.style.display = "block";
    outline.style.display = "block";
  } else {
    // Hide cursor on mobile/touch devices
    if (dot) dot.style.display = "none";
    if (outline) outline.style.display = "none";

    // Add touch-device class to body for CSS targeting
    document.body.classList.add("touch-device");
  }

  // --- 2. REVEAL ANIMATIONS ---
  const revealElements = document.querySelectorAll(".reveal");

  if (revealElements.length > 0) {
    if ("IntersectionObserver" in window) {
      const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      };

      const revealCallback = (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            // Unobserve after animation to improve performance
            observer.unobserve(entry.target);
          }
        });
      };

      const observer = new IntersectionObserver(
        revealCallback,
        observerOptions,
      );
      revealElements.forEach((el) => observer.observe(el));
    } else {
      // Fallback for browsers without IntersectionObserver
      revealElements.forEach((el) => el.classList.add("active"));
    }

    // Initial check for elements already in viewport
    const checkVisibleOnLoad = () => {
      revealElements.forEach((el) => {
        if (!el.classList.contains("active")) {
          const rect = el.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          if (rect.top < windowHeight * 0.85) {
            el.classList.add("active");
          }
        }
      });
    };

    // Run on load and after a short delay
    checkVisibleOnLoad();
    setTimeout(checkVisibleOnLoad, 200);
  }

  // --- 3. RESPONSIVE NAVIGATION HANDLER ---
  function handleResponsiveNav() {
    const navbar = document.querySelector(".navbar");
    const navButtons = document.querySelector(".nav-buttons");

    if (window.innerWidth <= 768 && navButtons) {
      // Make buttons more compact on mobile
      document.querySelectorAll(".nav-btn").forEach((btn) => {
        btn.style.fontSize = window.innerWidth <= 375 ? "0.7rem" : "0.8rem";
        btn.style.padding = window.innerWidth <= 375 ? "5px 8px" : "6px 12px";
      });
    }
  }

  // Initialize and add resize listener
  handleResponsiveNav();
  window.addEventListener("resize", handleResponsiveNav);

  // --- 4. HERO IMAGE INTERACTION FIX ---
  // Make hero text non-interactive so image hover works properly
  const heroTextElements = document.querySelectorAll(
    ".hero-subtitle, .hero-title, .hero-title span",
  );
  heroTextElements.forEach((el) => {
    el.style.pointerEvents = "none";
  });

  // --- 5. WINDOW RESIZE HANDLER (for cursor) ---
  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      if (window.innerWidth <= 768 || isTouchDevice) {
        if (dot) dot.style.display = "none";
        if (outline) outline.style.display = "none";
      } else if (isDesktop && !isTouchDevice) {
        if (dot) dot.style.display = "block";
        if (outline) outline.style.display = "block";
      }
    }, 250);
  });

  // --- 6. SMOOTH SCROLL FOR ANCHOR LINKS ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Only process internal links
      if (href === "#" || href === "") return;

      const targetElement = document.querySelector(href);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // --- 7. PERFORMANCE OPTIMIZATION ---
  // Prevent animation stutter on scroll
  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // Any scroll-based animations would go here
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true },
  );

  // --- 8. IMAGE LOADING HANDLER ---
  // Add loading="lazy" to gallery images for better performance
  const galleryImages = document.querySelectorAll(".gallery-item img");
  galleryImages.forEach((img) => {
    if (!img.hasAttribute("loading")) {
      img.setAttribute("loading", "lazy");
    }
  });

  // --- 9. CONSOLE LOG (for debugging) ---
  console.log("inkblush website loaded successfully");
  console.log(`Device: ${isTouchDevice ? "Touch/Mobile" : "Desktop"}`);
  console.log(
    `Cursor: ${dot && dot.style.display !== "none" ? "Enabled" : "Disabled"}`,
  );
});

function switchMode(mode, btn) {
  const contentArea = document.getElementById('care-content-area');
  const forbiddenList = document.getElementById('forbidden-list');
  const modeDesc = document.getElementById('mode-desc');
  const buttons = document.querySelectorAll('.mode-btn');

  buttons.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  contentArea.style.opacity = '0';

  setTimeout(() => {
    if (mode === 'film') {
      modeDesc.innerText = '"ВЫБРАН РЕЖИМ: ЗАЖИВЛЕНИЕ ПЛЕНКОЙ. МИНИМУМ УСИЛИЙ, МАКСИМУМ ЗАЩИТЫ."';

      forbiddenList.innerHTML = `
                        <li> АЛКОГОЛЬ (3-7 СУТОК)</li>
                            <li> МНОГО КОФЕИНА (1-5 СУТОК)</li>
                            <li> ГОРЯЧИЙ ДУШ/ВАННА <br>(5-7 СУТОК)</li>
                            <li> СПОРТ (5 СУТОК)</li>
                            <li> САУНЫ, БАССЕЙНЫ <br>(5 СУТОК)</li>
                            <li> ЧЕСАТЬ И КОВЫРЯТЬ</li>
                            <li> СОЛЯРИЙ/СОЛНЦЕ (30 ДНЕЙ)</li>
                    `;

      contentArea.innerHTML = `
                        <div class="info-block">
                            <h3 class="block-title">ЭТАП I: ПЕРВЫЕ 5 СУТОК</h3>
                            <p>НОСИМ ПЛЕНКУ, НЕ НАРУШАЕМ ЗАПРЕТЫ, ЧТОБЫ ОНА НЕ ОТКЛЕИЛАСЬ РАНЬШЕ СРОКА. ОСОБЕННЫЙ УХОД НЕ ТРЕБУЕТСЯ.</p>
                        </div>
                        <div class="info-block">
                            <h3 class="block-title">ЭТАП II: СНЯТИЕ ПЛЕНКИ</h3>
                            <p>ВЕЧЕРОМ 5-ГО ДНЯ АККУРАТНО СНИМАЕМ ПЛЕНКУ ПОД ТЕПЛОЙ ВОДОЙ, ПРОМЫВАЕМ ТАТУИРОВКУ.
                            <br>ЕСЛИ ОТКЛЕИЛАСЬ РАНЬШЕ — СООБЩИТЕ МАСТЕРУ!</p>
                        </div>
                        <div class="info-block">
                            <h3 class="block-title">ЭТАП III: ПОСЛЕ ПЛЕНКИ</h3>
                            <p>ПОСЛЕ СНЯТИЯ УВЛАЖНЯЙТЕ ТАТУИРОВКУ РЕКОМЕНДУЕМОЙ МАЗЬЮ ИЛИ ДРУГИМ СРЕДСТВОМ БЕЗ РЕЗКИХ ОТДУШЕК.</p>
                        </div>
                    `;
    } else {
      modeDesc.innerText = '"ВЫБРАН РЕЖИМ: САМОСТОЯТЕЛЬНЫЙ УХОД. ТРЕБУЕТ СТРОГОЙ ДИСЦИПЛИНЫ."';

      forbiddenList.innerHTML = `
                        <li> АЛКОГОЛЬ (3-7 СУТОК)</li>
                        <li> МНОГО КОФЕИНА (1-5 СУТОК)</li>
                        <li> ГОРЯЧИЙ ДУШ/ВАННА <br>(5-7 СУТОК)</li>
                        <li> САУНЫ, БАССЕЙНЫ <br>(5 СУТОК)</li>
                        <li> ЧЕСАТЬ И КОВЫРЯТЬ</li>
                        <li> НОСИТЬ ПОВЯЗКИ <br>БОЛЕЕ 4 ЧАСОВ</li>
                        <li> СОЛЯРИЙ/СОЛНЦЕ (30 ДНЕЙ)</li>
                    `;

      contentArea.innerHTML = `
                        <div class="info-block">
                            <h3 class="block-title">ЭТАП I: СРАЗУ ПОСЛЕ</h3>
                            <p>КУПИТЕ: ОДНОРАЗОВЫЕ ПЕЛЕНКИ, МАЗЬ, РУЛОННЫЙ ПЛАСТЫРЬ, АНТИБАКТЕРИАЛЬНОЕ МЫЛО, ХЛОРГЕКСИДИН. ОСТАВЬТЕ ВЫСЫХАТЬ НА ВОЗДУХЕ ИЛИ ПРОМОКНИТЕ ЧИСТЫМ БУМАЖНЫМ ПОЛОТЕНЦЕМ. СНИМИТЕ ПЕРВУЮ ПОВЯЗКУ. ПРОМОЙТЕ ТАТУ, ПРОТРИТЕ ХЛОРГЕКСИДИНОМ.</p>
                        </div>
                        <div class="info-block">
                            <h3 class="block-title">ЭТАП II: ПЕРВЫЕ 5-7 СУТОК</h3>
                            <p>НАНЕСИТЕ МАЗЬ ТОНКИМ СЛОЕМ И ПОЛНОСТЬЮ ЗАКЛЕЙТЕ ТАТУ ПЕЛЕНКОЙ. МОЙТЕ ТАТУ КАЖДЫЕ 3-4 ЧАСА И МЕНЯЙТЕ ПОВЯЗКУ .</p>
                        </div>
                        <div class="info-block">
                            <h3 class="block-title">ЭТАП III: ФИНАЛ</h3>
                            <p>ПОСЛЕ ПЕРВИЧНОГО ЗАЖИВЛЕНИЯ ПРОДОЛЖАЙТЕ УВЛАЖНЯТЬ ТАТУИРОВКУ МАЗЬЮ ИЛИ ДРУГИМ СРЕДСТВОМ БЕЗ РЕЗКИХ ОТДУШЕК.</p>
                        </div>
                    `;
    }
    contentArea.style.opacity = '1';
  }, 200);
}