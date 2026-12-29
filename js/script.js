/* ==========================================================================
   Chetan S Metri — Portfolio Interactive Logic (JavaScript + jQuery)
   ========================================================================== */

(function ($, window, document) {
  "use strict";

  const PROJECT_DETAILS = {
    "weather-guard-ai": {
      kicker: "PROJECT 1 · ONGOING DEVELOPMENT",
      title: "Weather Guard AI",
      subtitle: "AI/ML-Based Anomaly Detection and Self-Healing for Automatic Weather Stations",
      summary:
        "An AI/ML-based weather station monitoring system designed to detect abnormal sensor readings and support controlled self-healing. Currently in ongoing development (does not claim production deployment or completed hardware integration).",
      highlights: [
        "Weather sensor monitoring for temperature, pressure, and humidity readings.",
        "Anomaly detection using Isolation Forest and rule-based checks.",
        "Detection of spikes, stuck values, drift, and missing data with data validation.",
        "Interactive dashboard and analytics with alerts and self-healing correction workflow (proposed, approved, and rejected corrections)."
      ],
      tags: [
        "Python",
        "PySpark",
        "SQLite",
        "Streamlit",
        "Plotly",
        "Chart.js",
        "Scikit-learn",
        "Isolation Forest",
        "ESP32",
        "BMP280",
        "DHT11"
      ],
      statusText: "Status: Ongoing development (prototype stage; no production deployment or completed hardware integration claimed).",
      repoUrl: "https://github.com/chetansmetri-21/Weather-Guard-AI"
    },
    "scamshield-ai": {
      kicker: "PROJECT 2 · COMPLETED PROJECT",
      title: "ScamShield AI",
      subtitle: "AI-Powered Scam Screening & Risk Indicator Application",
      summary:
        "A completed FastAPI and Streamlit scam-screening application designed to help review suspicious websites, recruitment offers, messages, emails, and payment requests before acting. Functions as a transparent screening aid rather than an automated fraud verdict.",
      highlights: [
        "Deterministic rule-based risk scoring and evidence-backed reports for URLs, messages, job offers, and .eml emails.",
        "TinyFish Search and Fetch integration for website and job listing evidence gathering.",
        "Offer-letter document screening (text PDF/images), local Tesseract OCR on screenshots, and OpenCV QR code decoding.",
        "Batch URL analysis (up to 10 inputs) with CSV import/export, Plotly risk gauge & trend charts, PDF/JSON downloads, account-scoped SQLite history, opt-in APScheduler watchlist monitoring, and optional Gemini interpretation."
      ],
      tags: [
        "Python",
        "FastAPI",
        "Streamlit",
        "SQLite",
        "Plotly",
        "TinyFish Search & Fetch",
        "OpenCV",
        "Tesseract OCR",
        "ReportLab",
        "APScheduler"
      ],
      statusText: "Status: Completed project.",
      repoUrl: "https://github.com/chetansmetri-cloud/ScamShield-AI"
    },
    studyhub: {
      kicker: "PROJECT 3 · ONGOING DEVELOPMENT",
      title: "StudyHub",
      subtitle: "StudyHub – Student Notes and File Sharing Platform",
      summary:
        "A student-focused platform under ongoing development for uploading, organizing, searching, and sharing academic notes and study materials.",
      highlights: [
        "Student authentication and student profiles.",
        "Notes upload and download workflows.",
        "Previous Year Question Paper (PYQ) repository.",
        "Subject and semester search and filtering, ratings and reporting, and admin dashboard."
      ],
      tags: ["Python", "Flask", "SQLAlchemy", "SQL", "HTML", "CSS", "JavaScript"],
      statusText: "Status: Ongoing development.",
      repoUrl: "https://github.com/chetansmetri-21/studyhub"
    },
    agentbench: {
      kicker: "PROJECT 4 · IMPLEMENTED PLATFORM",
      title: "AgentBench",
      subtitle: "AI Agent Benchmarking & Claim Verification Platform",
      summary:
        "An AI agent benchmarking and reliability platform that runs multiple AI agents on identical real-world tasks and independently verifies whether their answers are correct, evidence-backed, current, and trustworthy.",
      highlights: [
        "Multi-agent execution across shared benchmark tasks with side-by-side agent comparison.",
        "Independent factual claim extraction and verification using Tavily evidence retrieval and evidence ranking.",
        "Multi-dimensional reliability scoring across correctness, evidence quality, freshness, completion, token efficiency, latency, and cost.",
        "Stale-answer temporal drift detection and persistent SQLite benchmark run history."
      ],
      tags: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Recharts",
        "FastAPI",
        "Python",
        "SQLite",
        "Bifrost",
        "Ollama",
        "Tavily"
      ],
      statusText: "Status: Implemented platform (local FastAPI backend + Next.js production frontend build).",
      repoUrl: "https://github.com/chetansmetri-21/AgentBench"
    },
    "jarvis-assistant": {
      kicker: "PROJECT 5 · ACADEMIC / UNDER DEVELOPMENT",
      title: "JARVIS – AI Personal Assistant",
      subtitle: "Browser-Based Conversational Assistant (College & Exhibition Project)",
      summary:
        "A browser-based conversational assistant built using Python, FastAPI, JavaScript, and SQLite. Maintained as an academic software project supporting local Ollama inference and modular assistant workflows.",
      highlights: [
        "Local AI conversations powered by Ollama (llama3.2:1b) with optional Gemini and OpenAI integrations.",
        "Six specialist modes (General, Academic, Programming, Career, Projects, Productivity) and personal memory.",
        "Persistent SQLite chat history with rename, search, delete, and conversation export.",
        "PDF upload and text extraction (pypdf), DDGS web search with sources, streaming responses, voice input/TTS, calculator, and diagnostics."
      ],
      tags: ["Python", "FastAPI", "HTML", "CSS", "JavaScript", "SQLite", "Ollama", "DDGS", "pypdf"],
      statusText: "Status: Academic / Under Development (academic software project; test integrations before deployment).",
      repoUrl: "https://github.com/chetansmetri-21/JARVIS_AI"
    },
    "svit-college-chatbot": {
      kicker: "PROJECT 6 · STARTER REPO / ACADEMIC CONCEPT",
      title: "SVIT College AI Chatbot",
      subtitle: "College Information Assistant (GitHub Starter Scaffold vs. Discussed Flask Scope)",
      summary:
        "A college information assistant concept intended to make SVIT campus details easier for students to access. Note: the linked GitHub repository currently holds an Expo/React Native TypeScript starter template, separate from the locally discussed Python/Flask/SQLite implementation.",
      highlights: [
        "GitHub Repository (chetansmetri-21/SVIT-Chatbot): Expo (~54.0.35), React Native (0.81.5), Expo Router, and TypeScript starter scaffold (create-expo-app); custom chatbot logic is not yet pushed there.",
        "Locally Discussed Academic Build: Python, Flask, SQLite, HTML, CSS, and JavaScript assistant designed for database-driven responses.",
        "Planned / Discussed Q&A Domains: departments, admissions, fees, placements, internships, examinations, library, hostel, and campus info."
      ],
      tags: [
        "Expo (GitHub Repo)",
        "React Native",
        "TypeScript",
        "Expo Router",
        "Python / Flask (Discussed)",
        "SQLite (Discussed)"
      ],
      statusText: "Status: GitHub repo contains an Expo starter template; custom SVIT chatbot features are discussed/in progress.",
      repoUrl: "https://github.com/chetansmetri-21/SVIT-Chatbot"
    }
  };

  $(function () {
    const $window = $(window);
    const $document = $(document);
    const $body = $("body");
    const $header = $("#siteHeader");
    const $progressBar = $("#scrollProgressBar");
    const $mobileDrawer = $("#mobileDrawer");
    const $mobileBackdrop = $("#mobileDrawerBackdrop");
    const $mobileToggle = $("#mobileMenuToggle");
    const $modalBackdrop = $("#modalBackdrop");
    const $modalDialog = $("#appModal");

    let lastFocusedBeforeModal = null;

    const currentPage = $body.data("page") || "home";

    /* ----------------------------------------------------------------------
       1. Scroll Progress, Sticky Header State & Scroll-Spy Navigation
       ---------------------------------------------------------------------- */
    const sectionIds = [
      "home",
      "about",
      "education",
      "skills",
      "projects",
      "internship",
      "achievements",
      "resume",
      "contact"
    ];

    function updateScrollUI() {
      const scrollTop = $window.scrollTop();
      const docHeight = $document.height() - $window.height();
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      $progressBar.css("width", progress.toFixed(2) + "%");
      $header.toggleClass("scrolled", scrollTop > 18);

      if (currentPage !== "home") {
        $(".nav-link, .mobile-nav-link").removeClass("active");
        $('.nav-link[data-page="' + currentPage + '"]').addClass("active");
        $('.mobile-nav-link[data-page="' + currentPage + '"]').addClass("active");
        return;
      }

      // Determine active section on home page
      const offsetMarker = scrollTop + ($header.outerHeight() || 74) + 90;
      let currentSection = "home";

      for (let i = 0; i < sectionIds.length; i++) {
        const $sec = $("#" + sectionIds[i]);
        if ($sec.length && $sec.offset().top <= offsetMarker) {
          currentSection = sectionIds[i];
        }
      }

      // Ensure bottom of page activates contact
      if (scrollTop + $window.height() >= $document.height() - 24) {
        currentSection = "contact";
      }

      $(".nav-link, .mobile-nav-link").removeClass("active");
      $('.nav-link[data-section="' + currentSection + '"]').addClass("active");
      $('.mobile-nav-link[data-section="' + currentSection + '"]').addClass("active");
    }

    $window.on("scroll resize", updateScrollUI);
    updateScrollUI();

    /* ----------------------------------------------------------------------
       2. Smooth Scrolling for Anchor Links & Back-to-Top
       ---------------------------------------------------------------------- */
    function scrollToTarget(targetSelector) {
      const $target = $(targetSelector);
      if (!$target.length) return;

      const headerHeight = $header.outerHeight() || 74;
      const top = Math.max(0, $target.offset().top - headerHeight + 2);

      $("html, body")
        .stop(true)
        .animate({ scrollTop: top }, 480, function () {
          revealVisibleItems();
          updateScrollUI();
        });
    }

    $(document).on("click", 'a[href^="#"], a[href^="index.html"]', function (e) {
      const href = $(this).attr("href");
      if (!href || href === "#") return;

      if (currentPage === "home" && href === "index.html") {
        e.preventDefault();
        closeMobileDrawer();
        $("html, body").stop(true).animate({ scrollTop: 0 }, 480);
        return;
      }

      let hashPart = "";
      if (href.indexOf("#") === 0) {
        hashPart = href;
      } else if (currentPage === "home" && href.indexOf("index.html#") === 0) {
        hashPart = href.slice("index.html".length);
      }

      if (!hashPart) return;

      const $target = $(hashPart);
      if ($target.length) {
        e.preventDefault();
        const drawerWasOpen = $mobileDrawer.hasClass("open");
        closeMobileDrawer();

        if (drawerWasOpen) {
          requestAnimationFrame(function () {
            scrollToTarget(hashPart);
          });
        } else {
          scrollToTarget(hashPart);
        }

        if ($(this).hasClass("js-focus-project")) {
          const projectId = $(this).data("project-id");
          const $card = $("#" + projectId);
          if ($card.length) {
            $('.filter-btn[data-project-filter="all"]').trigger("click");
            $card.addClass("project-highlight-flash");
            setTimeout(function () {
              $card.removeClass("project-highlight-flash");
            }, 1500);
          }
        }
      }
    });

    $("#backToTopBtn").on("click", function () {
      $("html, body").stop(true).animate({ scrollTop: 0 }, 520);
    });

    /* ----------------------------------------------------------------------
       3. Mobile Navigation Drawer
       ---------------------------------------------------------------------- */
    function openMobileDrawer() {
      $mobileBackdrop.prop("hidden", false);
      $mobileDrawer.addClass("open").attr("aria-hidden", "false");
      $mobileToggle.attr("aria-expanded", "true");
      $body.addClass("drawer-open");
      $("#mobileMenuClose").trigger("focus");
    }

    function closeMobileDrawer() {
      if (!$mobileDrawer.hasClass("open")) return;
      $mobileDrawer.removeClass("open").attr("aria-hidden", "true");
      $mobileBackdrop.prop("hidden", true);
      $mobileToggle.attr("aria-expanded", "false");
      $body.removeClass("drawer-open");
    }

    $mobileToggle.on("click", function () {
      if ($mobileDrawer.hasClass("open")) {
        closeMobileDrawer();
      } else {
        openMobileDrawer();
      }
    });

    $("#mobileMenuClose, #mobileDrawerBackdrop").on("click", closeMobileDrawer);

    /* ----------------------------------------------------------------------
       4. Hero Telemetry Card Interactive Tabs
       ---------------------------------------------------------------------- */
    $(".window-tab").on("click", function () {
      const tabKey = $(this).data("hero-tab");
      $(".window-tab").removeClass("active").attr("aria-selected", "false");
      $(this).addClass("active").attr("aria-selected", "true");

      if (tabKey === "overview") {
        $("#heroTabProjects").prop("hidden", true).removeClass("active");
        $("#heroTabOverview").prop("hidden", false).addClass("active");
      } else {
        $("#heroTabOverview").prop("hidden", true).removeClass("active");
        $("#heroTabProjects").prop("hidden", false).addClass("active");
      }
    });

    /* ----------------------------------------------------------------------
       5. Scroll Reveal Animations & CGPA Meter
       ---------------------------------------------------------------------- */
    const $revealItems = $(".reveal-item");

    function revealElement($el) {
      const delay = parseInt($el.data("delay"), 10) || 0;
      setTimeout(function () {
        $el.addClass("is-visible");
      }, delay);
    }

    function animateCgpaBar() {
      const $bar = $("#cgpaProgressFill");
      if (!$bar.length) return;
      const target = $bar.data("target-width") || 82.9;
      $bar.css("width", target + "%");
    }

    function revealVisibleItems() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      $revealItems.each(function () {
        if ($(this).hasClass("is-visible")) return;
        const rect = this.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          revealElement($(this));
          if ($(this).find("#cgpaProgressFill").length) {
            animateCgpaBar();
          }
        }
      });
    }

    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const $el = $(entry.target);
              revealElement($el);
              if ($el.find("#cgpaProgressFill").length) {
                animateCgpaBar();
              }
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.04, rootMargin: "0px 0px -10px 0px" }
      );

      $revealItems.each(function () {
        revealObserver.observe(this);
      });

      $window.on("scroll resize", revealVisibleItems);
      revealVisibleItems();
    } else {
      $revealItems.addClass("is-visible");
      animateCgpaBar();
    }

    /* ----------------------------------------------------------------------
       6. Card Hover Spotlight Coordinates
       ---------------------------------------------------------------------- */
    $(".glass-card").on("mousemove", function (e) {
      const rect = this.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      this.style.setProperty("--mx", x.toFixed(1) + "%");
      this.style.setProperty("--my", y.toFixed(1) + "%");
    });

    /* ----------------------------------------------------------------------
       7. Technical Skills & Project Category Filtering (jQuery)
       ---------------------------------------------------------------------- */
    $("[data-skill-filter]").on("click", function () {
      const filter = $(this).data("skill-filter");
      $("[data-skill-filter]").removeClass("active");
      $(this).addClass("active");

      $(".skill-card").each(function () {
        const categories = String($(this).data("skill-category") || "").split(" ");
        const shouldShow = filter === "all" || categories.indexOf(filter) !== -1;
        $(this).toggleClass("is-filtered-out", !shouldShow);
      });
    });

    $("[data-project-filter]").on("click", function () {
      const filter = $(this).data("project-filter");
      $("[data-project-filter]").removeClass("active");
      $(this).addClass("active");

      $(".project-card").each(function () {
        const categories = String($(this).data("project-category") || "").split(" ");
        const shouldShow = filter === "all" || categories.indexOf(filter) !== -1;
        $(this).toggleClass("is-filtered-out", !shouldShow);
      });
    });

    $("[data-biodata-filter]").on("click", function () {
      const filter = $(this).data("biodata-filter");
      $("[data-biodata-filter]").removeClass("active");
      $(this).addClass("active");

      $(".biodata-block").each(function () {
        const group = $(this).data("biodata-group");
        const shouldShow = filter === "all" || group === filter;
        $(this).toggleClass("is-filtered-out", !shouldShow);
      });
    });

    $(".js-print-page").on("click", function () {
      window.print();
    });

    /* ----------------------------------------------------------------------
       8. Accessible Modal & Toast System (Project Overviews & Placeholders)
       ---------------------------------------------------------------------- */
    function openModal(options) {
      lastFocusedBeforeModal = document.activeElement;
      $("#modalKicker").text(options.kicker || "DETAILS");
      $("#modalTitle").text(options.title || "");
      $("#modalBody").empty().append(options.bodyNodes);

      $modalBackdrop.prop("hidden", false);
      $body.addClass("modal-open");
      $modalDialog.trigger("focus");
    }

    function closeModal() {
      if ($modalBackdrop.prop("hidden")) return;
      $modalBackdrop.prop("hidden", true);
      $body.removeClass("modal-open");
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
        lastFocusedBeforeModal.focus();
      }
    }

    $("#modalCloseBtn, #modalConfirmBtn").on("click", closeModal);

    $modalBackdrop.on("click", function (e) {
      if (e.target === this) {
        closeModal();
      }
    });

    $document.on("keydown", function (e) {
      if (e.key === "Escape") {
        closeModal();
        closeMobileDrawer();
      }
    });

    function showToast(message) {
      const $toast = $('<div class="toast-item" role="status"></div>').text(message);
      $("#toastRegion").append($toast);
      setTimeout(function () {
        $toast.fadeOut(280, function () {
          $(this).remove();
        });
      }, 3600);
    }

    // Project detail modal trigger
    $(".js-project-details").on("click", function () {
      const key = $(this).data("project-key");
      const data = PROJECT_DETAILS[key];
      if (!data) return;

      const $wrapper = $("<div></div>");
      $wrapper.append($("<p><strong></strong></p>").find("strong").text(data.subtitle).end());
      $wrapper.append($("<p></p>").text(data.summary));

      const $metaBox = $('<div class="modal-meta-box"></div>');
      $metaBox.append($("<strong>Core Focus &amp; Scope</strong>"));
      const $list = $("<ul></ul>");
      data.highlights.forEach(function (item) {
        $list.append($("<li></li>").text(item));
      });
      $metaBox.append($list);
      $wrapper.append($metaBox);

      if (data.tags && data.tags.length) {
        const $tagsRow = $('<div class="project-tags"></div>');
        data.tags.forEach(function (tag) {
          $tagsRow.append($("<span></span>").text(tag));
        });
        $wrapper.append($tagsRow);
      }

      $wrapper.append($('<p class="form-note"></p>').text(data.statusText));

      if (data.repoUrl) {
        const $repoAction = $("<div></div>").append(
          $('<a target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary"></a>')
            .attr("href", data.repoUrl)
            .text("Open Verified GitHub Repository")
        );
        $wrapper.append($repoAction);
      } else {
        $wrapper.append($('<p class="form-note"></p>').text("Repository Coming Soon — no public repository linked yet."));
      }

      openModal({
        kicker: data.kicker,
        title: data.title,
        bodyNodes: $wrapper.children()
      });
    });

    // View Resume preview modal
    $(".js-view-resume").on("click", function () {
      const $wrapper = $("<div></div>");
      $wrapper.append(
        $("<p></p>").html(
          "<strong>Chetan S Metri</strong> &middot; Bengaluru, Karnataka, India<br/>Email: chetansmetri21@gmail.com &middot; GitHub: github.com/chetansmetri-21 &middot; LinkedIn: linkedin.com/in/chetan-s-metri-6176a5335"
        )
      );

      const $eduBox = $('<div class="modal-meta-box"></div>');
      $eduBox.append($("<strong>Education</strong>"));
      $eduBox.append(
        $("<p></p>")
          .css("margin-top", "6px")
          .text(
            "B.E. Computer Science and Engineering — Sai Vidya Institute of Technology (VTU) | Graduation: 2028 | Current CGPA: 8.29/10"
          )
      );
      $wrapper.append($eduBox);

      const $internBox = $('<div class="modal-meta-box"></div>');
      $internBox.append($("<strong>Internship Experience (Completed)</strong>"));
      $internBox.append(
        $("<p></p>")
          .css("margin-top", "6px")
          .text(
            "AI & Data Engineering Intern — Bharat Electronics Limited (BEL), Bengaluru (23 September 2026 – 22 October 2026). Docker-based local data lakehouse prototype (Bronze-Silver-Gold), CSV & JSONL pipelines, PySpark, data validation, Dash/Plotly analytics, Isolation Forest anomaly detection."
          )
      );
      $wrapper.append($internBox);

      const $skillsBox = $('<div class="modal-meta-box"></div>');
      $skillsBox.append($("<strong>Technical Skills</strong>"));
      $skillsBox.append(
        $("<p></p>")
          .css("margin-top", "6px")
          .text(
            "Python, Java, C, C++, JavaScript, TypeScript, SQL | HTML, CSS, React, Flask | SQLite, MySQL | DSA, OOP, DBMS, Operating Systems, Computer Networks | Git, GitHub, Docker, Arduino | Machine Learning, PySpark, Isolation Forest, Data Engineering, Data Lakehouse concepts."
          )
      );
      $wrapper.append($skillsBox);

      const $achBox = $('<div class="modal-meta-box"></div>');
      $achBox.append($("<strong>Achievements</strong>"));
      const $achList = $("<ul></ul>");
      [
        "First Prize – Hardware Hackathon (Smart Waste Segregation System using Arduino and sensors)",
        "Google Cloud Skill Sprint 2026 (Rank #22, 12 badges, received headphones)",
        "SahaayaAI – Shortlisted at HackGlobal 2026",
        "Google Student Ambassador 2026"
      ].forEach(function (item) {
        $achList.append($("<li></li>").text(item));
      });
      $achBox.append($achList);
      $wrapper.append($achBox);

      const $printAction = $("<div></div>").append(
        $('<button type="button" class="btn btn-sm btn-secondary"></button>')
          .text("Print / Save Summary as PDF")
          .on("click", function () {
            closeModal();
            setTimeout(function () {
              window.print();
            }, 120);
          })
      );
      $wrapper.append($printAction);

      openModal({
        kicker: "VERIFIED PROFILE SUMMARY",
        title: "Chetan S Metri — Resume View",
        bodyNodes: $wrapper.children()
      });
    });

    /* ----------------------------------------------------------------------
       9. Contact Form Client-Side Validation (jQuery)
       ---------------------------------------------------------------------- */
    const $form = $("#contactForm");
    const $nameInput = $("#contactName");
    const $emailInput = $("#contactEmail");
    const $subjectInput = $("#contactSubject");
    const $messageInput = $("#contactMessage");
    const $charCount = $("#charCount");
    const $successBanner = $("#formSuccessBanner");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setFieldState($input, errorId, errorMsg) {
      const $group = $input.closest(".form-group");
      const $errorEl = $("#" + errorId);

      if (errorMsg) {
        $group.removeClass("is-valid").addClass("has-error");
        $input.attr("aria-invalid", "true");
        $errorEl.text(errorMsg);
        return false;
      }

      $group.removeClass("has-error").addClass("is-valid");
      $input.attr("aria-invalid", "false");
      $errorEl.text("");
      return true;
    }

    function validateName() {
      const val = $.trim($nameInput.val());
      if (!val) {
        return setFieldState($nameInput, "contactNameError", "Please enter your full name.");
      }
      if (val.length < 2) {
        return setFieldState($nameInput, "contactNameError", "Name must be at least 2 characters.");
      }
      return setFieldState($nameInput, "contactNameError", "");
    }

    function validateEmail() {
      const val = $.trim($emailInput.val());
      if (!val) {
        return setFieldState($emailInput, "contactEmailError", "Please enter your email address.");
      }
      if (!emailRegex.test(val)) {
        return setFieldState($emailInput, "contactEmailError", "Please enter a valid email address (e.g. name@domain.com).");
      }
      return setFieldState($emailInput, "contactEmailError", "");
    }

    function validateSubject() {
      const val = $.trim($subjectInput.val());
      if (!val) {
        return setFieldState($subjectInput, "contactSubjectError", "Please provide a brief subject.");
      }
      if (val.length < 3) {
        return setFieldState($subjectInput, "contactSubjectError", "Subject must be at least 3 characters.");
      }
      return setFieldState($subjectInput, "contactSubjectError", "");
    }

    function validateMessage() {
      const val = $.trim($messageInput.val());
      if (!val) {
        return setFieldState($messageInput, "contactMessageError", "Please enter a message.");
      }
      if (val.length < 10) {
        return setFieldState($messageInput, "contactMessageError", "Message must be at least 10 characters.");
      }
      return setFieldState($messageInput, "contactMessageError", "");
    }

    $nameInput.on("blur", validateName);
    $emailInput.on("blur", validateEmail);
    $subjectInput.on("blur", validateSubject);
    $messageInput.on("blur", validateMessage);

    $nameInput.on("input", function () {
      if ($(this).closest(".form-group").hasClass("has-error")) validateName();
    });
    $emailInput.on("input", function () {
      if ($(this).closest(".form-group").hasClass("has-error")) validateEmail();
    });
    $subjectInput.on("input", function () {
      if ($(this).closest(".form-group").hasClass("has-error")) validateSubject();
    });
    $messageInput.on("input", function () {
      const len = $(this).val().length;
      $charCount.text(len + " / 1000");
      if ($(this).closest(".form-group").hasClass("has-error")) validateMessage();
    });

    $form.on("submit", function (e) {
      e.preventDefault();

      const okName = validateName();
      const okEmail = validateEmail();
      const okSubject = validateSubject();
      const okMessage = validateMessage();

      if (!(okName && okEmail && okSubject && okMessage)) {
        const $firstError = $form.find(".form-group.has-error input, .form-group.has-error textarea").first();
        if ($firstError.length) {
          $firstError.trigger("focus");
        }
        showToast("Please correct the highlighted form fields before sending.");
        return;
      }

      const senderName = $.trim($nameInput.val());
      const senderEmail = $.trim($emailInput.val());
      const subjectText = $.trim($subjectInput.val());
      const bodyText = $.trim($messageInput.val());

      const formattedDraft =
        "From: " +
        senderName +
        " (" +
        senderEmail +
        ")\nSubject: " +
        subjectText +
        "\n\n" +
        bodyText;

      const mailtoHref =
        "mailto:chetansmetri21@gmail.com?subject=" +
        encodeURIComponent("[Portfolio Contact] " + subjectText) +
        "&body=" +
        encodeURIComponent(formattedDraft);

      $("#openMailtoBtn").attr("href", mailtoHref);
      $("#copyDraftBtn").data("draft-text", formattedDraft);

      $("#formSuccessSummary").text(
        "All fields from " +
          senderName +
          " (" +
          senderEmail +
          ") passed client-side validation. Because no backend email server is configured on this static site, no email was transmitted automatically — use Open Email Draft to send directly to chetansmetri21@gmail.com or copy your message."
      );

      $form.hide();
      $successBanner.prop("hidden", false);
      showToast("Form validated locally. Email draft ready.");
    });

    $("#copyDraftBtn").on("click", function () {
      const draft = $(this).data("draft-text") || "";
      if (!draft) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(draft)
          .then(function () {
            showToast("Message draft copied to clipboard.");
          })
          .catch(function () {
            showToast("Unable to access clipboard automatically; use Open Email Draft.");
          });
      } else {
        showToast("Clipboard unavailable; use Open Email Draft instead.");
      }
    });

    $("#resetContactFormBtn").on("click", function () {
      $form[0].reset();
      $charCount.text("0 / 1000");
      $form.find(".form-group").removeClass("has-error is-valid");
      $form.find("input, textarea").attr("aria-invalid", "false");
      $form.find(".field-error").text("");
      $successBanner.prop("hidden", true);
      $form.show();
      $nameInput.trigger("focus");
    });
  });
})(jQuery, window, document);
