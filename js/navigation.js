/**
 * Header & Footer dùng chung cho toàn bộ website MediaX AI (theo Wireframe v2).
 * Chèn vào mỗi trang:
 *   <div id="site-header"></div>
 *   ...
 *   <div id="site-footer"></div>
 *   <script src="js/navigation.js"></script>
 */
(function () {
  const LOGO_PATHS = `
    <path d="M26.1526 9.95874V29.6173H22.1184V15.375L13.5085 26.9723H12.6037L4.03409 15.7545V29.6173H0V9.95874H4.44327L13.4105 21.625L22.1415 9.95874H26.1526Z" fill="#FFFFFF"></path>
    <path d="M101.913 9.95874H105.947V29.6173H101.913V9.95874Z" fill="#FFFFFF"></path>
    <path d="M50.5302 17.6233H37.1602V21.2802H50.5302V17.6233Z" fill="#DD0710"></path>
    <path d="M57.0079 25.7825H37.1602V29.6175H57.0079V25.7825Z" fill="#FFFFFF"></path>
    <path d="M56.8293 9.95312H37.1602V13.7882H56.8293V9.95312Z" fill="#FFFFFF"></path>
    <path d="M132.538 9.95312H127.697L116.983 29.6173H121.115L129.921 13.2133L138.71 29.6173H143.326L132.538 9.95312Z" fill="#FFFFFF"></path>
    <path d="M164.066 20.2744L154.892 29.8764C154.684 30.095 154.315 29.8478 154.315 29.4971V10.3906C154.315 10.0341 154.661 9.81555 154.892 10.0053C164.654 20.2226 164.499 19.8029 164.066 20.2744Z" fill="#DD0710"></path>
    <path d="M182.019 39.8523L157.382 33.8207C157.307 33.7958 157.238 33.7536 157.181 33.6974C157.125 33.641 157.083 33.5723 157.058 33.4967C157.033 33.4211 157.027 33.3407 157.039 33.2622C157.052 33.1835 157.082 33.109 157.129 33.0445L167.151 23.5343C167.249 23.4467 167.378 23.4014 167.509 23.4078C167.641 23.4143 167.764 23.4722 167.854 23.5688L182.543 38.9494C183.01 39.4382 182.676 40.0132 182.019 39.8523Z" fill="#FFFFFF"></path>
    <path d="M182.543 0.943578C166.707 17.5087 167.652 16.8244 167.151 16.3529L157.129 6.8428C157.082 6.77825 157.052 6.70367 157.039 6.62509C157.027 6.54651 157.033 6.46616 157.058 6.39056C157.083 6.31495 157.125 6.24621 157.181 6.18992C157.238 6.13364 157.307 6.09139 157.382 6.0666L182.019 0.0350693C182.676 -0.148923 183.01 0.426098 182.543 0.943578Z" fill="#FFFFFF"></path>
    <path d="M189.222 4.17507V35.7069C189.222 36.2818 188.289 36.4139 187.759 35.908C170.038 19.0899 170.764 20.1019 171.323 19.5728L187.759 3.97957C188.289 3.47358 189.222 3.5886 189.222 4.17507Z" fill="#FFFFFF"></path>
    <path d="M90.2207 13.7823C89.7938 12.6783 89.0219 11.7408 88.0192 11.1087C87.3435 10.6729 86.5903 10.3704 85.8005 10.2175C84.6915 10.0232 83.5664 9.93654 82.4407 9.95871H68.0332V13.7938H82.5617C84.112 13.7938 85.2068 14.1158 85.8466 14.7713C86.4863 15.4267 86.8033 16.4962 86.8033 18.0774V21.4582C86.8033 23.0336 86.4805 24.1433 85.8466 24.7988C85.2127 25.4543 84.1177 25.782 82.5617 25.782H68.0332V29.6172H82.4407C83.5666 29.6408 84.6921 29.5522 85.8005 29.3527C86.5875 29.2023 87.3397 28.9079 88.0192 28.4845C88.9064 27.9406 89.6046 27.1376 90.019 26.1846C90.3384 25.5002 90.567 24.7774 90.6991 24.0342C90.8517 23.0836 90.9212 22.1218 90.9066 21.1592V18.3533C90.9605 16.8006 90.7281 15.2512 90.2207 13.7823Z" fill="#FFFFFF"></path>
  `;

  const logoSvg = (w, h) =>
    `<svg role="img" aria-label="MediaX AI" width="${w}" height="${h}" viewBox="0 0 190 40" style="display:block;flex:none">${LOGO_PATHS}</svg>`;

  const NAV_LEFT = [
    { label: "Nghiên&nbsp;cứu", href: "nghien-cuu.html" },
    { label: "Sản&nbsp;phẩm", href: "doc-copilot.html" },
    { label: "Giải&nbsp;pháp", href: "giai-phap.html" },
  ];

  const NAV_RIGHT = [
    { label: "5&nbsp;phút&nbsp;AI", href: "5-phut-ai.html" },
    { label: "MediaX&nbsp;AI", href: "ve-mediax-ai.html" },
  ];

  const currentFile = (function () {
    const p = window.location.pathname.split("/").pop();
    return p && p.length ? p.toLowerCase() : "index.html";
  })();

  const isCurrent = (href) => {
    const target = href.toLowerCase();
    if (currentFile === target) return true;
    return false;
  };

  const linkAttr = (href) => (isCurrent(href) ? ' aria-current="page"' : "");

  // Render Header
  const headerMount = document.getElementById("site-header");
  if (headerMount) {
    const navHtml = (items) =>
      items.map((it) => `<a href="${it.href}"${linkAttr(it.href)}>${it.label}</a>`).join("");

    headerMount.innerHTML = `
      <a class="skip-link" href="#main-content">Chuyển tới nội dung chính</a>
      <header class="site-header" id="main-header">
        <div class="hd">
          <a class="hl" href="index.html" aria-label="Trang chủ MediaX AI">${logoSvg(152, 32)}</a>
          <nav class="hn" aria-label="Nội dung chính">${navHtml(NAV_LEFT)}</nav>
          <nav class="hn r" aria-label="Giới thiệu">${navHtml(NAV_RIGHT)}</nav>
          <div class="hx">
            <div class="lang-switch" role="group" aria-label="Ngôn ngữ">
              <button type="button" data-set-lang="vi" class="is-active" aria-pressed="true">VI</button>
              <span aria-hidden="true">|</span>
              <button type="button" data-set-lang="en" aria-pressed="false" title="Bản tiếng Anh (/en/) đang được chuẩn bị">EN</button>
            </div>
            <a class="bo" href="lien-he.html"${linkAttr("lien-he.html")}>Liên&nbsp;hệ</a>
          </div>
          <details class="mb" id="mobile-menu">
            <summary>
              Menu
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <path d="M3 6h18M3 12h18M3 18h18"></path>
              </svg>
            </summary>
            <nav class="mp" aria-label="Menu trên điện thoại">
              ${navHtml(NAV_LEFT)}
              ${navHtml(NAV_RIGHT)}
              <a class="bo" href="lien-he.html"${linkAttr("lien-he.html")}>Liên&nbsp;hệ</a>
              <div class="lang-switch mp-lang" role="group" aria-label="Ngôn ngữ">
                <button type="button" data-set-lang="vi" class="is-active" aria-pressed="true">VI</button>
                <span aria-hidden="true">|</span>
                <button type="button" data-set-lang="en" aria-pressed="false" title="Bản tiếng Anh (/en/) đang được chuẩn bị">EN</button>
              </div>
            </nav>
          </details>
        </div>
      </header>
    `;

    // Smart hide on scroll down, show on scroll up (Wireframe note 00)
    const headerEl = document.getElementById("main-header");
    const mobileMenu = document.getElementById("mobile-menu");
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      const y = window.scrollY;
      const menuOpen = mobileMenu && mobileMenu.open;
      if (menuOpen || y < 96) {
        headerEl.classList.remove("is-hidden");
      } else if (y > lastY + 8) {
        headerEl.classList.add("is-hidden");
      } else if (y < lastY - 8) {
        headerEl.classList.remove("is-hidden");
      }
      lastY = y;
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(onScroll);
          ticking = true;
        }
      },
      { passive: true }
    );

    // Close mobile menu on Escape, link click, outside click, or desktop resize
    if (mobileMenu) {
      mobileMenu.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          mobileMenu.open = false;
        });
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && mobileMenu.open) mobileMenu.open = false;
      });

      document.addEventListener("click", (e) => {
        if (mobileMenu.open && !mobileMenu.contains(e.target)) {
          mobileMenu.open = false;
        }
      });

      window.matchMedia("(min-width: 1100px)").addEventListener("change", (e) => {
        if (e.matches) mobileMenu.open = false;
      });
    }

    // Language switch indicator
    headerMount.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.dataset.setLang;
        if (chosen === "en") {
          btn.setAttribute("title", "Phiên bản tiếng Anh (/en/) sẽ được triển khai ở giai đoạn tiếp theo.");
        }
        headerMount.querySelectorAll("[data-set-lang]").forEach((b) => {
          const active = b.dataset.setLang === chosen;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: chosen } }));
      });
    });
  }

  // Render Footer
  const footerMount = document.getElementById("site-footer");
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="ft">
        <div class="ft-inner">
          <div class="ft-top">
            <div class="ft-main">
              <div class="ft-cta">
                <h2 class="t-h1">
                  <span class="cum">MediaX&nbsp;AI&nbsp;-</span>
                  <span class="cum">Đưa&nbsp;AI&nbsp;vào</span>
                  <span class="cum">công&nbsp;việc hằng&nbsp;ngày</span>
                  <span class="cum hep">của doanh&nbsp;nghiệp</span>
                </h2>
                <div class="btn-group">
                  <a class="bo bo--lg" href="lien-he.html">Liên&nbsp;hệ với&nbsp;MediaX&nbsp;AI</a>
                  <a class="bo bo--lg bo--subtle" href="tuyen-dung.html">Xem&nbsp;vị&nbsp;trí tuyển&nbsp;dụng</a>
                </div>
              </div>
              <div class="ft-cols">
                <nav class="ft-col" aria-label="Khám phá">
                  <strong class="ft-col-title">Khám phá</strong>
                  <a class="fl" href="nghien-cuu.html">Nghiên&nbsp;cứu</a>
                  <a class="fl" href="doc-copilot.html">Doc&nbsp;Copilot</a>
                  <a class="fl" href="giai-phap.html">Giải&nbsp;pháp</a>
                </nav>
                <nav class="ft-col" aria-label="Công ty">
                  <strong class="ft-col-title">Công&nbsp;ty</strong>
                  <a class="fl" href="ve-mediax-ai.html">MediaX&nbsp;AI</a>
                  <a class="fl" href="tuyen-dung.html">Tuyển&nbsp;dụng</a>
                  <a class="fl" href="lien-he.html">Liên&nbsp;hệ</a>
                  <a class="fl" href="chinh-sach-bao-mat.html">Chính&nbsp;sách&nbsp;bảo&nbsp;mật</a>
                </nav>
                <nav class="ft-col" aria-label="5 phút AI">
                  <strong class="ft-col-title">5&nbsp;phút&nbsp;AI</strong>
                  <a class="fl" href="https://ai5phut.com" target="_blank" rel="noopener">ai5phut.com&nbsp;↗</a>
                  <a class="fl" href="https://www.youtube.com/@ai5phut.official" target="_blank" rel="noopener">YouTube&nbsp;↗</a>
                  <a class="fl" href="https://www.tiktok.com/@ai5phut" target="_blank" rel="noopener">TikTok&nbsp;↗</a>
                  <a class="fl" href="https://www.facebook.com/p/Thanh-Tr%E1%BA%A7n-AI-5-Ph%C3%BAt-61578205888509/" target="_blank" rel="noopener">Facebook&nbsp;↗</a>
                </nav>
              </div>
            </div>
            <div class="ft-visual">
              <img src="assets/images/footer-x.webp" alt="" width="1196" height="1196" loading="lazy">
            </div>
          </div>
          <div class="ft-bottom">
            ${logoSvg(133, 28)}
            <span class="ft-legal">
              © 2023–2026&nbsp;Công&nbsp;ty Cổ&nbsp;phần Công&nbsp;nghệ và&nbsp;Truyền&nbsp;thông&nbsp;MediaX<br>
              Tầng&nbsp;5, tòa V1 The Terra An&nbsp;Hưng, Dương&nbsp;Nội,&nbsp;Hà&nbsp;Nội
            </span>
            <span class="ft-contact">
              <a href="mailto:hello@mediax.com.vn">hello@mediax.com.vn</a> ·
              <a href="tel:0966866616">0966&nbsp;866&nbsp;616</a>
            </span>
          </div>
        </div>
      </footer>
    `;
  }
})();
