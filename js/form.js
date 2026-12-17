/**
 * Xử lý biểu mẫu liên hệ MediaX AI:
 * 1. Nâng cấp toàn bộ select.f thành custom dropdown đồng bộ giao diện & hỗ trợ bàn phím
 * 2. Form đầy đủ trên trang lien-he.html (validation & màn hình xác nhận theo Lien-he.dc.html)
 * 3. Form ngắn 3 trường ở cuối trang chủ index.html
 * Hỗ trợ gắn endpoint thật qua thuộc tính data-endpoint (ví dụ Formspree hoặc WP REST).
 */
(function () {
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /* ---------- 0. Custom Select cho toàn bộ select.f ---------- */
  const customSelects = [];
  let csCounter = 0;

  function initCustomSelect(select) {
    if (!select || select.dataset.csEnhanced === "true") return;
    select.dataset.csEnhanced = "true";

    csCounter += 1;
    const uid = `cs-${csCounter}`;
    const isCompact = select.classList.contains("f--compact");

    const wrapper = document.createElement("div");
    wrapper.className = "custom-select";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.id = `${uid}-trigger`;
    trigger.className = `f custom-select__trigger${isCompact ? " f--compact" : ""}`;
    trigger.setAttribute("role", "combobox");
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-controls", `${uid}-menu`);
    if (select.disabled) trigger.disabled = true;

    const valueSpan = document.createElement("span");
    valueSpan.className = "custom-select__value";
    valueSpan.id = `${uid}-value`;

    const arrowSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    arrowSvg.setAttribute("class", "custom-select__arrow");
    arrowSvg.setAttribute("viewBox", "0 0 24 24");
    arrowSvg.setAttribute("fill", "none");
    arrowSvg.setAttribute("stroke", "currentColor");
    arrowSvg.setAttribute("stroke-width", "2");
    arrowSvg.setAttribute("stroke-linecap", "round");
    arrowSvg.setAttribute("stroke-linejoin", "round");
    arrowSvg.setAttribute("aria-hidden", "true");
    arrowSvg.innerHTML = '<path d="m6 9 6 6 6-6"></path>';

    trigger.append(valueSpan, arrowSvg);

    const menu = document.createElement("ul");
    menu.className = "custom-select__menu";
    menu.id = `${uid}-menu`;
    menu.setAttribute("role", "listbox");
    menu.tabIndex = -1;

    // Xử lý label bọc ngoài để tránh double-click khi chọn option
    const parentLabel = select.parentElement && select.parentElement.tagName === "LABEL"
      ? select.parentElement
      : null;
    let assocLabel = parentLabel;

    if (parentLabel) {
      if (!parentLabel.id) parentLabel.id = `${uid}-label`;
      parentLabel.htmlFor = trigger.id;
      trigger.setAttribute("aria-labelledby", `${parentLabel.id} ${valueSpan.id}`);
      menu.setAttribute("aria-labelledby", parentLabel.id);

      const group = document.createElement("div");
      group.className = "field-group";
      parentLabel.parentNode.insertBefore(group, parentLabel);
      group.appendChild(parentLabel);
      group.appendChild(wrapper);
    } else {
      if (select.id) {
        const extLabel = document.querySelector(`label[for="${CSS.escape(select.id)}"]`);
        if (extLabel) {
          assocLabel = extLabel;
          if (!extLabel.id) extLabel.id = `${uid}-label`;
          extLabel.htmlFor = trigger.id;
          trigger.setAttribute("aria-labelledby", `${extLabel.id} ${valueSpan.id}`);
          menu.setAttribute("aria-labelledby", extLabel.id);
        }
      }
      select.parentNode.insertBefore(wrapper, select);
    }

    select.classList.add("custom-select__native");
    select.tabIndex = -1;
    select.setAttribute("aria-hidden", "true");
    wrapper.append(select, trigger, menu);

    let optionItems = [];
    let activeIndex = Math.max(0, select.selectedIndex);
    let isOpen = false;
    let typeBuffer = "";
    let typeTimer = null;

    const buildOptions = () => {
      menu.innerHTML = "";
      optionItems = Array.from(select.options).map((opt, idx) => {
        const li = document.createElement("li");
        li.className = "custom-select__option";
        li.id = `${uid}-opt-${idx}`;
        li.setAttribute("role", "option");
        li.dataset.index = String(idx);
        li.setAttribute("aria-selected", String(idx === select.selectedIndex));
        if (opt.disabled) li.setAttribute("aria-disabled", "true");

        const textSpan = document.createElement("span");
        textSpan.textContent = opt.textContent;

        const checkSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        checkSvg.setAttribute("class", "custom-select__check");
        checkSvg.setAttribute("viewBox", "0 0 24 24");
        checkSvg.setAttribute("fill", "none");
        checkSvg.setAttribute("stroke", "currentColor");
        checkSvg.setAttribute("stroke-width", "2.4");
        checkSvg.setAttribute("stroke-linecap", "round");
        checkSvg.setAttribute("stroke-linejoin", "round");
        checkSvg.setAttribute("aria-hidden", "true");
        checkSvg.innerHTML = '<path d="M20 6 9 17l-5-5"></path>';

        li.append(textSpan, checkSvg);

        li.addEventListener("pointerenter", () => {
          if (!opt.disabled) setActive(idx, false);
        });

        li.addEventListener("click", (e) => {
          e.stopPropagation();
          if (opt.disabled) return;
          selectIndex(idx, true);
          close(true);
        });

        menu.appendChild(li);
        return li;
      });
      syncUI();
    };

    const syncUI = () => {
      const idx = select.selectedIndex >= 0 ? select.selectedIndex : 0;
      const curOpt = select.options[idx];
      valueSpan.textContent = curOpt ? curOpt.textContent : "";
      optionItems.forEach((li, i) => {
        li.setAttribute("aria-selected", String(i === idx));
      });
      if (select.hasAttribute("aria-invalid")) {
        trigger.setAttribute("aria-invalid", select.getAttribute("aria-invalid"));
      }
      trigger.disabled = select.disabled;
    };

    const setActive = (idx, scrollIntoView = true) => {
      if (!optionItems.length) return;
      activeIndex = idx;
      optionItems.forEach((li, i) => {
        li.classList.toggle("is-active", i === idx);
      });
      if (optionItems[idx]) {
        trigger.setAttribute("aria-activedescendant", optionItems[idx].id);
        if (scrollIntoView) {
          const item = optionItems[idx];
          const top = item.offsetTop;
          const bottom = top + item.offsetHeight;
          if (top < menu.scrollTop) {
            menu.scrollTop = top - 6;
          } else if (bottom > menu.scrollTop + menu.clientHeight) {
            menu.scrollTop = bottom - menu.clientHeight + 6;
          }
        }
      }
    };

    const findNextEnabled = (start, step) => {
      const total = select.options.length;
      if (!total) return -1;
      let idx = start;
      for (let count = 0; count < total; count += 1) {
        idx = (idx + step + total) % total;
        if (!select.options[idx].disabled) return idx;
      }
      return -1;
    };

    const selectIndex = (idx, emitChange) => {
      if (idx < 0 || idx >= select.options.length || select.options[idx].disabled) return;
      const changed = select.selectedIndex !== idx;
      select.selectedIndex = idx;
      syncUI();
      if (emitChange && changed) {
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
    };

    const open = () => {
      if (isOpen || select.disabled) return;
      customSelects.forEach((inst) => {
        if (inst !== instance) inst.close(false);
      });

      const rect = trigger.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      wrapper.classList.toggle("custom-select--up", spaceBelow < 240 && spaceAbove > spaceBelow);

      isOpen = true;
      wrapper.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      const current = select.selectedIndex >= 0 ? select.selectedIndex : 0;
      setActive(current, true);
    };

    const close = (returnFocus = false) => {
      if (!isOpen) return;
      isOpen = false;
      wrapper.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
      trigger.removeAttribute("aria-activedescendant");
      optionItems.forEach((li) => li.classList.remove("is-active"));
      if (returnFocus) trigger.focus();
    };

    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      if (isOpen) close(false);
      else open();
    });

    trigger.addEventListener("keydown", (e) => {
      if (select.disabled) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (!isOpen) {
          open();
        } else {
          const next = findNextEnabled(activeIndex, 1);
          if (next >= 0) setActive(next, true);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (!isOpen) {
          open();
        } else {
          const prev = findNextEnabled(activeIndex, -1);
          if (prev >= 0) setActive(prev, true);
        }
      } else if (e.key === "Home" && isOpen) {
        e.preventDefault();
        const first = findNextEnabled(-1, 1);
        if (first >= 0) setActive(first, true);
      } else if (e.key === "End" && isOpen) {
        e.preventDefault();
        const last = findNextEnabled(0, -1);
        if (last >= 0) setActive(last, true);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (!isOpen) {
          open();
        } else {
          selectIndex(activeIndex, true);
          close(true);
        }
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        close(true);
      } else if (e.key === "Tab" && isOpen) {
        close(false);
      } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        clearTimeout(typeTimer);
        typeBuffer += e.key.toLowerCase();
        typeTimer = setTimeout(() => {
          typeBuffer = "";
        }, 600);
        const match = Array.from(select.options).findIndex(
          (opt) => !opt.disabled && opt.textContent.trim().toLowerCase().startsWith(typeBuffer)
        );
        if (match >= 0) {
          if (isOpen) setActive(match, true);
          else selectIndex(match, true);
        }
      }
    });

    select.addEventListener("change", syncUI);

    if (select.form) {
      select.form.addEventListener("reset", () => {
        requestAnimationFrame(syncUI);
      });
    }

    const instance = { wrapper, label: assocLabel, close };
    customSelects.push(instance);
    buildOptions();
  }

  document.querySelectorAll("select.f").forEach(initCustomSelect);

  document.addEventListener("click", (e) => {
    customSelects.forEach((inst) => {
      const inWrapper = inst.wrapper.contains(e.target);
      const inLabel = inst.label && inst.label.contains(e.target);
      if (!inWrapper && !inLabel) inst.close(false);
    });
  });

  /* ---------- 1. Form đầy đủ (lien-he.html) ---------- */
  const fullForm = document.getElementById("contact-form");
  const successBox = document.getElementById("contact-success");
  const successEmail = document.getElementById("contact-success-email");
  const againBtn = document.getElementById("contact-again");

  if (fullForm) {
    const fields = {
      name: fullForm.querySelector('[name="name"]'),
      email: fullForm.querySelector('[name="email"]'),
      message: fullForm.querySelector('[name="message"]'),
      ok: fullForm.querySelector('[name="ok"]'),
    };

    const setErr = (key, msg) => {
      const input = fields[key];
      const errEl = document.getElementById(`e-${key}`);
      if (input) input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (errEl) {
        errEl.textContent = msg ? `Lỗi: ${msg}` : "";
        errEl.hidden = !msg;
      }
    };

    Object.keys(fields).forEach((key) => {
      const el = fields[key];
      if (!el) return;
      const ev = el.type === "checkbox" ? "change" : "input";
      el.addEventListener(ev, () => setErr(key, ""));
    });

    fullForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const message = fields.message.value.trim();
      const ok = fields.ok.checked;

      let firstInvalid = null;

      if (!name) {
        setErr("name", "anh/chị chưa nhập họ và tên");
        firstInvalid = firstInvalid || fields.name;
      } else {
        setErr("name", "");
      }

      if (!email) {
        setErr("email", "anh/chị chưa nhập email");
        firstInvalid = firstInvalid || fields.email;
      } else if (!EMAIL_RE.test(email)) {
        setErr("email", "email chưa đúng, ví dụ ten@congty.vn");
        firstInvalid = firstInvalid || fields.email;
      } else {
        setErr("email", "");
      }

      if (!message) {
        setErr("message", "anh/chị chưa nhập nội dung");
        firstInvalid = firstInvalid || fields.message;
      } else {
        setErr("message", "");
      }

      if (!ok) {
        setErr("ok", "cần đánh dấu đồng ý để gửi");
        firstInvalid = firstInvalid || fields.ok;
      } else {
        setErr("ok", "");
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const endpoint = fullForm.dataset.endpoint;
      if (endpoint) {
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            body: new FormData(fullForm),
            headers: { Accept: "application/json" },
          });
          if (!res.ok) throw new Error(res.status);
        } catch (_err) {
          setErr("message", "gửi chưa thành công, anh/chị thử lại hoặc gửi email tới hello@mediax.com.vn");
          return;
        }
      }

      if (successEmail) successEmail.textContent = email;
      fullForm.hidden = true;
      if (successBox) {
        successBox.hidden = false;
        successBox.focus();
      }
    });

    if (againBtn && successBox) {
      againBtn.addEventListener("click", () => {
        fullForm.reset();
        Object.keys(fields).forEach((k) => setErr(k, ""));
        successBox.hidden = true;
        fullForm.hidden = false;
        fields.name.focus();
      });
    }
  }

  /* ---------- 2. Form ngắn 3 trường (index.html) ---------- */
  const quickForm = document.getElementById("quick-contact-form");
  if (quickForm) {
    const statusEl = document.getElementById("quick-form-status");
    const nameEl = quickForm.querySelector('[name="name"]');
    const emailEl = quickForm.querySelector('[name="email"]');
    const msgEl = quickForm.querySelector('[name="message"]');

    const showStatus = (text, isErr) => {
      if (!statusEl) return;
      statusEl.textContent = text;
      statusEl.hidden = false;
      statusEl.className = `form-status ${isErr ? "form-status--err" : "form-status--ok"}`;
    };

    quickForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = nameEl.value.trim();
      const email = emailEl.value.trim();
      const message = msgEl.value.trim();

      if (!name || !email || !message) {
        showStatus("Anh/chị vui lòng điền đủ họ tên, email công việc và nội dung cần trao đổi.", true);
        return;
      }
      if (!EMAIL_RE.test(email)) {
        showStatus("Email chưa đúng định dạng, ví dụ ten@congty.vn.", true);
        emailEl.focus();
        return;
      }

      const endpoint = quickForm.dataset.endpoint;
      if (endpoint) {
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            body: new FormData(quickForm),
            headers: { Accept: "application/json" },
          });
          if (!res.ok) throw new Error(res.status);
        } catch (_err) {
          showStatus("Gửi chưa thành công. Vui lòng thử lại hoặc gửi email tới hello@mediax.com.vn.", true);
          return;
        }
      }

      quickForm.reset();
      showStatus(
        `Đã ghi nhận yêu cầu từ ${email}. MediaX AI sẽ phản hồi trong thời gian sớm nhất.`,
        false
      );
    });
  }
})();
