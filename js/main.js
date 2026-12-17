/**
 * Tương tác chuyên biệt theo từng trang MediaX AI:
 * 1. Tab phòng ban & Use Case (trang Giải pháp)
 * 2. Demo hỏi đáp tài liệu mẫu (trang Doc Copilot)
 * 3. Đánh dấu mục lục khi cuộn trang (Nghiên cứu / Chính sách bảo mật)
 */
(function () {
  /* ========================================================================
     1. Giải pháp — Tab phòng ban (6 phòng ban theo Giai-phap.dc.html)
     ======================================================================== */
  const deptTabsEl = document.getElementById("dept-tabs");
  const deptCasesEl = document.getElementById("dept-cases");

  if (deptTabsEl && deptCasesEl) {
    const DEPTS = [
      {
        id: "nhan-su",
        name: "Nhân sự",
        cases: [
          {
            t: "Sàng lọc CV theo mô tả công việc",
            d: "AI đọc CV, đối chiếu tiêu chí, xếp hạng và nêu lý do. Người tuyển dụng duyệt lại.",
            tool: "Claude, Excel",
          },
          {
            t: "Soạn quyết định, hợp đồng theo mẫu",
            d: "Điền mẫu từ dữ liệu nhân sự, kiểm tra trường thiếu trước khi in.",
            tool: "Claude, Word",
          },
          {
            t: "Hỏi đáp quy chế nội bộ",
            d: "Nhân viên hỏi, AI trả lời kèm trích dẫn điều khoản.",
            tool: "Doc Copilot",
          },
        ],
      },
      {
        id: "ke-toan",
        name: "Kế toán – Tài chính",
        cases: [
          {
            t: "Đối chiếu sao kê và sổ chi tiết",
            d: "AI so khớp giao dịch, liệt kê dòng lệch để kế toán kiểm tra.",
            tool: "Claude, Excel",
          },
          {
            t: "Tóm tắt báo cáo tài chính tháng",
            d: "Rút số liệu chính, nêu biến động lớn, mọi số đều dẫn ô nguồn.",
            tool: "Claude, Excel",
          },
          {
            t: "Kiểm tra hồ sơ thanh toán",
            d: "Đối chiếu hóa đơn, đề nghị thanh toán, hợp đồng theo checklist.",
            tool: "Claude",
          },
        ],
      },
      {
        id: "kinh-doanh",
        name: "Kinh doanh",
        cases: [
          {
            t: "Soạn đề xuất gửi khách hàng",
            d: "Từ ghi chú cuộc gặp, AI soạn bản nháp đề xuất theo mẫu công ty.",
            tool: "Claude, Word",
          },
          {
            t: "Tóm tắt cuộc họp khách hàng",
            d: "Từ transcript Zoom: quyết định, việc cần làm, câu hỏi mở.",
            tool: "Zoom, Claude",
          },
          {
            t: "Báo cáo pipeline tuần",
            d: "Tổng hợp file Excel nhiều người, nêu cơ hội trễ hạn.",
            tool: "Claude, Excel",
          },
        ],
      },
      {
        id: "cskh",
        name: "Chăm sóc khách hàng",
        cases: [
          {
            t: "Gợi ý câu trả lời theo kịch bản",
            d: "AI soạn bản trả lời từ kho câu hỏi thường gặp, nhân viên duyệt.",
            tool: "Claude",
          },
          {
            t: "Phân loại phản hồi khách hàng",
            d: "Gắn nhãn chủ đề, mức độ, tổng hợp theo tuần.",
            tool: "Claude, Excel",
          },
          {
            t: "Tra cứu chính sách sản phẩm",
            d: "Trả lời kèm trích dẫn tài liệu gốc.",
            tool: "Doc Copilot",
          },
        ],
      },
      {
        id: "hanh-chinh",
        name: "Hành chính – Pháp chế",
        cases: [
          {
            t: "Rà soát hợp đồng theo checklist",
            d: "Đánh dấu điều khoản thiếu hoặc khác mẫu chuẩn để người phụ trách xem.",
            tool: "Claude, Word",
          },
          {
            t: "Soạn công văn theo thể thức",
            d: "Bản nháp đúng thể thức, người ký duyệt nội dung.",
            tool: "Claude, Word",
          },
          {
            t: "Tóm tắt văn bản pháp luật mới",
            d: "Điểm thay đổi chính, ảnh hưởng tới quy trình nội bộ.",
            tool: "Claude",
          },
        ],
      },
      {
        id: "marketing",
        name: "Marketing",
        cases: [
          {
            t: "Lên kế hoạch nội dung tháng",
            d: "Lịch bài theo kênh, chủ đề, mục tiêu.",
            tool: "Claude, Excel",
          },
          {
            t: "Viết lại nội dung theo từng kênh",
            d: "Một bài gốc thành bài Facebook, LinkedIn, kịch bản video ngắn.",
            tool: "Claude",
          },
          {
            t: "Báo cáo hiệu quả chiến dịch",
            d: "Gộp số liệu nhiều nền tảng, nêu điểm bất thường.",
            tool: "Claude, Excel",
          },
        ],
      },
    ];

    let activeIndex = 0;

    function renderDept() {
      const cur = DEPTS[activeIndex];
      deptTabsEl.innerHTML = DEPTS.map(
        (d, i) => `
          <button
            type="button"
            role="tab"
            class="dept-tab"
            id="tab-${d.id}"
            aria-selected="${i === activeIndex}"
            aria-controls="dept-cases"
            tabindex="${i === activeIndex ? "0" : "-1"}"
            data-dept-index="${i}"
          >${d.name}</button>
        `
      ).join("");

      deptCasesEl.setAttribute("aria-labelledby", `tab-${cur.id}`);
      deptCasesEl.innerHTML = cur.cases
        .map(
          (c, i) => `
            <article class="box usecase-card anim-enter" style="--enter-delay:${i * 55}ms">
              <span class="t-sm t-muted">${cur.name.toUpperCase()} · VÍ DỤ USE CASE</span>
              <h3 class="t-h3">${c.t}</h3>
              <p class="t-body t-muted">${c.d}</p>
              <span class="usecase-card__meta">Công cụ: ${c.tool}</span>
              <span class="t-sm">Tiết kiệm: [đo sau nghiệm thu]</span>
            </article>
          `
        )
        .join("");

      deptTabsEl.querySelectorAll(".dept-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeIndex = Number(btn.dataset.deptIndex);
          renderDept();
        });
        btn.addEventListener("keydown", (e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            activeIndex = (activeIndex + 1) % DEPTS.length;
            renderDept();
            deptTabsEl.querySelectorAll(".dept-tab")[activeIndex].focus();
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            activeIndex = (activeIndex - 1 + DEPTS.length) % DEPTS.length;
            renderDept();
            deptTabsEl.querySelectorAll(".dept-tab")[activeIndex].focus();
          }
        });
      });
    }

    renderDept();
  }

  /* ========================================================================
     2. Doc Copilot — Demo tương tác tài liệu mẫu
     ======================================================================== */
  const demoEl = document.getElementById("copilot-demo");
  if (demoEl) {
    const SAMPLE_DOCS = {
      cloud: {
        name: "Hợp đồng hạ tầng đám mây.pdf",
        defaultQ: "Điều khoản SLA trong hợp đồng hạ tầng đám mây là gì?",
        defaultA:
          "Nhà cung cấp cam kết uptime tối thiểu 99,9%/tháng. Nếu không đạt, chịu phạt 5% giá trị hợp đồng theo quý.",
        defaultCite: "Hợp đồng dịch vụ hạ tầng đám mây · Trang 3 · Điều 3",
        qa: [
          {
            keys: ["phạt", "chậm", "bồi thường", "sla", "uptime"],
            a: "Nhà cung cấp cam kết uptime tối thiểu 99,9%/tháng. Nếu không đạt, chịu phạt 5% giá trị hợp đồng theo quý.",
            cite: "Hợp đồng dịch vụ hạ tầng đám mây · Trang 3 · Điều 3",
          },
          {
            keys: ["thanh toán", "phí", "giá", "hóa đơn"],
            a: "Phí dịch vụ thanh toán định kỳ theo quý trong vòng 15 ngày làm việc kể từ ngày nhận hóa đơn hợp lệ.",
            cite: "Hợp đồng dịch vụ hạ tầng đám mây · Trang 5 · Điều 6",
          },
          {
            keys: ["bảo mật", "dữ liệu", "lưu trữ"],
            a: "Toàn bộ dữ liệu khách hàng được lưu trữ tại trung tâm dữ liệu trong lãnh thổ Việt Nam và mã hóa khi truyền tải.",
            cite: "Hợp đồng dịch vụ hạ tầng đám mây · Trang 7 · Điều 8",
          },
        ],
      },
      labor: {
        name: "Hợp đồng lao động mẫu.docx",
        defaultQ: "Thời gian thử việc và mức lương thử việc quy định như thế nào?",
        defaultA:
          "Thời gian thử việc tối đa 60 ngày đối với vị trí yêu cầu trình độ đại học; mức lương thử việc bằng 85% lương chính thức.",
        defaultCite: "Hợp đồng lao động mẫu · Trang 2 · Điều 2",
        qa: [
          {
            keys: ["thử việc", "lương", "ngày"],
            a: "Thời gian thử việc tối đa 60 ngày đối với vị trí yêu cầu trình độ đại học; mức lương thử việc bằng 85% lương chính thức.",
            cite: "Hợp đồng lao động mẫu · Trang 2 · Điều 2",
          },
          {
            keys: ["nghỉ phép", "phép năm", "bảo hiểm"],
            a: "Người lao động hưởng 12 ngày nghỉ phép năm có hưởng lương và tham gia đầy đủ BHXH, BHYT, BHTN theo quy định.",
            cite: "Hợp đồng lao động mẫu · Trang 3 · Điều 4",
          },
          {
            keys: ["chấm dứt", "báo trước", "nghỉ việc"],
            a: "Hai bên cần thông báo trước tối thiểu 30 ngày với hợp đồng xác định thời hạn hoặc 45 ngày với hợp đồng không xác định thời hạn.",
            cite: "Hợp đồng lao động mẫu · Trang 4 · Điều 7",
          },
        ],
      },
    };

    let currentDocKey = "cloud";
    let uploadedName = null;

    const msgBox = demoEl.querySelector("#copilot-messages");
    const form = demoEl.querySelector("#copilot-form");
    const input = demoEl.querySelector("#copilot-input");
    const docButtons = demoEl.querySelectorAll("[data-doc-key]");
    const dropzone = demoEl.querySelector("#copilot-dropzone");
    const fileInput = demoEl.querySelector("#copilot-file-input");

    function escapeHtml(str) {
      return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function renderConversation(q, a, cite) {
      msgBox.innerHTML = `
        <div class="copilot-msg-user anim-chat-in">${escapeHtml(q)}</div>
        <div class="copilot-msg-ai anim-chat-in" style="--enter-delay:90ms">
          ${escapeHtml(a)}
          <div><span class="copilot-cite-badge">${escapeHtml(cite)}</span></div>
        </div>
      `;
    }

    function selectDoc(key) {
      currentDocKey = key;
      uploadedName = null;
      docButtons.forEach((b) => {
        const active = b.dataset.docKey === key;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      const doc = SAMPLE_DOCS[key];
      renderConversation(doc.defaultQ, doc.defaultA, doc.defaultCite);
      if (dropzone) dropzone.textContent = "Kéo thả file để thử";
    }

    docButtons.forEach((btn) => {
      btn.addEventListener("click", () => selectDoc(btn.dataset.docKey));
    });

    if (form && input) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = input.value.trim();
        if (!q) return;
        input.value = "";

        if (uploadedName) {
          renderConversation(
            q,
            `Bản xem trước trên trang giới thiệu chỉ mô phỏng trên 2 tài liệu mẫu. Để hỏi đáp trực tiếp trên tệp "${uploadedName}", anh/chị dùng thử tại doccopilot.mediax.com.vn.`,
            `${uploadedName} · Chế độ xem trước`
          );
          return;
        }

        const doc = SAMPLE_DOCS[currentDocKey];
        const lower = q.toLowerCase();
        const hit = doc.qa.find((item) => item.keys.some((k) => lower.includes(k)));
        if (hit) {
          renderConversation(q, hit.a, hit.cite);
        } else {
          renderConversation(
            q,
            `Trong tài liệu mẫu "${doc.name}", nội dung gần nhất liên quan tới câu hỏi của anh/chị là: ${doc.defaultA}`,
            doc.defaultCite
          );
        }
      });
    }

    if (dropzone && fileInput) {
      const handleFile = (file) => {
        if (!file) return;
        uploadedName = file.name;
        docButtons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        dropzone.textContent = `Đã chọn: ${file.name}`;
        renderConversation(
          `Tóm tắt nhanh nội dung tệp ${file.name}`,
          `Đã nhận tệp "${file.name}". Trên bản chính thức tại doccopilot.mediax.com.vn, Doc Copilot sẽ tự động trích xuất nội dung (kể cả bản scan) và trả lời kèm số trang trích dẫn.`,
          `${file.name} · Sẵn sàng dùng thử`
        );
      };

      dropzone.addEventListener("click", () => fileInput.click());
      fileInput.addEventListener("change", () => handleFile(fileInput.files[0]));
      dropzone.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropzone.classList.add("is-dragover");
      });
      dropzone.addEventListener("dragleave", () => dropzone.classList.remove("is-dragover"));
      dropzone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropzone.classList.remove("is-dragover");
        handleFile(e.dataTransfer.files[0]);
      });
    }
  }

  /* ========================================================================
     3. Active Table of Contents highlight
     ======================================================================== */
  const tocLinks = document.querySelectorAll(".article-toc a[href^='#'], .policy-toc a[href^='#']");
  if (tocLinks.length) {
    const sections = Array.from(tocLinks)
      .map((link) => {
        const id = link.getAttribute("href").slice(1);
        const target = id ? document.getElementById(id) : null;
        return target ? { link, target } : null;
      })
      .filter(Boolean);

    if (sections.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              tocLinks.forEach((l) => l.classList.remove("is-active"));
              const found = sections.find((s) => s.target === entry.target);
              if (found) found.link.classList.add("is-active");
            }
          });
        },
        { rootMargin: "-96px 0px -65% 0px", threshold: 0 }
      );
      sections.forEach((s) => io.observe(s.target));
    }
  }
})();
