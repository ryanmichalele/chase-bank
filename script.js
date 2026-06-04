document.addEventListener("DOMContentLoaded", function () {
  var navToggle = document.querySelector(".nav-toggle");
  var primaryNav = document.querySelector(".primary-nav");
  var passwordToggle = document.querySelector(".password-toggle");
  var passwordInput = document.getElementById("passwordInput");
  var mockSignIn = document.getElementById("mockSignIn");
  var mockSignOut = document.getElementById("mockSignOut");
  var dashboardApp = document.getElementById("dashboardApp");
  var publicHeader = document.querySelector(".site-header");
  var publicMain = document.getElementById("main");
  var publicFooter = document.querySelector(".site-footer");
  var dots = document.querySelectorAll(".slide-dot");
  var dropdownItems = document.querySelectorAll(".has-dropdown");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  if (passwordToggle && passwordInput) {
    passwordToggle.addEventListener("click", function () {
      var showPassword = passwordInput.type === "password";
      passwordInput.type = showPassword ? "text" : "password";
      passwordToggle.textContent = showPassword ? "Hide" : "Show";
    });
  }

  function showDashboard() {
    if (publicHeader) publicHeader.hidden = true;
    if (publicMain) publicMain.hidden = true;
    if (publicFooter) publicFooter.hidden = true;
    if (dashboardApp) dashboardApp.hidden = false;
    window.scrollTo(0, 0);
  }

  function showPublicHome() {
    if (dashboardApp) dashboardApp.hidden = true;
    if (publicHeader) publicHeader.hidden = false;
    if (publicMain) publicMain.hidden = false;
    if (publicFooter) publicFooter.hidden = false;
    window.scrollTo(0, 0);
  }

  if (mockSignIn) {
    mockSignIn.addEventListener("click", function () {
      showDashboard();
    });
  }

  if (mockSignOut) {
    mockSignOut.addEventListener("click", function () {
      showPublicHome();
    });
  }

  if (window.location.hash === "#dashboard") {
    showDashboard();
  }

  function closeDropdowns(except) {
    dropdownItems.forEach(function (item) {
      if (item !== except) {
        item.classList.remove("open");
        var trigger = item.querySelector(".nav-trigger, .utility-trigger");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      }
    });
  }

  dropdownItems.forEach(function (item) {
    var trigger = item.querySelector(".nav-trigger, .utility-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", function (event) {
      event.stopPropagation();
      var willOpen = !item.classList.contains("open");
      closeDropdowns(item);
      item.classList.toggle("open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".has-dropdown")) {
      closeDropdowns();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeDropdowns();
      if (primaryNav && navToggle && primaryNav.classList.contains("open")) {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    }
  });

  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      dots.forEach(function (item) {
        item.classList.remove("active");
      });
      dot.classList.add("active");
    });
  });

  /* ============================================================
     OPEN ACCOUNT APPLICATION
  ============================================================ */
  var openAccountBtn  = document.getElementById("openAccountBtn");
  var openAccountBtn2 = document.getElementById("openAccountBtn2");
  var openAccountApp  = document.getElementById("openAccountApp");
  var oaClose         = document.getElementById("oaClose");
  var oaBack          = document.getElementById("oaBack");
  var oaNext          = document.getElementById("oaNext");
  var oaNav           = document.getElementById("oaNav");
  var oaProgressLabel = document.getElementById("oaProgressLabel");
  var oaProgressFill  = document.getElementById("oaProgressFill");
  var oaStepsIndicator = document.getElementById("oaStepsIndicator");
  var oaProgressWrap  = document.getElementById("oaProgressWrap");
  var oaGoToDashboard = document.getElementById("oaGoToDashboard");
  var oaGoHome        = document.getElementById("oaGoHome");

  var OA_TOTAL_STEPS = 7;
  var oaCurrentStep  = 1;

  function showOpenAccountForm() {
    if (publicHeader)  publicHeader.hidden  = true;
    if (publicMain)    publicMain.hidden    = true;
    if (publicFooter)  publicFooter.hidden  = true;
    if (dashboardApp)  dashboardApp.hidden  = true;
    openAccountApp.hidden = false;
    oaCurrentStep = 1;
    oaRenderStep(1);
    window.scrollTo(0, 0);
  }

  function hideOpenAccountForm() {
    openAccountApp.hidden = true;
    if (publicHeader)  publicHeader.hidden  = false;
    if (publicMain)    publicMain.hidden    = false;
    if (publicFooter)  publicFooter.hidden  = false;
    window.scrollTo(0, 0);
  }

  function oaRenderStep(step) {
    // Show/hide all steps
    for (var s = 1; s <= OA_TOTAL_STEPS; s++) {
      var el = document.getElementById("oa-step-" + s);
      if (el) el.hidden = (s !== step);
    }
    var successEl = document.getElementById("oa-success");
    if (successEl) successEl.hidden = true;

    // Progress
    var pct = Math.round(((step - 1) / OA_TOTAL_STEPS) * 100);
    if (oaProgressFill) oaProgressFill.style.width = pct + "%";
    if (oaProgressLabel) oaProgressLabel.textContent = "Step " + step + " of " + OA_TOTAL_STEPS;

    // Step dots
    if (oaStepsIndicator) {
      oaStepsIndicator.innerHTML = "";
      for (var d = 1; d <= OA_TOTAL_STEPS; d++) {
        var dot = document.createElement("div");
        dot.className = "oa-step-dot" + (d < step ? " done" : d === step ? " active" : "");
        oaStepsIndicator.appendChild(dot);
      }
    }

    // Nav buttons
    if (oaBack)  oaBack.hidden  = (step === 1);
    if (oaNext)  oaNext.textContent = (step === OA_TOTAL_STEPS) ? "Submit application" : "Continue →";
    if (oaNav)   oaNav.hidden   = false;

    window.scrollTo(0, 0);
  }

  function oaShowSuccess() {
    for (var s = 1; s <= OA_TOTAL_STEPS; s++) {
      var el = document.getElementById("oa-step-" + s);
      if (el) el.hidden = true;
    }
    var successEl = document.getElementById("oa-success");
    if (successEl) successEl.hidden = false;

    if (oaProgressWrap) oaProgressWrap.hidden = true;
    if (oaNav) oaNav.hidden = true;
    window.scrollTo(0, 0);
  }

  /* ---- Validation ---- */
  function oaValidateStep(step) {
    var errors = [];

    function require(id, label) {
      var el = document.getElementById(id);
      if (!el) return;
      var val = el.value.trim();
      el.classList.remove("oa-error");
      removeErrorMsg(el);
      if (!val) {
        el.classList.add("oa-error");
        showErrorMsg(el, label + " is required.");
        errors.push(id);
      }
    }

    function removeErrorMsg(el) {
      var next = el.nextElementSibling;
      if (next && next.classList.contains("oa-error-msg")) next.remove();
    }

    function showErrorMsg(el, msg) {
      var span = document.createElement("span");
      span.className = "oa-error-msg";
      span.textContent = msg;
      el.parentNode.insertBefore(span, el.nextSibling);
    }

    if (step === 1) {
      var selected = document.querySelector('input[name="accountType"]:checked');
      if (!selected) errors.push("accountType");
    }
    if (step === 2) {
      require("oa-first", "First name");
      require("oa-last", "Last name");
      require("oa-dob", "Date of birth");
      require("oa-citizenship", "Citizenship status");
      require("oa-ssn", "Social Security Number");
      require("oa-ssn-confirm", "Confirm SSN");
      var ssn = document.getElementById("oa-ssn");
      var ssnC = document.getElementById("oa-ssn-confirm");
      if (ssn && ssnC && ssn.value && ssnC.value && ssn.value !== ssnC.value) {
        ssnC.classList.add("oa-error");
        removeErrorMsg(ssnC);
        showErrorMsg(ssnC, "SSN values do not match.");
        errors.push("oa-ssn-mismatch");
      }
    }
    if (step === 3) {
      require("oa-email", "Email address");
      require("oa-phone", "Mobile phone");
      require("oa-address", "Street address");
      require("oa-city", "City");
      require("oa-state", "State");
      require("oa-zip", "ZIP code");
      require("oa-residence", "Time at address");
    }
    if (step === 4) {
      require("oa-id-type", "ID type");
      require("oa-id-number", "ID number");
      require("oa-id-expiry", "Expiration date");
      require("oa-id-issue", "Issue date");
      var idType = document.getElementById("oa-id-type");
      if (idType && idType.value !== "passport" && idType.value !== "passport-card") {
        require("oa-id-state", "Issuing state");
      }
    }
    if (step === 5) {
      require("oa-employment", "Employment status");
      require("oa-income", "Annual income");
      require("oa-source", "Source of funds");
      require("oa-deposit", "Opening deposit");
      require("oa-purpose", "Account purpose");
      var emp = document.getElementById("oa-employment");
      if (emp && (emp.value === "employed" || emp.value === "part-time" || emp.value === "self-employed")) {
        require("oa-employer", "Employer name");
      }
    }
    if (step === 6) {
      require("oa-username", "Username");
      var uEl = document.getElementById("oa-username");
      if (uEl && uEl.value && !/^[a-zA-Z0-9_]{6,20}$/.test(uEl.value.trim())) {
        uEl.classList.add("oa-error");
        removeErrorMsg(uEl);
        showErrorMsg(uEl, "Username must be 6–20 characters: letters, numbers, underscores only.");
        errors.push("oa-username-fmt");
      }
      require("oa-password", "Password");
      require("oa-password-confirm", "Confirm password");
      var pw  = document.getElementById("oa-password");
      var pwc = document.getElementById("oa-password-confirm");
      if (pw && pw.value && pw.value.length < 8) {
        pw.classList.add("oa-error");
        removeErrorMsg(pw);
        showErrorMsg(pw, "Password must be at least 8 characters.");
        errors.push("oa-pw-short");
      }
      if (pw && pwc && pw.value && pwc.value && pw.value !== pwc.value) {
        pwc.classList.add("oa-error");
        removeErrorMsg(pwc);
        showErrorMsg(pwc, "Passwords do not match.");
        errors.push("oa-pw-mismatch");
      }
      require("oa-sq-1", "Security question 1");
      require("oa-sa-1", "Answer for question 1");
      require("oa-sq-2", "Security question 2");
      require("oa-sa-2", "Answer for question 2");
    }

    if (step === 7) {
      var t = document.getElementById("oa-agree-terms");
      var e = document.getElementById("oa-agree-esign");
      var c = document.getElementById("oa-agree-certify");
      if (!t || !t.checked) errors.push("terms");
      if (!e || !e.checked) errors.push("esign");
      if (!c || !c.checked) errors.push("certify");
      if (errors.length) alert("Please check all three agreement boxes to submit.");
    }

    return errors.length === 0;
  }

  /* ---- Build review summary ---- */
  function oaBuildReview() {
    var box = document.getElementById("oaReviewBox");
    if (!box) return;

    function val(id) {
      var el = document.getElementById(id);
      return el ? el.value.trim() || "—" : "—";
    }
    function checked(id) {
      var el = document.getElementById(id);
      return el && el.checked ? "Yes" : "No";
    }
    function radioVal(name) {
      var el = document.querySelector('input[name="' + name + '"]:checked');
      if (!el) return "—";
      var labels = { "total-checking": "Total Checking®", "premier-plus": "Premier Plus Checking℠", "savings": "Chase Savings℠" };
      return labels[el.value] || el.value;
    }

    var sections = [
      {
        title: "Account Type",
        rows: [["Account", radioVal("accountType")]]
      },
      {
        title: "Personal Information",
        rows: [
          ["Full name", [val("oa-first"), val("oa-middle") !== "—" ? val("oa-middle") : "", val("oa-last")].filter(Boolean).join(" ")],
          ["Date of birth", val("oa-dob")],
          ["Citizenship", val("oa-citizenship").replace(/-/g," ")],
          ["SSN", "•••-••-" + val("oa-ssn").slice(-4)]
        ]
      },
      {
        title: "Contact & Address",
        rows: [
          ["Email", val("oa-email")],
          ["Phone", val("oa-phone")],
          ["Address", [val("oa-address"), val("oa-apt") !== "—" ? val("oa-apt") : ""].filter(function(v){return v && v!=="—";}).join(" ")],
          ["City, State ZIP", val("oa-city") + ", " + val("oa-state") + " " + val("oa-zip")]
        ]
      },
      {
        title: "Identity",
        rows: [
          ["ID type", val("oa-id-type").replace(/-/g," ")],
          ["ID number", val("oa-id-number")],
          ["Expires", val("oa-id-expiry")]
        ]
      },
      {
        title: "Employment & Income",
        rows: [
          ["Employment", val("oa-employment").replace(/-/g," ")],
          ["Employer", val("oa-employer")],
          ["Annual income", val("oa-income").replace(/-/g," ")],
          ["Opening deposit", val("oa-deposit").replace(/-/g," ")],
          ["Paperless statements", checked("oa-paperless")],
          ["Account alerts", checked("oa-alerts")]
        ]
      },
      {
        title: "Login Credentials",
        rows: [
          ["Username", val("oa-username")],
          ["Password", "••••••••"],
          ["Security Q1", (function(){ var el = document.getElementById("oa-sq-1"); return el ? el.options[el.selectedIndex].text : "—"; })()],
          ["Security Q2", (function(){ var el = document.getElementById("oa-sq-2"); return el ? el.options[el.selectedIndex].text : "—"; })()]
        ]
      }
    ];

    box.innerHTML = sections.map(function(sec) {
      return '<div class="oa-review-section"><h3>' + sec.title + '</h3>' +
        sec.rows.map(function(row) {
          return '<dl class="oa-review-row"><dt>' + row[0] + '</dt><dd>' + row[1] + '</dd></dl>';
        }).join("") +
        '</div>';
    }).join("");
  }

  /* ---- Input masks ---- */
  function oaInitMasks() {
    var ssnInputs = [document.getElementById("oa-ssn"), document.getElementById("oa-ssn-confirm")];
    ssnInputs.forEach(function(inp) {
      if (!inp) return;
      inp.addEventListener("input", function() {
        var raw = inp.value.replace(/\D/g, "").slice(0, 9);
        var masked = raw;
        if (raw.length > 5) masked = raw.slice(0,3) + "-" + raw.slice(3,5) + "-" + raw.slice(5);
        else if (raw.length > 3) masked = raw.slice(0,3) + "-" + raw.slice(3);
        inp.value = masked;
      });
    });

    var phoneInp = document.getElementById("oa-phone");
    if (phoneInp) {
      phoneInp.addEventListener("input", function() {
        var raw = phoneInp.value.replace(/\D/g, "").slice(0, 10);
        var fmt = raw;
        if (raw.length > 6) fmt = "(" + raw.slice(0,3) + ") " + raw.slice(3,6) + "-" + raw.slice(6);
        else if (raw.length > 3) fmt = "(" + raw.slice(0,3) + ") " + raw.slice(3);
        else if (raw.length > 0) fmt = "(" + raw;
        phoneInp.value = fmt;
      });
    }

    var zipInp = document.getElementById("oa-zip");
    if (zipInp) {
      zipInp.addEventListener("input", function() {
        zipInp.value = zipInp.value.replace(/\D/g, "").slice(0, 5);
      });
    }

    // Password show/hide toggles
    document.querySelectorAll(".oa-pass-toggle").forEach(function(btn) {
      btn.addEventListener("click", function() {
        var inp = document.getElementById(btn.getAttribute("data-target"));
        if (!inp) return;
        var show = inp.type === "password";
        inp.type = show ? "text" : "password";
        btn.textContent = show ? "Hide" : "Show";
      });
    });

    // Password strength meter
    var pwInp       = document.getElementById("oa-password");
    var strengthFill = document.getElementById("oaStrengthFill");
    var strengthLabel = document.getElementById("oaStrengthLabel");
    if (pwInp && strengthFill && strengthLabel) {
      pwInp.addEventListener("input", function() {
        var pw = pwInp.value;
        var score = 0;
        if (pw.length >= 8)  score++;
        if (/[A-Z]/.test(pw)) score++;
        if (/[a-z]/.test(pw)) score++;
        if (/[0-9]/.test(pw)) score++;
        if (/[^A-Za-z0-9]/.test(pw)) score++;
        var levels = [
          { label: "", color: "#e2e8f0", pct: "0%" },
          { label: "Very weak", color: "#e53e3e", pct: "20%" },
          { label: "Weak",      color: "#dd6b20", pct: "40%" },
          { label: "Fair",      color: "#d69e2e", pct: "60%" },
          { label: "Strong",    color: "#38a169", pct: "80%" },
          { label: "Very strong", color: "#1a9b45", pct: "100%" }
        ];
        var lvl = levels[score] || levels[0];
        strengthFill.style.width = lvl.pct;
        strengthFill.style.background = lvl.color;
        strengthLabel.textContent = pw.length ? lvl.label : "";
        strengthLabel.style.color = lvl.color;
      });
    }

    // Username live validation hint
    var unInp   = document.getElementById("oa-username");
    var unStatus = document.getElementById("oaUsernameStatus");
    if (unInp && unStatus) {
      unInp.addEventListener("input", function() {
        var v = unInp.value.trim();
        if (!v) { unStatus.textContent = ""; return; }
        if (/^[a-zA-Z0-9_]{6,20}$/.test(v)) {
          unStatus.textContent = "✓ Username looks good";
          unStatus.style.color = "#1a9b45";
        } else {
          unStatus.textContent = "6–20 chars, letters/numbers/underscores only";
          unStatus.style.color = "#c0392b";
        }
      });
    }

    // Show/hide employer based on employment
    var empSelect = document.getElementById("oa-employment");
    var empWrap   = document.getElementById("oa-employer-wrap");
    if (empSelect && empWrap) {
      function toggleEmployer() {
        var v = empSelect.value;
        empWrap.style.display = (v === "employed" || v === "part-time" || v === "self-employed") ? "" : "none";
      }
      toggleEmployer();
      empSelect.addEventListener("change", toggleEmployer);
    }
  }

  /* ---- Wire everything up ---- */
  function handleOpenAccount(e) {
    e.preventDefault();
    showOpenAccountForm();
    oaInitMasks();
  }

  if (openAccountBtn)  openAccountBtn.addEventListener("click",  handleOpenAccount);
  if (openAccountBtn2) openAccountBtn2.addEventListener("click", handleOpenAccount);

  if (oaClose) {
    oaClose.addEventListener("click", function() {
      if (confirm("Are you sure you want to cancel your application? Your progress will be lost.")) {
        hideOpenAccountForm();
      }
    });
  }

  if (oaNext) {
    oaNext.addEventListener("click", function() {
      if (!oaValidateStep(oaCurrentStep)) return;
      if (oaCurrentStep === OA_TOTAL_STEPS) {
        oaShowSuccess();
      } else {
        if (oaCurrentStep === OA_TOTAL_STEPS - 1) oaBuildReview();

        oaCurrentStep++;
        oaRenderStep(oaCurrentStep);
      }
    });
  }

  if (oaBack) {
    oaBack.addEventListener("click", function() {
      if (oaCurrentStep > 1) {
        oaCurrentStep--;
        oaRenderStep(oaCurrentStep);
      }
    });
  }

  if (oaGoToDashboard) {
    oaGoToDashboard.addEventListener("click", function() {
      openAccountApp.hidden = true;
      if (oaProgressWrap) oaProgressWrap.hidden = false;
      showDashboard();
    });
  }

  if (oaGoHome) {
    oaGoHome.addEventListener("click", function() {
      openAccountApp.hidden = true;
      if (oaProgressWrap) oaProgressWrap.hidden = false;
      showPublicHome();
    });
  }
});
