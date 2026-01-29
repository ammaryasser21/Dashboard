(() => {
  const FILE_ERROR_CLASS = "y-file-upload__error";
  const INVALID_CLASS = "y-file-upload--invalid";

  const getMaxSizeBytes = (el) => {
    const maxMb = parseFloat(el.dataset.maxSize || "");
    if (!Number.isFinite(maxMb) || maxMb <= 0) {
      return 10 * 1024 * 1024;
    }
    return maxMb * 1024 * 1024;
  };

  const getAcceptList = (accept) => {
    if (!accept) return [];
    return accept
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);
  };

  const isFileAccepted = (file, accept) => {
    const acceptList = getAcceptList(accept);
    if (!acceptList.length) return true;

    const fileType = (file.type || "").toLowerCase();
    const fileName = (file.name || "").toLowerCase();

    return acceptList.some((rule) => {
      if (rule === "*/*") return true;
      if (rule.endsWith("/*")) {
        const prefix = rule.replace("/*", "");
        return fileType.startsWith(`${prefix}/`);
      }
      if (rule.startsWith(".")) {
        return fileName.endsWith(rule);
      }
      return fileType === rule;
    });
  };

  const setError = (wrapper, message) => {
    wrapper.classList.add(INVALID_CLASS);
    let error = wrapper.querySelector(`.${FILE_ERROR_CLASS}`);
    if (!error) {
      error = document.createElement("span");
      error.className = `${FILE_ERROR_CLASS} validation-error-label`;
      wrapper.appendChild(error);
    }
    error.textContent = message;
  };

  const clearError = (wrapper) => {
    wrapper.classList.remove(INVALID_CLASS);
    const error = wrapper.querySelector(`.${FILE_ERROR_CLASS}`);
    if (error) error.textContent = "";
  };

  const updateMeta = (wrapper, fileName) => {
    const nameEl = wrapper.querySelector("[data-file-name]");
    const hasError = wrapper.classList.contains(INVALID_CLASS);

    if (nameEl) {
      if (hasError) {
        nameEl.textContent = "";
      } else {
        nameEl.textContent = fileName || "لم يتم اختيار ملف";
      }
    }
    if (fileName && !hasError) {
      wrapper.classList.add("is-filled");
    } else {
      wrapper.classList.remove("is-filled");
    }
  };

  const initFileUpload = (wrapper) => {
    const input = wrapper.querySelector('input[type="file"]');
    const removeBtn = wrapper.querySelector("[data-file-remove]");
    if (!input) return;

    updateMeta(wrapper, "");

    const handleChange = () => {
      const file = input.files && input.files[0];
      if (!file) {
        clearError(wrapper);
        updateMeta(wrapper, "");
        return;
      }

      const maxSize = getMaxSizeBytes(wrapper);
      if (file.size > maxSize) {
        const maxMb = Math.round(maxSize / (1024 * 1024));
        input.value = "";
        setError(wrapper, `حجم الملف أكبر من الحد المسموح (${maxMb}MB)`);
        updateMeta(wrapper, "");
        return;
      }

      if (!isFileAccepted(file, input.accept)) {
        input.value = "";
        const isPdfOnly = input.accept && input.accept.trim().toLowerCase() === ".pdf";
        const errorMsg = isPdfOnly ? "يجب اختيار ملف بصيغة PDF فقط" : "نوع الملف غير مدعوم";
        setError(wrapper, errorMsg);
        updateMeta(wrapper, "");
        return;
      }

      clearError(wrapper);
      updateMeta(wrapper, file.name);
    };

    input.addEventListener("change", handleChange);

    if (removeBtn) {
      removeBtn.addEventListener("click", (event) => {
        event.preventDefault();
        input.value = "";
        clearError(wrapper);
        updateMeta(wrapper, "");
      });
    }
  };

  const init = () => {
    document
      .querySelectorAll("[data-file-upload]")
      .forEach((wrapper) => initFileUpload(wrapper));
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
