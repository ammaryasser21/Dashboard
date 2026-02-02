(() => {
  const wireMobileMenu = (root = document) => {
    const mobileMenuBtn = root.querySelector(".menu-toggle-btn") || root.querySelector(".menu-btn");
    const mobileMenuOverlay = root.querySelector(".mobile-menu-overlay");
    if (!mobileMenuBtn || !mobileMenuOverlay) return;

    const openMobileMenu = () => {
      mobileMenuBtn.classList.add("active");
      mobileMenuOverlay.classList.add("active");
      document.body.style.overflow = "hidden";
    };

    const closeMobileMenu = () => {
      mobileMenuBtn.classList.remove("active");
      mobileMenuOverlay.classList.remove("active");
      document.body.style.overflow = "";
    };

    const toggleMobileMenu = () => {
      if (mobileMenuOverlay.classList.contains("active")) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    };

    mobileMenuBtn.addEventListener("click", toggleMobileMenu);

    const mobileMenuCloseBtn = root.querySelector(".mobile-menu-close");
    if (mobileMenuCloseBtn) {
      mobileMenuCloseBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeMobileMenu();
      });
    }

    mobileMenuOverlay.addEventListener("click", (event) => {
      if (event.target === mobileMenuOverlay) {
        closeMobileMenu();
      }
    });

    const mobileMenuLinks =
      mobileMenuOverlay.querySelectorAll(".mobile-menu a");
    mobileMenuLinks.forEach((link) => {
      link.addEventListener("click", () => {
        closeMobileMenu();
      });
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        mobileMenuOverlay.classList.contains("active")
      ) {
        closeMobileMenu();
      }
    });
  };


  const loadFragment = async (selector, href) => {
    const host = document.querySelector(selector);
    if (!host) return null;
    try {
      const res = await fetch(href, { cache: "no-cache" });
      const html = await res.text();
      host.innerHTML = html;
      return host;
    } catch (err) {
      console.error(`Error loading ${selector} from ${href}:`, err);
      return null;
    }
  };

  const wireActiveLinks = (root = document) => {
    const getCurrentMatchPath = () => {
      let path = window.location.pathname;
      if (!/\.html$/i.test(path)) {
        if (!path.endsWith("/")) path += "/";
        path += "index.html";
      }
      return path.toLowerCase();
    };

    const getLinkPathParts = (anchor) => {
      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      )
        return null;
      try {
        const url = new URL(href, window.location.href);
        const parts = url.pathname.split("/").filter(Boolean);
        return parts.map(p => p.toLowerCase());
      } catch (_) {
        return null;
      }
    };

    const anchors = root.querySelectorAll("header a, .mobile-menu a, .sidebar a");
    anchors.forEach((a) => a.classList.remove("active"));

    const currentPath = getCurrentMatchPath();
    const currentParts = currentPath.split("/").filter(Boolean).map(p => p.toLowerCase());

    const exactMatches = [];
    anchors.forEach((a) => {
      const linkParts = getLinkPathParts(a);
      if (!linkParts || linkParts.length === 0) return;

      const linkLast = linkParts.slice(-2).join("/");
      const currentLast = currentParts.slice(-2).join("/");


      if (linkLast === currentLast) {
        exactMatches.push(a);
        return;
      }


      if (linkParts.length >= 2 && currentParts.length >= 2) {
        const linkDir = linkParts.slice(0, -1).join("/");
        const currentDir = currentParts.slice(0, -1).join("/");
        const linkFile = linkParts[linkParts.length - 1];


        if (linkDir === currentDir && (linkFile === "index.html" || linkFile === "")) {
          exactMatches.push(a);
        }
      }
    });

    if (!exactMatches.length) {
      const currentFile = currentParts[currentParts.length - 1] || "index.html";
      anchors.forEach((a) => {
        const linkParts = getLinkPathParts(a);
        if (linkParts && linkParts[linkParts.length - 1] === currentFile) {
          exactMatches.push(a);
        }
      });
    }

    const toActivate = exactMatches.length
      ? exactMatches
      : Array.from(anchors).filter((a) => {
        const parts = getLinkPathParts(a);
        return parts && parts[parts.length - 1] === "./index.html";
      });

    toActivate.forEach((a) => {
      a.classList.add("active");

      const parentSubmenu = a.closest(".sidebar-item.has-submenu");
      if (parentSubmenu) {
        parentSubmenu.classList.add("open");
      }
    });
  };

  const wireSidebarToggle = (root = document) => {
    const sidebar = root.querySelector("#mainSidebar");
    const toggleBtn = root.querySelector("#sidebarToggle");
    if (!sidebar || !toggleBtn) return;

    const overlay = document.querySelector(".sidebar-overlay");
    const updateOverlay = () => {
      if (!overlay) return;
      const isMobile = window.innerWidth <= 800;
      const isCollapsed = sidebar.classList.contains("collapsed");
      if (isMobile && !isCollapsed) {
        overlay.classList.add("active");
      } else {
        overlay.classList.remove("active");
      }
    };

    
    const stored = localStorage.getItem("sidebar-collapsed");
    if (stored === "true" || (stored === null && window.innerWidth <= 800)) {
      sidebar.classList.add("collapsed");
    }
    updateOverlay();

    toggleBtn.addEventListener("click", () => {
      
      sidebar.classList.toggle("collapsed");
      const isCollapsed = sidebar.classList.contains("collapsed");
      localStorage.setItem("sidebar-collapsed", isCollapsed);
      updateOverlay();
    });

    
    if (overlay) {
      overlay.addEventListener("click", () => {
        sidebar.classList.add("collapsed");
        localStorage.setItem("sidebar-collapsed", "true");
        updateOverlay();
      });
    }

    
    window.addEventListener("resize", () => {
      if (window.innerWidth <= 800 && !sidebar.classList.contains("collapsed")) {
        sidebar.classList.add("collapsed");
        localStorage.setItem("sidebar-collapsed", "true");
      }
      updateOverlay();
    });
  };

  const wireNetworkManagerToggle = () => {
    const checkbox = document.getElementById("networkManagerToggle");
    const sidebar = document.querySelector("#mainSidebar");
    const label = document.querySelector(".network-manager-btn");
    if (!checkbox || !sidebar) return;

    const applyMode = () => {
      const active = checkbox.checked;
      sidebar.classList.toggle("network-mode", active);
      if (label) label.setAttribute("aria-pressed", active);
      localStorage.setItem("sidebar-network-mode", active ? "true" : "false");
    };

    const stored = localStorage.getItem("sidebar-network-mode");
    if (stored === "true") {
      checkbox.checked = true;
      sidebar.classList.add("network-mode");
      if (label) label.setAttribute("aria-pressed", "true");
    }

    checkbox.addEventListener("change", applyMode);
  };

  const wireSidebarSubmenus = (root = document) => {
    const submenuToggles = root.querySelectorAll(".submenu-toggle");

    submenuToggles.forEach((toggle) => {
      toggle.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();

        const parentItem = toggle.closest(".sidebar-item.has-submenu");
        if (parentItem) {
          parentItem.classList.toggle("open");
        }
      });
    });
  };

  const wireSearchToggle = (root = document) => {
    const searchToggle = root.querySelector(".search-toggle");
    const searchForm = root.querySelector(".search-form");
    if (!searchToggle || !searchForm) return;

    searchToggle.addEventListener("click", (e) => {
      e.preventDefault();
      searchForm.classList.toggle("active");
    });
  };
  const wireThemeToggle = (root = document) => {
    const themeToggle = root.querySelector("#themeToggle");
    if (!themeToggle) return;
  
    const icon = themeToggle.querySelector("i");
  
    const setTheme = (isDark, skipTransition = false) => {
      if (skipTransition) {
        document.body.classList.add('no-transition');
      }
  
      if (isDark) {
        document.documentElement.classList.add("dark");
        if (icon) {
          icon.classList.remove("fa-moon");
          icon.classList.add("fa-sun");
        }
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        if (icon) {
          icon.classList.remove("fa-sun");
          icon.classList.add("fa-moon");
        }
        localStorage.setItem("theme", "light");
      }
  
      if (skipTransition) {
        setTimeout(() => {
          document.body.classList.remove('no-transition');
        }, 50);
      }
    };
  
    themeToggle.addEventListener("click", (e) => {
      e.preventDefault();
      const isDark = !document.documentElement.classList.contains("dark");
      setTheme(isDark, false);
    });
  
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setTheme(true, true);
    }
  };

  const addSearchCloseHandlers = () => {
    document.addEventListener("click", (e) => {
      const searchForms = document.querySelectorAll(".search-form.active");
      searchForms.forEach((form) => {
        if (!form.contains(e.target) && !e.target.closest(".search-toggle")) {
          form.classList.remove("active");
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const searchForms = document.querySelectorAll(".search-form.active");
        searchForms.forEach((form) => form.classList.remove("active"));
      }
    });
  };

  const init = async () => {
    const headerHost = await loadFragment(
      "y-navbar",
      "../../components/header.html"
    );
    const sidebarHost = await loadFragment("y-sidebar", "../../components/sidebar.html");
    await loadFragment("y-footer", "../../components/footer.html");

    if (headerHost) {
      wireMobileMenu(headerHost);
      wireSearchToggle(headerHost);
      wireThemeToggle(headerHost);
    }

    if (sidebarHost) {
      wireSidebarToggle(sidebarHost);
      wireSidebarSubmenus(sidebarHost);
    }
    wireNetworkManagerToggle();

    wireSearchToggle(document);
    addSearchCloseHandlers();
    wireActiveLinks(document);
  };

  const initStatusPopups = () => {
    if (!document.querySelector('link[href*="toasts.css"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "../../components/toasts.css";
      document.head.appendChild(link);
    }

    if (!document.querySelector('link[href*="status-popup.css"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "../../components/status-popup.css";
      document.head.appendChild(link);
    }

    const triggers = document.querySelectorAll("[data-status-popup]");

          const createToastContainer = () => {
      let container = document.querySelector(".toast-container");
      if (!container) {
        container = document.createElement("div");
        container.className = "toast-container";
        document.body.appendChild(container);
      }
      return container;
    };

    const showToast = (message, duration = 3000) => {
      const container = createToastContainer();
      
      const toast = document.createElement("div");
      toast.className = "toast";
      toast.innerHTML = `
        <div class="toast-icon">
          <i class="fa-solid fa-check"></i>
        </div>
        <p class="toast-text">${message}</p>
        <button class="toast-close">
          <i class="fa-solid fa-xmark"></i>
        </button>
      `;

      container.appendChild(toast);

      const closeToast = () => {
        toast.classList.add("removing");
        toast.addEventListener("animationend", () => {
          toast.remove();
          if (container.children.length === 0) {
            container.remove();
          }
        }, { once: true });
      };

      toast.querySelector(".toast-close").addEventListener("click", closeToast);

      setTimeout(closeToast, duration);
    };

    window.showYStatusPopup = showToast;

    const createConfirmModal = () => {
      let modal = document.getElementById("globalConfirmModal");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "globalConfirmModal";
        modal.className = "status-popup-overlay";
        modal.innerHTML = `
          <div class="status-popup-card confirmation-card">
            <div class="modal-danger-header">
              <i class="fa-solid fa-triangle-exclamation"></i>
            </div>
            <div class="modal-content-area">
              <h3 class="status-popup-text" id="confirmTitle">تأكيد الإجراء</h3>
              <p class="confirmation-desc" id="confirmDesc">هل أنت متأكد من رغبتك في الاستمرار؟ لا يمكن التراجع عن هذا الإجراء.</p>
              <div class="confirmation-actions">
                <button type="button" class="main-button danger-btn" id="confirmActionBtn">تأكيد</button>
                <button type="button" class="black-outline-button" id="cancelActionBtn">إلغاء</button>
              </div>
            </div>
          </div>
        `;
        document.body.appendChild(modal);

        modal.querySelector("#cancelActionBtn").addEventListener("click", () => {
          modal.classList.remove("active");
        });
        modal.addEventListener("click", (e) => {
          if (e.target === modal) modal.classList.remove("active");
        });
      }
      return modal;
    };

    window.showYConfirmation = (options = {}) => {
      const modal = createConfirmModal();
      const title = modal.querySelector("#confirmTitle");
      const desc = modal.querySelector("#confirmDesc");
      const actionBtn = modal.querySelector("#confirmActionBtn");

      title.textContent = options.title || "تأكيد الإجراء";
      desc.textContent = options.desc || "هل أنت متأكد من رغبتك في الاستمرار؟";
      actionBtn.textContent = options.confirmText || "تأكيد";
      
      const newActionBtn = actionBtn.cloneNode(true);
      actionBtn.parentNode.replaceChild(newActionBtn, actionBtn);

      newActionBtn.addEventListener("click", () => {
        if (options.onConfirm) options.onConfirm();
        modal.classList.remove("active");
      });

      modal.classList.add("active");
    };

    const resetTriggers = document.querySelectorAll("[data-confirm-reset]");
    resetTriggers.forEach(trigger => {
      trigger.addEventListener("click", (e) => {
        if (trigger.dataset.confirmed === "true") {
          return;
        }

        e.preventDefault();
        e.stopPropagation();

        window.showYConfirmation({
          title: "تأكيد إعادة التعيين",
          desc: "هل أنت متأكد من رغبتك في إعادة تعيين كافة الإعدادات إلى القيم الافتراضية؟",
          confirmText: "إعادة تعيين",
          onConfirm: () => {  
            if (trigger.onclick) {
              trigger.onclick();
            } else if (trigger.type === "submit") {
              const form = trigger.closest("form");
              if (form) {
                form.submit();
              }
            } else {
              trigger.dataset.confirmed = "true";
              trigger.click();
            }
          }
        });
      });
    });

    if (triggers.length > 0) {
      triggers.forEach((trigger) => {
        trigger.addEventListener("click", (event) => {
          if (
            trigger.matches("button[type='submit'], input[type='submit']") ||
            (trigger.tagName === "BUTTON" && !trigger.getAttribute("type"))
          ) {
            event.preventDefault();
          }

          const message =
            trigger.dataset.statusPopupMessage?.trim() || "تم الحفظ بنجاح";
          const duration = Number(trigger.dataset.statusPopupDuration) || 3000;
          showToast(message, duration);
        });
      });
    }
  };

  initStatusPopups();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
