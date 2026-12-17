/**
 * Hệ thống animation thuần CSS + Vanilla JS cho MediaX AI:
 * 1. Thanh tiến trình đọc mỏng ở mép trên màn hình
 * 2. Tự động reveal + stagger mượt theo cuộn trang cho tất cả các trang
 * 3. Đếm số liệu mượt (.metrics-list strong) giữ định dạng Việt Nam
 * 4. Đóng/mở mượt cho FAQ accordion (.faq-list details)
 * Tôn trọng hoàn toàn prefers-reduced-motion.
 */
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Thanh tiến trình đọc (Scroll Progress) ---------- */
  if (!reduceMotion) {
    const progressBar = document.createElement("div");
    progressBar.className = "scroll-progress";
    progressBar.setAttribute("aria-hidden", "true");
    document.body.appendChild(progressBar);

    let rafId = null;
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 120) {
        progressBar.classList.remove("is-active");
        progressBar.style.transform = "scaleX(0)";
      } else {
        const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        progressBar.classList.toggle("is-active", window.scrollY > 24);
        progressBar.style.transform = `scaleX(${ratio})`;
      }
      rafId = null;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateProgress();
  }

  /* ---------- 2. Auto Scroll Reveal & Stagger ---------- */
  const STAGGER_GROUPS = [
    ".hero-dark__copy",
    ".research-grid",
    ".service-grid",
    ".flow",
    ".metrics-list",
    ".channel-grid",
    ".copilot-steps",
    ".copilot-links",
    ".framework-grid",
    ".case-stats",
    ".perks-grid",
    ".timeline-list",
    ".job-list",
    ".arch-steps",
    ".faq-list",
  ];

  const SINGLE_SELECTORS = [
    ".hero-dark__figure",
    ".ceo-photo",
    ".ceo-photo--sm",
    ".ceo-body",
    ".sec-head",
    ".split-row > *",
    ".editorial-row > *",
    ".ai5-strip__inner",
    ".cta-band__inner",
    ".quick-contact > *",
    ".featured-article > *",
    ".article-summary-box",
    ".article-app-banner",
    ".contact-info",
    ".contact-form-col",
    ".job-detail-article",
    ".job-detail-aside",
  ];

  const SCALE_SELECTORS = [
    ".hero-dark__figure",
    ".ceo-photo",
    ".ceo-photo--sm",
    ".chat-preview",
    ".copilot-demo",
  ];

  const revealSet = new Set(document.querySelectorAll(".reveal"));

  if (!reduceMotion && "IntersectionObserver" in window) {
    // Đánh dấu nhóm stagger (mỗi phần tử con xuất hiện nối tiếp nhau)
    STAGGER_GROUPS.forEach((groupSel) => {
      document.querySelectorAll(groupSel).forEach((group) => {
        const children = Array.from(group.children).filter(
          (el) => el.nodeType === 1 && !el.hidden
        );
        children.forEach((child, idx) => {
          child.classList.add("reveal");
          const delay = Math.min(idx * 65, 360);
          child.style.setProperty("--reveal-delay", `${delay}ms`);
          revealSet.add(child);
        });
      });
    });

    // Đánh dấu các khối đơn lẻ (bỏ qua nếu cha hoặc con đã có .reveal để tránh hiệu ứng lồng nhau)
    SINGLE_SELECTORS.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        if (!el.closest(".reveal") && !el.querySelector(".reveal") && !el.classList.contains("reveal")) {
          el.classList.add("reveal");
          revealSet.add(el);
        }
      });
    });

    // Tinh chỉnh hiệu ứng scale nhẹ cho ảnh / khung preview
    SCALE_SELECTORS.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        if (el.classList.contains("reveal")) {
          el.classList.add("reveal--scale");
        }
      });
    });

    const revealAll = Array.from(revealSet);

    const revealElement = (el) => {
      el.classList.add("is-visible");
      const delayMs = parseFloat(el.style.getPropertyValue("--reveal-delay")) || 0;
      window.setTimeout(() => {
        el.classList.remove("reveal", "reveal--scale", "is-visible");
        el.style.removeProperty("--reveal-delay");
      }, delayMs + 620);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    // Phần tử đang nằm sẵn trong khung nhìn trên cùng cho hiện mượt ngay sau 1 frame
    const vh = window.innerHeight;
    let initialIdx = 0;
    revealAll.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.92 && rect.bottom > 0) {
        if (!el.style.getPropertyValue("--reveal-delay")) {
          el.style.setProperty("--reveal-delay", `${Math.min(initialIdx * 65, 300)}ms`);
          initialIdx += 1;
        }
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            revealElement(el);
          });
        });
      } else {
        io.observe(el);
      }
    });
  } else {
    revealSet.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- 3. Đếm số liệu mượt (.metrics-list strong) ---------- */
  function parseViNumber(text) {
    const trimmed = text.trim();
    const m = trimmed.match(/^(\d[\d.,]*)(.*)$/);
    if (!m) return null;

    const rawNum = m[1];
    const suffix = m[2] || "";

    // Phân biệt dấu chấm ngăn nghìn (1.799) vs dấu phẩy thập phân (125,9)
    const hasComma = rawNum.includes(",");
    const hasDot = rawNum.includes(".");
    let decimals = 0;
    let useThousandDot = false;
    let numeric = 0;

    if (hasComma) {
      const parts = rawNum.split(",");
      decimals = parts[1].length;
      useThousandDot = parts[0].includes(".");
      numeric = parseFloat(rawNum.replace(/\./g, "").replace(",", "."));
    } else if (hasDot && /^\d{1,3}(\.\d{3})+$/.test(rawNum)) {
      useThousandDot = true;
      numeric = parseInt(rawNum.replace(/\./g, ""), 10);
    } else {
      numeric = parseFloat(rawNum);
      if (hasDot) decimals = rawNum.split(".")[1].length;
    }

    if (Number.isNaN(numeric)) return null;
    return { numeric, decimals, useThousandDot, suffix, original: trimmed };
  }

  function formatViNumber(val, spec) {
    let fixed = spec.decimals > 0 ? val.toFixed(spec.decimals) : String(Math.round(val));
    let [intPart, decPart] = fixed.split(".");
    if (spec.useThousandDot) {
      intPart = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }
    return decPart !== undefined ? `${intPart},${decPart}${spec.suffix}` : `${intPart}${spec.suffix}`;
  }

  function animateMetric(el, spec) {
    const duration = 900;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      const current = spec.numeric * eased;
      el.textContent = t >= 1 ? spec.original : formatViNumber(current, spec);
      if (t < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }

  if (!reduceMotion && "IntersectionObserver" in window) {
    const metricEls = document.querySelectorAll(".metrics-list strong");
    if (metricEls.length) {
      const metricObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const spec = parseViNumber(el.textContent);
            if (spec) animateMetric(el, spec);
            metricObserver.unobserve(el);
          });
        },
        { threshold: 0.3 }
      );

      metricEls.forEach((el) => {
        if (parseViNumber(el.textContent)) metricObserver.observe(el);
      });
    }
  }

  /* ---------- 4. FAQ Accordion đóng/mở mượt ---------- */
  if (!reduceMotion && typeof Element.prototype.animate === "function") {
    document.querySelectorAll(".faq-list details").forEach((details) => {
      const summary = details.querySelector("summary");
      if (!summary) return;

      let animation = null;
      let isClosing = false;
      let isExpanding = false;

      summary.addEventListener("click", (e) => {
        e.preventDefault();
        if (isClosing || !details.open) {
          // Mở
          details.style.height = `${details.offsetHeight}px`;
          details.open = true;
          details.classList.remove("is-closing");

          requestAnimationFrame(() => {
            isExpanding = true;
            const startHeight = `${details.offsetHeight}px`;
            const endHeight = `${details.scrollHeight}px`;

            if (animation) animation.cancel();
            animation = details.animate(
              { height: [startHeight, endHeight] },
              { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
            );
            animation.onfinish = () => {
              details.style.height = "";
              animation = null;
              isExpanding = false;
            };
            animation.oncancel = () => {
              isExpanding = false;
            };
          });
        } else if (isExpanding || details.open) {
          // Đóng
          isClosing = true;
          details.classList.add("is-closing");
          const cs = getComputedStyle(details);
          const padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
          const startHeight = `${details.offsetHeight}px`;
          const endHeight = `${summary.offsetHeight + padY}px`;

          if (animation) animation.cancel();
          animation = details.animate(
            { height: [startHeight, endHeight] },
            { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
          );
          animation.onfinish = () => {
            details.open = false;
            details.classList.remove("is-closing");
            details.style.height = "";
            animation = null;
            isClosing = false;
          };
          animation.oncancel = () => {
            isClosing = false;
          };
        }
      });
    });
  }
})();
