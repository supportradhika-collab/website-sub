(function () {
  "use strict";

  var cfg = window.RADHIKA_CONFIG || {};

  // 1. Hydrate Config-Driven Text & Links
  document.querySelectorAll("[data-cfg]").forEach(function (el) {
    var key = el.getAttribute("data-cfg");
    if (cfg[key]) el.textContent = cfg[key];
  });

  document.querySelectorAll("[data-whatsapp-link]").forEach(function (el) {
    el.setAttribute("href", window.buildWhatsAppUrl());
  });

  document.querySelectorAll("[data-whatsapp-plan]").forEach(function (el) {
    var plan = el.getAttribute("data-whatsapp-plan");
    el.setAttribute(
      "href",
      window.buildWhatsAppUrl(
        "Hello Radhika Trader team, I would like details about the " + plan + " plan."
      )
    );
  });

  document.querySelectorAll("[data-telegram-channel]").forEach(function (el) {
    if (cfg.telegramChannelUrl) el.setAttribute("href", cfg.telegramChannelUrl);
  });

  document.querySelectorAll("[data-telegram-plan]").forEach(function (el) {
    var plan = el.getAttribute("data-telegram-plan");
    var text = plan
      ? "Hello Radhika Ma'am, I would like to join the " +
        plan +
        " plan. Please share the onboarding details."
      : cfg.telegramPlanText;
    el.setAttribute("href", window.buildTelegramPlanUrl(text));
  });

  document.querySelectorAll("[data-social]").forEach(function (el) {
    var net = el.getAttribute("data-social");
    if (cfg.socials && cfg.socials[net]) {
      el.setAttribute("href", cfg.socials[net]);
    }
  });

  document.querySelectorAll("[data-email-link]").forEach(function (el) {
    if (cfg.email) el.setAttribute("href", "mailto:" + cfg.email);
  });

  var yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 2. Multilingual Copy (EN / HI)
  var TRANSLATIONS = {
    en: {
      nav_method: "Methodology",
      nav_cases: "Case Studies",
      nav_calc: "Risk Calculator",
      nav_founder: "Founder",
      nav_plans: "Plans",
      nav_faq: "FAQ",
      btn_telegram: "Telegram",
      btn_whatsapp: "WhatsApp",
      hero_pill: "Structured Index & Equity Learning Desk",
      hero_title: "Trade With Clarity.<br />Protect Capital <em>First.</em>",
      hero_desc:
        "Daily pre-market structure notes on <strong>Nifty 50, Bank Nifty, and Sensex</strong>—paired with defined invalidation levels, risk-reward framing, and direct WhatsApp &amp; Telegram desk guidance.",
      hero_cta_wa: "Chat on WhatsApp",
      hero_cta_tg: "Join Free Telegram",
      hero_cta_book: "Contact Desk",
      metric_1: "Market Structure Study",
      metric_2: "English & Hindi",
      metric_3: "Risk-Reward Discipline",
      metric_4: "WhatsApp & Telegram Desk",
      method_eyebrow: "Our 4-Stage Process",
      method_title: "A Repeatable Framework, <span>Not Guesswork</span>",
      method_sub: "Select any stage below to inspect how daily market notes and educational trade setups are structured before market open.",
      cases_eyebrow: "Archived Case Studies",
      cases_title: "How Notes Are <span>Written &amp; Reviewed</span>",
      cases_sub: "Illustrative historical examples showing structure, invalidation, and risk-reward framing. Past examples are not forecasts.",
      founder_eyebrow: "Meet Your Mentor",
      founder_title: "Trading With <span>Radhika</span>",
      founder_lead: "Nine years of navigating Indian market cycles—built on patience, structured charts, and capital protection.",
      plans_eyebrow: "Membership & Access",
      plans_title: "Start Free. Upgrade Only If You Need <span>Deeper Structure.</span>",
      plans_sub: "Join the free Telegram channel first to evaluate our research style. Connect directly on WhatsApp whenever you want plan guidance.",
      faq_eyebrow: "Questions & Answers",
      faq_title: "Frequently Asked <span>Questions</span>",
      cta_title: "Preparation Beats Prediction. Ready to Learn?",
      cta_sub: "Start in our free community or message the Radhika Trader desk directly on WhatsApp for plan details and schedule."
    },
    hi: {
      nav_method: "प्रक्रिया",
      nav_cases: "उदाहरण",
      nav_calc: "रिस्क कैलकुलेटर",
      nav_founder: "संस्थापक",
      nav_plans: "प्लान्स",
      nav_faq: "सवाल-जवाब",
      btn_telegram: "टेलीग्राम",
      btn_whatsapp: "व्हाट्सएप",
      hero_pill: "स्ट्रक्चर्ड इंडेक्स और इक्विटी लर्निंग डेस्क",
      hero_title: "स्पष्टता के साथ ट्रेड करें।<br />पहले <em>पूंजी सुरक्षित</em> रखें।",
      hero_desc:
        "<strong>निफ्टी 50, बैंक निफ्टी और सेंसेक्स</strong> पर दैनिक प्री-मार्केट स्ट्रक्चर नोट्स—स्पष्ट इनवैलिडेशन लेवल, रिस्क-रिवॉर्ड और सीधे व्हाट्सएप व टेलीग्राम सपोर्ट के साथ।",
      hero_cta_wa: "व्हाट्सएप पर बात करें",
      hero_cta_tg: "फ्री टेलीग्राम से जुड़ें",
      hero_cta_book: "डेस्क से जुड़ें",
      metric_1: "मार्केट स्ट्रक्चर अनुभव",
      metric_2: "अंग्रेजी और हिंदी",
      metric_3: "रिस्क-रिवॉर्ड अनुशासन",
      metric_4: "व्हाट्सएप व टेलीग्राम डेस्क",
      method_eyebrow: "हमारी 4-चरणीय प्रक्रिया",
      method_title: "अनुमान नहीं, <span>दोहराने योग्य ढांचा</span>",
      method_sub: "बाजार खुलने से पहले दैनिक मार्केट नोट्स और शैक्षिक सेटअप कैसे तैयार किए जाते हैं, यह देखने के लिए किसी भी चरण पर क्लिक करें।",
      cases_eyebrow: "संग्रहीत केस स्टडी",
      cases_title: "नोट्स कैसे <span>लिखे और जांचे जाते हैं</span>",
      cases_sub: "चार्ट संरचना और रिस्क-रिवॉर्ड को दर्शाने वाले ऐतिहासिक शैक्षिक उदाहरण। पुराने परिणाम भविष्य की गारंटी नहीं हैं।",
      founder_eyebrow: "मेंटर से मिलें",
      founder_title: "<span>राधिका</span> के साथ ट्रेडिंग सीखें",
      founder_lead: "भारतीय बाजार चक्रों का 9+ वर्षों का अनुभव—धैर्य, स्पष्ट चार्ट और पूंजी सुरक्षा पर आधारित।",
      plans_eyebrow: "सदस्यता और एक्सेस",
      plans_title: "फ्री शुरुआत करें। जरूरत हो तभी <span>अपग्रेड</span> करें।",
      plans_sub: "पहले हमारे फ्री टेलीग्राम चैनल से जुड़ें। किसी भी प्लान की जानकारी के लिए सीधे व्हाट्सएप पर संपर्क करें।",
      faq_eyebrow: "सामान्य प्रश्न",
      faq_title: "अक्सर पूछे जाने वाले <span>सवाल</span>",
      cta_title: "तैयारी हमेशा अनुमान से बेहतर होती है।",
      cta_sub: "फ्री कम्युनिटी से शुरुआत करें या प्लान की जानकारी के लिए सीधे राधिका ट्रेडर व्हाट्सएप डेस्क पर संदेश भेजें।"
    }
  };

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-lang");
      var dict = TRANSLATIONS[lang];
      if (!dict) return;

      document.querySelectorAll(".lang-btn").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });

      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var key = el.getAttribute("data-i18n");
        if (dict[key]) {
          el.innerHTML = dict[key];
        }
      });
    });
  });

  // 3. Interactive Methodology Workbench
  var METHOD_STAGES = [
    {
      kicker: "STAGE 01 · PREPARATION",
      title: "Pre-Market Structure Mapping",
      copy: "Before the 9:15 AM bell, we map higher-timeframe liquidity levels, key swing highs/lows, and institutional reference zones across Nifty 50, Bank Nifty, and Sensex.",
      items: [
        "Previous Day High (PDH), Previous Day Low (PDL), and VWAP anchor zones",
        "Identification of trend vs. range-bound sessions to avoid overtrading",
        "Shared cleanly in English and Hindi notes"
      ],
      rule: "Core Principle: No level is treated as a prediction—levels are reaction zones where price behavior confirms or invalidates the thesis."
    },
    {
      kicker: "STAGE 02 · RISK BOUNDARY",
      title: "Defined Invalidation First",
      copy: "Every setup note begins by identifying the exact level where the market structure breaks. If the invalidation point is too wide for a sensible risk-reward ratio, the setup is skipped.",
      items: [
        "Pre-defined stop-loss level printed alongside every study note",
        "Minimum 1:2 target-to-risk structure filter before sharing",
        "No averaging down into losing positions"
      ],
      rule: "Core Principle: Knowing where you are wrong is more valuable than guessing how far price might run."
    },
    {
      kicker: "STAGE 03 · EXECUTION SIZING",
      title: "Position Sizing & Risk Cap",
      copy: "Consistency comes from keeping losses uniform. Instead of trading fixed lot sizes blindly, quantity is calculated from your capital and stop-loss distance.",
      items: [
        "Keep single-trade risk capped around 1%–1.5% of active capital",
        "Daily drawdown limit to protect mental capital on choppy days",
        "Built-in calculator on this page helps verify lot size before entry"
      ],
      rule: "Core Principle: A small controlled loss is normal business; an oversized loss is a process failure."
    },
    {
      kicker: "STAGE 04 · CONTINUOUS FEEDBACK",
      title: "Post-Market Journal Review",
      copy: "Learning happens after the closing bell. Our community reviews why setups worked, why invalidations triggered, and how emotional discipline held up.",
      items: [
        "End-of-day annotated charts highlighting clean vs. choppy price action",
        "Weekly 1-on-1 journal checks for Elite and Inner Circle members",
        "Honest tracking of stopped-out ideas alongside winning moves"
      ],
      rule: "Core Principle: You cannot improve what you do not log and review objectively."
    }
  ];

  var checkSvg =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>';

  document.querySelectorAll(".method-step-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = parseInt(btn.getAttribute("data-step"), 10);
      var stage = METHOD_STAGES[idx];
      if (!stage) return;

      document.querySelectorAll(".method-step-btn").forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      document.getElementById("methodKicker").textContent = stage.kicker;
      document.getElementById("methodPanelTitle").textContent = stage.title;
      document.getElementById("methodPanelCopy").textContent = stage.copy;
      document.getElementById("methodRuleBox").innerHTML = "<strong>Core Principle:</strong> " + stage.rule.replace("Core Principle: ", "");
      document.getElementById("methodChecklist").innerHTML = stage.items
        .map(function (item) {
          return "<li>" + checkSvg + "<span>" + item + "</span></li>";
        })
        .join("");

      if (window.innerWidth <= 760) {
        var panel = document.getElementById("methodPanel");
        if (panel) {
          panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }
    });
  });

  // 4. Case Studies Filter
  document.querySelectorAll(".filter-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var filter = tab.getAttribute("data-filter");
      document.querySelectorAll(".filter-tab").forEach(function (t) {
        t.classList.toggle("active", t === tab);
      });
      document.querySelectorAll(".case-card").forEach(function (card) {
        var cat = card.getAttribute("data-category");
        card.classList.toggle("hidden", filter !== "all" && cat !== filter);
      });
    });
  });

  // 5. Risk & Position Size Calculator
  function updateCalculator() {
    var capital = parseFloat(document.getElementById("calcCapital").value) || 0;
    var riskPct = parseFloat(document.getElementById("calcRiskPct").value) || 0;
    var slPoints = parseFloat(document.getElementById("calcSlPoints").value) || 1;
    var lotSize = parseInt(document.getElementById("calcLotSize").value, 10) || 1;

    var maxRisk = Math.max(0, capital * (riskPct / 100));
    var maxUnits = slPoints > 0 ? Math.floor(maxRisk / slPoints) : 0;
    var lots = lotSize > 1 ? Math.floor(maxUnits / lotSize) : maxUnits;

    document.getElementById("resMaxRisk").textContent = "₹" + Math.round(maxRisk).toLocaleString("en-IN");
    document.getElementById("resUnits").textContent = maxUnits.toLocaleString("en-IN");
    document.getElementById("resLots").textContent =
      lotSize > 1 ? lots + (lots === 1 ? " Lot" : " Lots") : lots + " Shares";
  }

  ["calcCapital", "calcRiskPct", "calcSlPoints", "calcLotSize"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("input", updateCalculator);
  });
  updateCalculator();

  // 6. FAQ Accordion
  document.querySelectorAll(".faq-trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var item = trigger.closest(".faq-item");
      var willOpen = !item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(function (other) {
        other.classList.remove("open");
        var btn = other.querySelector(".faq-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 7. WhatsApp Inquiry Modal & Legal Modal
  var inquiryModal = document.getElementById("inquiryModal");
  var legalModal = document.getElementById("legalModal");

  function openModal(modal) {
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeAllModals() {
    [inquiryModal, legalModal].forEach(function (m) {
      if (m) {
        m.classList.remove("open");
        m.setAttribute("aria-hidden", "true");
      }
    });
    if (!drawer || !drawer.classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  document.querySelectorAll("[data-open-inquiry]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var plan = btn.getAttribute("data-open-inquiry");
      var select = document.getElementById("inqPlan");
      if (select && plan) select.value = plan;
      openModal(inquiryModal);
    });
  });

  var LEGAL_CONTENT = {
    privacy: {
      title: "Privacy Policy",
      body: "<p><strong>Radhika Trader</strong> respects your privacy. Any details you voluntarily share when messaging us on WhatsApp, Telegram, or email (such as your name, phone number, or preferred language) are used solely to respond to your inquiry and manage community access.</p><p>We do not sell, rent, or distribute member contact details to third-party marketers. You may request removal of your contact details at any time by emailing <strong>" + (cfg.email || "support.radhika@gmail.com") + "</strong>.</p>"
    },
    terms: {
      title: "Terms of Service",
      body: "<p>By accessing <strong>Radhika Trader</strong> or joining our free/paid communities, you acknowledge that all market notes, charts, and case studies are strictly for educational purposes.</p><p>Radhika Trader is not a SEBI-registered investment adviser or research analyst. You are solely responsible for your brokerage execution, position sizing, and financial outcomes. Sharing or reselling private group content is prohibited.</p>"
    },
    refund: {
      title: "Refund Policy",
      body: "<p>We encourage all visitors to explore our free Telegram community and educational resources before enrolling in any paid mentorship or research tier.</p><p>Because digital group access, study materials, and mentorship slots are allocated immediately after confirmation on WhatsApp or Telegram, membership fees are non-refundable once access has been granted.</p>"
    }
  };

  document.querySelectorAll("[data-legal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-legal");
      var data = LEGAL_CONTENT[key];
      if (!data) return;
      document.getElementById("legalModalTitle").textContent = data.title;
      document.getElementById("legalModalBody").innerHTML = data.body;
      openModal(legalModal);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
    btn.addEventListener("click", closeAllModals);
  });

  [inquiryModal, legalModal].forEach(function (backdrop) {
    if (!backdrop) return;
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAllModals();
      if (drawer && drawer.classList.contains("open")) {
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
      }
    }
  });

  var inquiryForm = document.getElementById("inquiryForm");
  var submitTelegramBtn = document.getElementById("submitTelegram");

  function collectInquiryMessage() {
    var name = document.getElementById("inqName").value.trim();
    var plan = document.getElementById("inqPlan").value;
    var lang = document.getElementById("inqLang").value;
    var note = document.getElementById("inqNote").value.trim();
    return (
      "Hello Radhika Ma'am,\n" +
      (name ? "Name: " + name + "\n" : "") +
      "Interested In: " + plan + "\n" +
      "Preferred Language: " + lang +
      (note ? "\nQuestion: " + note : "")
    );
  }

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", function (e) {
      e.preventDefault();
      window.open(
        window.buildWhatsAppUrl(collectInquiryMessage()),
        "_blank",
        "noopener,noreferrer"
      );
      closeAllModals();
    });
  }

  if (submitTelegramBtn) {
    submitTelegramBtn.addEventListener("click", function () {
      window.open(
        window.buildTelegramPlanUrl(collectInquiryMessage()),
        "_blank",
        "noopener,noreferrer"
      );
      closeAllModals();
    });
  }

  // 8. Mobile Drawer
  var drawer = document.getElementById("mobileDrawer");
  var openBtn = document.getElementById("openMobileMenu");
  var closeBtn = document.getElementById("closeMobileMenu");

  if (openBtn && drawer) {
    openBtn.addEventListener("click", function () {
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  }
  if (closeBtn && drawer) {
    closeBtn.addEventListener("click", function () {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    });
  }
  if (drawer) {
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer) {
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
      }
    });
  }
  document.querySelectorAll(".mobile-nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (drawer) {
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
      }
    });
  });
})();
