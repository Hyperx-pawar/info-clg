// Zenith School & Junior College - Core App Controller

document.addEventListener("DOMContentLoaded", () => {
  // Theme Toggle Engine
  const initThemeToggle = () => {
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const themeSunIcon = document.getElementById("themeSunIcon");
    const themeMoonIcon = document.getElementById("themeMoonIcon");
    const htmlEl = document.documentElement;

    const setTheme = (theme) => {
      if (theme === "dark") {
        htmlEl.setAttribute("data-theme", "dark");
        themeSunIcon.style.display = "none";
        themeMoonIcon.style.display = "block";
      } else {
        htmlEl.setAttribute("data-theme", "light");
        themeSunIcon.style.display = "block";
        themeMoonIcon.style.display = "none";
      }
      localStorage.setItem("zenith_theme", theme);
    };

    // Load initial theme
    const savedTheme = localStorage.getItem("zenith_theme") || "light";
    setTheme(savedTheme);

    // Bind click
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener("click", () => {
        const currentTheme = htmlEl.getAttribute("data-theme") || "light";
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
      });
    }
  };

  initThemeToggle();

  // Navigation tabs switching router
  const navLinks = document.querySelectorAll(".header .nav-link:not(.portal-nav-btn)");
  const sections = document.querySelectorAll(".school-section");
  const footerLinks = document.querySelectorAll(".footer-nav-link");

  const switchTab = (targetId) => {
    // Hide all sections, deactivate all links
    sections.forEach(sec => sec.classList.remove("active"));
    navLinks.forEach(link => link.classList.remove("active"));
    
    // Show target section
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.classList.add("active");
    }

    // Activate corresponding header link
    navLinks.forEach(link => {
      if (link.getAttribute("data-target") === targetId) {
        link.classList.add("active");
      }
    });

    window.scrollTo(0, 0);
  };

  // Bind Header Links
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      const target = link.getAttribute("data-target");
      switchTab(target);
    });
  });

  // Bind Footer Links
  footerLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.getAttribute("data-target");
      switchTab(target);
    });
  });

  // Bind Inline Nav triggers (Buttons on pages)
  document.querySelectorAll(".nav-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-target");
      switchTab(target);
    });
  });

  // Helper to get stored notices
  const getStoredNotices = () => {
    const data = localStorage.getItem("zenith_notices");
    if (data) {
      return JSON.parse(data);
    } else {
      localStorage.setItem("zenith_notices", JSON.stringify(schoolData.notices));
      return schoolData.notices;
    }
  };

  // Announcement notices ticker builder
  const buildAnnouncementTicker = () => {
    const tickerScroll = document.getElementById("tickerScroll");
    if (!tickerScroll) return;
    const notices = getStoredNotices();
    if (notices.length === 0) {
      tickerScroll.innerHTML = `<span class="ticker-item">Welcome to Zenith International School & Junior College!</span>`;
      return;
    }
    // Duplicate notice elements to guarantee infinite loop layout spacing
    const doubleNotices = [...notices, ...notices];
    tickerScroll.innerHTML = doubleNotices.map(note => `
      <span class="ticker-item">${note}</span>
    `).join("");
  };

  // Expose to window for admin console trigger
  window.renderTickerApp = buildAnnouncementTicker;

  // Hero Image Slider
  let currentSlideIdx = 0;
  let slideTimer = null;
  const slides = document.querySelectorAll("#heroSlider .hero-slide");
  const dots = document.querySelectorAll("#heroSlider .slider-dot");

  const setSlide = (idx) => {
    slides.forEach(s => s.classList.remove("active"));
    dots.forEach(d => d.classList.remove("active"));
    
    slides[idx].classList.add("active");
    dots[idx].classList.add("active");
    currentSlideIdx = idx;
  };

  const nextSlide = () => {
    let next = currentSlideIdx + 1;
    if (next >= slides.length) next = 0;
    setSlide(next);
  };

  const startSlideShow = () => {
    slideTimer = setInterval(nextSlide, 5000);
  };

  const resetSlideShow = () => {
    clearInterval(slideTimer);
    startSlideShow();
  };

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.getAttribute("data-index"));
      setSlide(idx);
      resetSlideShow();
    });
  });

  // Sports & Athletics Render
  const renderSports = () => {
    const sportsGrid = document.getElementById("sportsGrid");
    sportsGrid.innerHTML = schoolData.sports.list.map(s => `
      <div class="sport-box">
        <div class="sport-icon-row">
          <span class="sport-emoji">${s.icon}</span>
          <span class="sport-name">${s.name}</span>
        </div>
        <p class="sport-desc" style="margin-top:0.4rem; color:var(--text-secondary);"><strong>Facility:</strong> ${s.facility}</p>
        <p class="sport-desc" style="margin-top:0.25rem;"><strong>Coaching:</strong> ${s.coaching}</p>
      </div>
    `).join("");
  };

  // Achievements Render
  const renderAchievements = () => {
    const achievementsList = document.getElementById("achievementsList");
    // Show top 3 on homepage
    const topAchievements = schoolData.achievements.slice(0, 3);
    achievementsList.innerHTML = topAchievements.map(ach => `
      <div class="achievement-row">
        <span class="achievement-badge">${ach.category}</span>
        <div class="achievement-details">
          <span class="ach-title">${ach.name} (${ach.year})</span>
          <span class="ach-desc"><strong>${ach.achievement}:</strong> ${ach.detail}</span>
        </div>
      </div>
    `).join("");
  };

  // Helper to get stored calendar events
  const getStoredCalendar = () => {
    const data = localStorage.getItem("zenith_calendar");
    return data ? JSON.parse(data) : schoolData.calendar;
  };

  // Academic & Events Calendar Render
  const renderCalendar = () => {
    const calendarTimeline = document.getElementById("calendarTimeline");
    const calendarEvents = getStoredCalendar();
    // Show top 4 upcoming
    const topEvents = calendarEvents.slice(0, 4);
    
    calendarTimeline.innerHTML = topEvents.map(evt => {
      // Split date (e.g., "June 13, 2026")
      const dateParts = evt.date.split(" ");
      const month = dateParts[0].substring(0, 3).toUpperCase();
      const day = dateParts[1].replace(",", "");
      
      const imageHtml = evt.image ? `
        <div class="calendar-img-box">
          <img src="${evt.image}" alt="${evt.title}">
        </div>
      ` : '';
      
      return `
        <div class="calendar-card">
          <div class="calendar-date-box">
            <span class="calendar-day">${day}</span>
            <span class="calendar-month">${month}</span>
          </div>
          <div class="calendar-info-box">
            <div class="calendar-tag-row">
              <span class="calendar-cat cat-${evt.category}">${evt.category}</span>
            </div>
            <h4 class="calendar-card-title">${evt.title}</h4>
            <p class="calendar-card-desc">${evt.desc}</p>
          </div>
          ${imageHtml}
        </div>
      `;
    }).join("");
  };

  // Expose to window for Admin Portal reload trigger
  window.renderCalendarApp = renderCalendar;

  // Science Inventions / Student Projects Render
  const renderExperiments = () => {
    const experimentsShowcase = document.getElementById("experimentsShowcase");
    // Show top 2 on homepage
    const topExp = schoolData.experiments.slice(0, 2);
    
    experimentsShowcase.innerHTML = topExp.map(exp => `
      <div class="experiment-box">
        <div class="experiment-thumb">
          <img src="${exp.image}" alt="${exp.title}">
        </div>
        <div class="experiment-info">
          <span class="exp-cat">${exp.category} Project</span>
          <h4 class="exp-title">${exp.title}</h4>
          <span class="exp-author">By ${exp.studentName} (${exp.grade})</span>
          <p class="exp-desc">${exp.description}</p>
        </div>
      </div>
    `).join("");
  };

  // Academics Classes Tab Engine
  const initAcademicsTabEngine = () => {
    const tabMenu = document.getElementById("academicTabMenu");
    
    // Render Tab Buttons
    tabMenu.innerHTML = schoolData.classes.map((cls, idx) => `
      <button class="academic-tab-btn ${idx === 0 ? 'active' : ''}" data-id="${cls.id}">
        ${cls.title.split("(")[0]}
      </button>
    `).join("");

    // Set Default Active Card
    renderAcademicDetailCard(schoolData.classes[0].id);

    // Bind Button Clicks
    tabMenu.querySelectorAll(".academic-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        tabMenu.querySelectorAll(".academic-tab-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const classId = btn.getAttribute("data-id");
        renderAcademicDetailCard(classId);
      });
    });
  };

  const renderAcademicDetailCard = (id) => {
    const card = schoolData.classes.find(cls => cls.id === id);
    const container = document.getElementById("academicDetailCard");
    if (!card) return;

    // Build Check SVGs
    const checkIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>`;

    let rightColContent = "";
    if (card.streams) {
      // Junior College streams breakdown
      rightColContent = `
        <h4 class="class-list-title">Specialized Science/Commerce Streams</h4>
        <div class="streams-stack">
          ${card.streams.map(str => `
            <div class="stream-item">
              <div class="stream-name">${str.name}</div>
              <div class="stream-details">${str.details}</div>
            </div>
          `).join("")}
        </div>
      `;
    } else {
      // Core Subjects list
      rightColContent = `
        <h4 class="class-list-title">Core Academic Subjects</h4>
        <div class="subjects-grid">
          ${card.subjects.map(sub => `
            <div class="subject-item">
              ${checkIcon}
              ${sub}
            </div>
          `).join("")}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="class-info-left">
        <span class="class-board-lbl">${card.board}</span>
        <h3 class="class-title">${card.title}</h3>
        <p class="class-desc">${card.description}</p>
        
        <div class="class-meta-box">
          <div>
            <span class="class-meta-lbl">Division Term</span>
            <div class="class-meta-val">${card.duration}</div>
          </div>
          <div>
            <span class="class-meta-lbl">Academics Focus</span>
            <div class="class-meta-val">${card.highlight}</div>
          </div>
        </div>
      </div>
      
      <div class="class-info-right">
        ${rightColContent}
      </div>
    `;
  };

  // Labs & Facilities Render
  const renderLabs = () => {
    const labsLayout = document.getElementById("labsLayout");
    
    labsLayout.innerHTML = schoolData.facilities.map(lab => {
      // Find matching student experiments for this laboratory
      const matchingExps = schoolData.experiments.filter(exp => exp.lab === lab.name);
      
      let expListHtml = "";
      if (matchingExps.length > 0) {
        expListHtml = `
          <div class="lab-experiments-box" style="margin-top:1.5rem;">
            <h5 class="lab-exp-title">${lab.experimentsHeading}</h5>
            <ul style="list-style-type:none; font-size:0.88rem; color:var(--text-secondary);">
              ${matchingExps.map(exp => `
                <li style="margin-bottom:0.75rem; border-bottom:1px dashed var(--border-color); padding-bottom:0.5rem;">
                  <strong style="color:var(--navy); font-size:0.95rem;">${exp.title}</strong><br>
                  <span style="font-size:0.75rem; color:var(--text-muted);">Innovators: ${exp.studentName} (${exp.grade})</span><br>
                  ${exp.description}
                </li>
              `).join("")}
            </ul>
          </div>
        `;
      }

      return `
        <div class="lab-card">
          <div class="lab-image-frame">
            <img src="${lab.image}" alt="${lab.name}">
          </div>
          <div class="lab-info-col">
            <h3 class="lab-name">${lab.name}</h3>
            <p class="lab-desc">${lab.description}</p>
            <div class="lab-tools-list">
              ${lab.equipment.map(tool => `<span class="tool-tag">${tool}</span>`).join("")}
            </div>
            ${expListHtml}
          </div>
        </div>
      `;
    }).join("");
  };

  // Helper to get stored achievements
  const getStoredAchievements = () => {
    const data = localStorage.getItem("zenith_achievements");
    if (data) {
      return JSON.parse(data);
    } else {
      localStorage.setItem("zenith_achievements", JSON.stringify(schoolData.achievements));
      return schoolData.achievements;
    }
  };

  // Achievements Tab Page Render (Comprehensive grid)
  const renderFullAchievements = () => {
    const achievementsList = document.getElementById("achievementsList");
    if (!achievementsList) return;
    const achievements = getStoredAchievements();
    
    achievementsList.innerHTML = achievements.map(ach => `
      <div class="achievement-row">
        <span class="achievement-badge">${ach.category}</span>
        <div class="achievement-details">
          <span class="ach-title">${ach.name} (${ach.year})</span>
          <span class="ach-desc"><strong>${ach.achievement}:</strong> ${ach.detail}</span>
        </div>
      </div>
    `).join("");
  };

  // Expose to window for admin console trigger
  window.renderAchievementsApp = renderFullAchievements;

  // Helper to get stored gallery images
  const getStoredGallery = () => {
    const data = localStorage.getItem("zenith_gallery");
    if (data) {
      return JSON.parse(data);
    } else {
      localStorage.setItem("zenith_gallery", JSON.stringify(schoolData.gallery));
      return schoolData.gallery;
    }
  };

  // Gallery Render
  const renderGallery = () => {
    const galleryGrid = document.getElementById("galleryGrid");
    if (!galleryGrid) return;
    const galleryItems = getStoredGallery();
    
    galleryGrid.innerHTML = galleryItems.map(item => `
      <div class="gallery-card" data-src="${item.image}">
        <img src="${item.image}" alt="${item.title}">
        <div class="gallery-card-overlay">
          <span class="gallery-card-title">${item.title}</span>
          <span class="gallery-card-desc">${item.desc}</span>
        </div>
      </div>
    `).join("");

    // Bind click listener for newly created cards
    bindGalleryLightboxClicks();
  };

  // Expose to window for admin console trigger
  window.renderGalleryApp = renderGallery;

  // Bind Lightbox clicks to all gallery cards
  const bindGalleryLightboxClicks = () => {
    const lightboxModal = document.getElementById("lightboxModal");
    const lightboxImage = document.getElementById("lightboxImage");
    if (!lightboxModal || !lightboxImage) return;

    document.querySelectorAll(".gallery-card").forEach(card => {
      card.addEventListener("click", () => {
        const src = card.getAttribute("data-src");
        lightboxImage.setAttribute("src", src);
        lightboxModal.style.display = "flex";
      });
    });
  };

  // Gallery Zoom Lightbox modal close handlers
  const initGalleryLightbox = () => {
    const lightboxModal = document.getElementById("lightboxModal");
    const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
    
    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener("click", () => {
        lightboxModal.style.display = "none";
      });
    }

    if (lightboxModal) {
      lightboxModal.addEventListener("click", (e) => {
        if (e.target === lightboxModal) {
          lightboxModal.style.display = "none";
        }
      });
    }
  };

  // Admissions Inquiry Form Submission
  const initAdmissionsForm = () => {
    const form = document.getElementById("admissionInquiryForm");
    
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const studName = document.getElementById("studName").value.trim();
      const parentName = document.getElementById("parentName").value.trim();
      const parentPhone = document.getElementById("parentPhone").value.trim();
      const parentEmail = document.getElementById("parentEmail").value.trim();
      const gradeApply = document.getElementById("gradeApply").value;
      const message = document.getElementById("inqMsg").value.trim();

      const inquiries = localStorage.getItem("zenith_inquiries") ? JSON.parse(localStorage.getItem("zenith_inquiries")) : [];
      
      const newInq = {
        id: "zen-inq-" + Date.now(),
        studentName: studName,
        parentName: parentName,
        phone: parentPhone,
        email: parentEmail,
        grade: gradeApply,
        message: message,
        date: new Date().toLocaleDateString('en-IN')
      };

      inquiries.unshift(newInq);
      localStorage.setItem("zenith_inquiries", JSON.stringify(inquiries));
      
      // Reset Form
      form.reset();
      
      // Show Success Toast
      const toastContainer = document.getElementById("toastContainer");
      const toast = document.createElement("div");
      toast.className = "toast-notification toast-success";
      toast.innerHTML = `
        <span class="toast-icon">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
        </span>
        <span class="toast-msg">Inquiry Z-9420 submitted. Check mail!</span>
      `;
      toastContainer.appendChild(toast);
      
      setTimeout(() => {
        toast.classList.add("toast-fadeOut");
        toast.addEventListener("animationend", () => {
          toast.remove();
        });
      }, 3000);
    });
  };

  // Welcome Popup modal trigger
  const initWelcomePopup = () => {
    const welcomePopupModal = document.getElementById("welcomePopupModal");
    const welcomePopupImage = document.getElementById("welcomePopupImage");
    const closeWelcomePopupBtn = document.getElementById("closeWelcomePopupBtn");

    if (!welcomePopupModal || !welcomePopupImage) return;

    // Load welcome popup config
    let config = { enabled: true, image: "assets/campus.png" };
    const storedConfig = localStorage.getItem("zenith_welcome_popup");
    if (storedConfig) {
      config = JSON.parse(storedConfig);
    } else {
      localStorage.setItem("zenith_welcome_popup", JSON.stringify(config));
    }

    // Trigger popup if enabled
    if (config.enabled && config.image) {
      welcomePopupImage.setAttribute("src", config.image);
      
      // Delay showing welcome popup slightly (e.g. 800ms) for premium visual intro
      setTimeout(() => {
        welcomePopupModal.style.display = "flex";
      }, 800);
    }

    // Close handlers
    if (closeWelcomePopupBtn) {
      closeWelcomePopupBtn.addEventListener("click", () => {
        welcomePopupModal.style.display = "none";
      });
    }

    welcomePopupModal.addEventListener("click", (e) => {
      if (e.target === welcomePopupModal) {
        welcomePopupModal.style.display = "none";
      }
    });
  };

  // Initialize App Modules
  buildAnnouncementTicker();
  startSlideShow();
  renderSports();
  renderFullAchievements(); // shows all 4 achievements
  renderCalendar();
  renderExperiments();
  initAcademicsTabEngine();
  renderLabs();
  renderGallery();
  initGalleryLightbox();
  initAdmissionsForm();
  initWelcomePopup();
});
