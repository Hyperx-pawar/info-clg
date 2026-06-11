// Zenith School & Junior College - Admin Portal & Content Manager Controller

document.addEventListener("DOMContentLoaded", () => {
  // Admin Credentials
  const adminCredentials = {
    username: "admin",
    password: "admin"
  };

  // DOM Elements
  const portalModal = document.getElementById("portalModal");
  const portalNavBtn = document.getElementById("portalNavBtn");
  const closePortalBtn = document.getElementById("closePortalBtn");
  const portalModalTitle = document.getElementById("portalModalTitle");
  
  // Login Panel Elements
  const portalLoginPanel = document.getElementById("portalLoginPanel");
  const portalLoginForm = document.getElementById("portalLoginForm");
  const portalUser = document.getElementById("portalUser");
  const portalPass = document.getElementById("portalPass");

  // Dashboard Elements
  const adminDashboard = document.getElementById("adminDashboard");
  const adminLogoutBtn = document.getElementById("adminLogoutBtn");

  // Form & List Elements (Calendar)
  const addEventForm = document.getElementById("addEventForm");
  const adminEventsList = document.getElementById("adminEventsList");

  // Form & List Elements (Gallery)
  const addGalleryForm = document.getElementById("addGalleryForm");
  const adminGalleryList = document.getElementById("adminGalleryList");

  // Form & List Elements (Ticker)
  const addTickerForm = document.getElementById("addTickerForm");
  const adminTickerList = document.getElementById("adminTickerList");

  // Form & List Elements (Achievements)
  const addAchievementForm = document.getElementById("addAchievementForm");
  const adminAchievementsList = document.getElementById("adminAchievementsList");

  // Form & List Elements (Welcome Popup)
  const welcomeSettingsForm = document.getElementById("welcomeSettingsForm");
  const welcomePopupToggle = document.getElementById("welcomePopupToggle");
  const welcomePopupPreview = document.getElementById("welcomePopupPreview");
  const welcomePopupStatusText = document.getElementById("welcomePopupStatusText");

  // Tab switching controls
  const tabBtns = document.querySelectorAll(".admin-tab-btn");

  // Toast Notification Helper
  const showToast = (message, type = "success") => {
    const toastContainer = document.getElementById("toastContainer");
    if (!toastContainer) return;
    
    const toast = document.createElement("div");
    toast.className = `toast-notification toast-${type}`;
    
    let iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>`;
    if (type === "danger") {
      iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>`;
    } else if (type === "info") {
      iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 111.063 1.06l-1.061 1.061a.75.75 0 11-1.06-1.06l1.06-1.061zm0-3.75a.75.75 0 110-1.5.75.75 0 010 1.5z" /></svg>`;
    }

    toast.innerHTML = `
      <span class="toast-icon">${iconSvg}</span>
      <span class="toast-msg">${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.add("toast-fadeOut");
      toast.addEventListener("animationend", () => {
        toast.remove();
      });
    }, 3000);
  };

  // Check login state
  const checkAdminLoginState = () => {
    const isLogged = sessionStorage.getItem("zenith_admin_logged_in");
    if (isLogged === "true") {
      if (portalLoginPanel) portalLoginPanel.style.display = "none";
      if (adminDashboard) adminDashboard.style.display = "block";
      if (portalModalTitle) portalModalTitle.innerText = "Administrative Console";
      
      // Default tab select
      resetDashboardTabs();
    } else {
      if (portalLoginPanel) portalLoginPanel.style.display = "grid";
      if (adminDashboard) adminDashboard.style.display = "none";
      if (portalModalTitle) portalModalTitle.innerText = "Zenith Admin Gateway";
    }
  };

  // Reset/Activate tabs view
  const resetDashboardTabs = () => {
    tabBtns.forEach((btn, idx) => {
      if (idx === 0) {
        btn.classList.add("active");
        btn.classList.remove("btn-outline");
      } else {
        btn.classList.remove("active");
        btn.classList.add("btn-outline");
      }
    });

    const panels = document.querySelectorAll(".admin-panel");
    panels.forEach((p, idx) => {
      p.style.display = idx === 0 ? "block" : "none";
    });

    renderAdminEventsManager();
  };

  // Bind Admin Dashboard Tabs Click Handler
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => {
        b.classList.remove("active");
        b.classList.add("btn-outline");
      });
      
      const panels = document.querySelectorAll(".admin-panel");
      panels.forEach(p => p.style.display = "none");
      
      btn.classList.add("active");
      btn.classList.remove("btn-outline");
      
      const targetTab = btn.getAttribute("data-tab");
      if (targetTab === "calendar") {
        document.getElementById("adminPanelCalendar").style.display = "block";
        renderAdminEventsManager();
      } else if (targetTab === "gallery") {
        document.getElementById("adminPanelGallery").style.display = "block";
        renderAdminGalleryManager();
      } else if (targetTab === "ticker") {
        document.getElementById("adminPanelTicker").style.display = "block";
        renderAdminTickerManager();
      } else if (targetTab === "achievements") {
        document.getElementById("adminPanelAchievements").style.display = "block";
        renderAdminAchievementsManager();
      } else if (targetTab === "welcome") {
        document.getElementById("adminPanelWelcome").style.display = "block";
        renderAdminWelcomeManager();
      }
    });
  });

  // Nav Button Toggles Modal
  if (portalNavBtn) {
    portalNavBtn.addEventListener("click", () => {
      if (portalModal) {
        portalModal.style.display = "flex";
      }
      checkAdminLoginState();
    });
  }

  if (closePortalBtn) {
    closePortalBtn.addEventListener("click", () => {
      if (portalModal) portalModal.style.display = "none";
    });
  }

  // Handle Admin Login
  if (portalLoginForm) {
    portalLoginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const user = portalUser.value.trim();
      const pass = portalPass.value.trim();

      if (user === adminCredentials.username && pass === adminCredentials.password) {
        sessionStorage.setItem("zenith_admin_logged_in", "true");
        portalLoginForm.reset();
        checkAdminLoginState();
        showToast("Logged in as Administrator", "success");
      } else {
        showToast("Invalid Admin credentials. Try admin / admin", "danger");
      }
    });
  }

  // Handle Logout
  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem("zenith_admin_logged_in");
      checkAdminLoginState();
      showToast("Logged out of Admin Console", "info");
    });
  }

  // ==========================================
  // 1. CALENDAR EVENT MANAGER
  // ==========================================

  const getStoredCalendar = () => {
    const data = localStorage.getItem("zenith_calendar");
    if (data) {
      return JSON.parse(data);
    } else {
      localStorage.setItem("zenith_calendar", JSON.stringify(schoolData.calendar));
      return schoolData.calendar;
    }
  };

  const saveStoredCalendar = (calendar) => {
    localStorage.setItem("zenith_calendar", JSON.stringify(calendar));
  };

  const renderAdminEventsManager = () => {
    if (!adminEventsList) return;
    const calendarEvents = getStoredCalendar();
    
    if (calendarEvents.length === 0) {
      adminEventsList.innerHTML = `<div style="text-align:center; padding:2rem; color:var(--text-muted);">No calendar events found. Add one above!</div>`;
    } else {
      adminEventsList.innerHTML = calendarEvents.map((evt, idx) => `
        <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-secondary); border:1px solid var(--border-color); padding:1rem; border-radius:var(--radius-sm); margin-bottom:0.75rem;">
          <div style="flex: 1; padding-right: 1rem;">
            <strong style="color:var(--navy);">${evt.title}</strong> &bull; <span style="font-size:0.85rem; color:var(--text-muted); font-weight:600;">${evt.date} (${evt.category})</span>
            <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:0.25rem;">${evt.desc}</p>
            ${evt.image ? `<span style="font-size:0.75rem; color:var(--gold); font-weight:600; display: block; margin-top: 0.25rem;">🖼️ Image Banner Attached</span>` : ''}
          </div>
          <button class="btn delete-event-btn" data-index="${idx}" style="background:var(--ruby-light); color:var(--ruby); padding:0.4rem 0.85rem; font-size:0.8rem; flex-shrink: 0;">
            Delete
          </button>
        </div>
      `).join("");

      adminEventsList.querySelectorAll(".delete-event-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const idx = parseInt(btn.getAttribute("data-index"));
          deleteCalendarEvent(idx);
        });
      });
    }
  };

  const deleteCalendarEvent = (idx) => {
    const calendarEvents = getStoredCalendar();
    if (idx < 0 || idx >= calendarEvents.length) return;
    
    const removed = calendarEvents.splice(idx, 1);
    saveStoredCalendar(calendarEvents);
    renderAdminEventsManager();
    
    if (window.renderCalendarApp) {
      window.renderCalendarApp();
    }
    showToast(`Removed event: ${removed[0].title}`, "info");
  };

  if (addEventForm) {
    addEventForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const dateVal = document.getElementById("evtDate").value.trim();
      const titleVal = document.getElementById("evtTitle").value.trim();
      const categoryVal = document.getElementById("evtCategory").value;
      const descVal = document.getElementById("evtDesc").value.trim();
      const imageFileEl = document.getElementById("evtImage");
      
      const calendarEvents = getStoredCalendar();
      const newEvent = {
        date: dateVal,
        title: titleVal,
        desc: descVal,
        category: categoryVal
      };

      const saveAndRefresh = () => {
        calendarEvents.unshift(newEvent);
        saveStoredCalendar(calendarEvents);
        addEventForm.reset();
        renderAdminEventsManager();
        if (window.renderCalendarApp) window.renderCalendarApp();
        showToast(`Published event: ${titleVal}`, "success");
      };

      if (imageFileEl && imageFileEl.files && imageFileEl.files[0]) {
        const file = imageFileEl.files[0];
        if (file.size > 2 * 1024 * 1024) {
          showToast("Image must be under 2MB.", "danger");
          return;
        }
        const reader = new FileReader();
        reader.onload = function(evt) {
          newEvent.image = evt.target.result;
          saveAndRefresh();
        };
        reader.readAsDataURL(file);
      } else {
        saveAndRefresh();
      }
    });
  }

  // ==========================================
  // 2. GALLERY MANAGER
  // ==========================================

  const getStoredGallery = () => {
    const data = localStorage.getItem("zenith_gallery");
    if (data) {
      return JSON.parse(data);
    } else {
      localStorage.setItem("zenith_gallery", JSON.stringify(schoolData.gallery));
      return schoolData.gallery;
    }
  };

  const saveStoredGallery = (gallery) => {
    localStorage.setItem("zenith_gallery", JSON.stringify(gallery));
  };

  const renderAdminGalleryManager = () => {
    if (!adminGalleryList) return;
    const galleryItems = getStoredGallery();
    
    if (galleryItems.length === 0) {
      adminGalleryList.innerHTML = `<div style="text-align:center; padding:2rem; color:var(--text-muted);">No gallery images found. Add one above!</div>`;
    } else {
      adminGalleryList.innerHTML = galleryItems.map((item, idx) => `
        <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-secondary); border:1px solid var(--border-color); padding:1rem; border-radius:var(--radius-sm); margin-bottom:0.75rem;">
          <div style="display:flex; align-items:center; gap: 1rem; flex: 1; padding-right: 1rem;">
            <img src="${item.image}" style="width:60px; height:45px; object-fit:cover; border-radius:var(--radius-sm); border:1px solid var(--border-color);" alt="">
            <div>
              <strong style="color:var(--navy);">${item.title}</strong>
              <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:0.25rem;">${item.desc}</p>
            </div>
          </div>
          <button class="btn delete-gallery-btn" data-index="${idx}" style="background:var(--ruby-light); color:var(--ruby); padding:0.4rem 0.85rem; font-size:0.8rem; flex-shrink: 0;">
            Delete
          </button>
        </div>
      `).join("");

      adminGalleryList.querySelectorAll(".delete-gallery-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const idx = parseInt(btn.getAttribute("data-index"));
          deleteGalleryImage(idx);
        });
      });
    }
  };

  const deleteGalleryImage = (idx) => {
    const galleryItems = getStoredGallery();
    if (idx < 0 || idx >= galleryItems.length) return;
    
    const removed = galleryItems.splice(idx, 1);
    saveStoredGallery(galleryItems);
    renderAdminGalleryManager();
    
    if (window.renderGalleryApp) {
      window.renderGalleryApp();
    }
    showToast(`Removed photo: ${removed[0].title}`, "info");
  };

  if (addGalleryForm) {
    addGalleryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const titleVal = document.getElementById("galTitle").value.trim();
      const descVal = document.getElementById("galDesc").value.trim();
      const galImageFileEl = document.getElementById("galImage");
      
      const galleryItems = getStoredGallery();

      if (galImageFileEl && galImageFileEl.files && galImageFileEl.files[0]) {
        const file = galImageFileEl.files[0];
        if (file.size > 2 * 1024 * 1024) {
          showToast("Image must be under 2MB.", "danger");
          return;
        }

        const reader = new FileReader();
        reader.onload = function(evt) {
          const newPhoto = {
            image: evt.target.result,
            title: titleVal,
            desc: descVal
          };
          
          galleryItems.push(newPhoto);
          saveStoredGallery(galleryItems);
          
          addGalleryForm.reset();
          renderAdminGalleryManager();
          if (window.renderGalleryApp) window.renderGalleryApp();
          showToast(`Added to gallery: ${titleVal}`, "success");
        };
        reader.readAsDataURL(file);
      } else {
        showToast("Please select an image file.", "danger");
      }
    });
  }

  // ==========================================
  // 3. ANNOUNCEMENT TICKER MANAGER
  // ==========================================

  const getStoredNotices = () => {
    const data = localStorage.getItem("zenith_notices");
    if (data) {
      return JSON.parse(data);
    } else {
      localStorage.setItem("zenith_notices", JSON.stringify(schoolData.notices));
      return schoolData.notices;
    }
  };

  const saveStoredNotices = (notices) => {
    localStorage.setItem("zenith_notices", JSON.stringify(notices));
  };

  const renderAdminTickerManager = () => {
    if (!adminTickerList) return;
    const notices = getStoredNotices();
    
    if (notices.length === 0) {
      adminTickerList.innerHTML = `<div style="text-align:center; padding:2rem; color:var(--text-muted);">No notices active. Add one above!</div>`;
    } else {
      adminTickerList.innerHTML = notices.map((note, idx) => `
        <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-secondary); border:1px solid var(--border-color); padding:1rem; border-radius:var(--radius-sm); margin-bottom:0.75rem;">
          <div style="flex: 1; padding-right: 1rem; font-size: 0.9rem; color:var(--text-primary);">
            ${note}
          </div>
          <button class="btn delete-ticker-btn" data-index="${idx}" style="background:var(--ruby-light); color:var(--ruby); padding:0.4rem 0.85rem; font-size:0.8rem; flex-shrink: 0;">
            Delete
          </button>
        </div>
      `).join("");

      adminTickerList.querySelectorAll(".delete-ticker-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const idx = parseInt(btn.getAttribute("data-index"));
          deleteTickerNotice(idx);
        });
      });
    }
  };

  const deleteTickerNotice = (idx) => {
    const notices = getStoredNotices();
    if (idx < 0 || idx >= notices.length) return;
    
    notices.splice(idx, 1);
    saveStoredNotices(notices);
    renderAdminTickerManager();
    
    if (window.renderTickerApp) {
      window.renderTickerApp();
    }
    showToast("Announcement notice removed.", "info");
  };

  if (addTickerForm) {
    addTickerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const tickText = document.getElementById("tickText").value.trim();
      const notices = getStoredNotices();
      
      notices.unshift(tickText);
      saveStoredNotices(notices);
      
      addTickerForm.reset();
      renderAdminTickerManager();
      if (window.renderTickerApp) window.renderTickerApp();
      showToast("Announcement posted live!", "success");
    });
  }

  // ==========================================
  // 4. STUDENT ACHIEVEMENTS MANAGER
  // ==========================================

  const getStoredAchievements = () => {
    const data = localStorage.getItem("zenith_achievements");
    if (data) {
      return JSON.parse(data);
    } else {
      localStorage.setItem("zenith_achievements", JSON.stringify(schoolData.achievements));
      return schoolData.achievements;
    }
  };

  const saveStoredAchievements = (achievements) => {
    localStorage.setItem("zenith_achievements", JSON.stringify(achievements));
  };

  const renderAdminAchievementsManager = () => {
    if (!adminAchievementsList) return;
    const achievements = getStoredAchievements();
    
    if (achievements.length === 0) {
      adminAchievementsList.innerHTML = `<div style="text-align:center; padding:2rem; color:var(--text-muted);">No achievements found. Add one!</div>`;
    } else {
      adminAchievementsList.innerHTML = achievements.map((ach, idx) => `
        <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-secondary); border:1px solid var(--border-color); padding:1rem; border-radius:var(--radius-sm); margin-bottom:0.75rem;">
          <div style="flex: 1; padding-right: 1rem;">
            <strong style="color:var(--navy);">${ach.name}</strong> &bull; <span style="font-size:0.85rem; color:var(--text-muted); font-weight:600;">${ach.year} (${ach.category})</span>
            <p style="font-size:0.85rem; color:var(--gold); font-weight:700; margin-top:0.25rem;">${ach.achievement}</p>
            <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:0.2rem;">${ach.detail}</p>
          </div>
          <button class="btn delete-achievement-btn" data-index="${idx}" style="background:var(--ruby-light); color:var(--ruby); padding:0.4rem 0.85rem; font-size:0.8rem; flex-shrink: 0;">
            Delete
          </button>
        </div>
      `).join("");

      adminAchievementsList.querySelectorAll(".delete-achievement-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const idx = parseInt(btn.getAttribute("data-index"));
          deleteAchievement(idx);
        });
      });
    }
  };

  const deleteAchievement = (idx) => {
    const achievements = getStoredAchievements();
    if (idx < 0 || idx >= achievements.length) return;
    
    const removed = achievements.splice(idx, 1);
    saveStoredAchievements(achievements);
    renderAdminAchievementsManager();
    
    if (window.renderAchievementsApp) {
      window.renderAchievementsApp();
    }
    showToast(`Removed achievement: ${removed[0].name}`, "info");
  };

  if (addAchievementForm) {
    addAchievementForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const nameVal = document.getElementById("achName").value.trim();
      const catVal = document.getElementById("achCat").value;
      const yearVal = document.getElementById("achYear").value.trim();
      const titleVal = document.getElementById("achTitle").value.trim();
      const detailVal = document.getElementById("achDetail").value.trim();
      
      const achievements = getStoredAchievements();
      const newAch = {
        name: nameVal,
        category: catVal,
        year: yearVal,
        achievement: titleVal,
        detail: detailVal
      };

      achievements.unshift(newAch);
      saveStoredAchievements(achievements);
      
      addAchievementForm.reset();
      renderAdminAchievementsManager();
      
      if (window.renderAchievementsApp) {
        window.renderAchievementsApp();
      }
      showToast(`Published achievement for ${nameVal}`, "success");
    });
  }

  // ==========================================
  // 5. WELCOME POPUP MANAGER
  // ==========================================

  const getStoredWelcomePopup = () => {
    const data = localStorage.getItem("zenith_welcome_popup");
    if (data) {
      return JSON.parse(data);
    } else {
      const defaultConfig = { enabled: true, image: "assets/campus.png" };
      localStorage.setItem("zenith_welcome_popup", JSON.stringify(defaultConfig));
      return defaultConfig;
    }
  };

  const saveStoredWelcomePopup = (config) => {
    localStorage.setItem("zenith_welcome_popup", JSON.stringify(config));
  };

  const renderAdminWelcomeManager = () => {
    const config = getStoredWelcomePopup();
    if (!welcomePopupToggle || !welcomePopupPreview || !welcomePopupStatusText) return;

    // Update form elements
    welcomePopupToggle.checked = config.enabled;
    welcomePopupPreview.setAttribute("src", config.image || "assets/campus.png");
    
    if (config.enabled) {
      welcomePopupStatusText.innerText = "Status: Active (Displays on site load)";
      welcomePopupStatusText.style.color = "var(--gold)";
    } else {
      welcomePopupStatusText.innerText = "Status: Disabled (Hidden)";
      welcomePopupStatusText.style.color = "var(--ruby)";
    }
  };

  if (welcomeSettingsForm) {
    welcomeSettingsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const isEnabled = welcomePopupToggle.checked;
      const fileEl = document.getElementById("welcomePopupFile");
      const config = getStoredWelcomePopup();
      
      config.enabled = isEnabled;

      const saveConfig = () => {
        saveStoredWelcomePopup(config);
        renderAdminWelcomeManager();
        
        // Sync active banner on homepage
        const homePopupImg = document.getElementById("welcomePopupImage");
        if (homePopupImg && config.image) {
          homePopupImg.setAttribute("src", config.image);
        }
        
        showToast("Welcome popup settings saved!", "success");
      };

      if (fileEl && fileEl.files && fileEl.files[0]) {
        const file = fileEl.files[0];
        if (file.size > 2 * 1024 * 1024) {
          showToast("Image must be under 2MB.", "danger");
          return;
        }

        const reader = new FileReader();
        reader.onload = function(evt) {
          config.image = evt.target.result; // Base64
          saveConfig();
          // Reset file input
          fileEl.value = "";
        };
        reader.readAsDataURL(file);
      } else {
        saveConfig();
      }
    });
  }

  // Close modal clicking outside
  window.addEventListener("click", (e) => {
    if (e.target === portalModal) {
      portalModal.style.display = "none";
    }
  });

  // Check state on load
  checkAdminLoginState();
});
