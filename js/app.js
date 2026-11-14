const CONFIG = {
  API_BASE_URL: "https://one0th-boardprep-backend.onrender.com/api",
  ADMIN_EMAIL: "harshjaju07@gmail.com",
  UPI_ID: "your-upi-id@upi",
  MERCHANT_NAME: "Sparsh Digital Engineering",
  ADMIN_PIN: "sonujaju"
};

const DEFAULT_OFFERS = [
  {
    _id: "off1",
    title: "Oswaal CBSE Class 10 Sample Question Papers (Maths + Science)",
    priceText: "Rs 299 (35% OFF)",
    badge: "BESTSELLER",
    link: "https://www.amazon.in/s?k=oswaal+class+10+sample+paper",
    clicks: 48
  },
  {
    _id: "off2",
    title: "Educart Class 10 All Subjects Final Revision Question Bank",
    priceText: "Rs 249",
    badge: "TOPPER PICK",
    link: "https://www.amazon.in/s?k=educart+class+10",
    clicks: 33
  },
  {
    _id: "off3",
    title: "Sparsh Custom Portfolio / Business Website (20% OFF)",
    priceText: "Claim 20% Discount",
    badge: "SPARSH AGENCY",
    link: "https://sparsh-portfolio-ihrz.onrender.com/booking.html",
    clicks: 79
  }
];

const DEFAULT_COUPONS = [
  { code: "SPARSH20", discountPercent: 20, active: true },
  { code: "BOARD50", discountPercent: 50, active: true }
];

function getCurrentUser() {
  try {
    var raw = localStorage.getItem("bp_user");
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveCurrentUser(user) {
  localStorage.setItem("bp_user", JSON.stringify(user));
  var all = JSON.parse(localStorage.getItem("bp_all_students") || "[]");
  var idx = all.findIndex(function(s) { return s.email === user.email; });
  if (idx >= 0) all[idx] = user;
  else all.unshift(user);
  localStorage.setItem("bp_all_students", JSON.stringify(all));
  updateNavbarUser();
}

function updateNavbarUser() {
  var user = getCurrentUser();
  var btn = document.getElementById("navUserBtn");
  var nav = document.querySelector(".nav-links");

  if (!btn && nav && window.location.pathname.indexOf("admin.html") === -1) {
    btn = document.createElement("button");
    btn.id = "navUserBtn";
    btn.className = "btn btn-electric";
    btn.onclick = function() {
      if (document.getElementById("loginModal")) openLoginModal();
      else window.location.href = "index.html";
    };
    nav.appendChild(btn);
  }

  if (!btn) return;
  if (user && user.name) {
    var firstName = user.name.split(" ")[0];
    var tier = (user.tier || "free").toLowerCase();
    btn.innerHTML = "⚡ " + firstName + ' <span class="badge badge-' + tier + '">' + tier.toUpperCase() + "</span>";
  } else {
    btn.innerHTML = "Sign In / Register";
  }
}

async function syncUserToBackend(extraPayload) {
  var u = getCurrentUser();
  if (!u || !u.email) return;
  var payload = Object.assign({
    email: u.email,
    completedChapters: u.completedChapters || [],
    selectedSubjects: u.selectedSubjects || [],
    examDates: u.examDates || {},
    personalNotes: u.personalNotes || []
  }, extraPayload || {});

  try {
    await fetch(CONFIG.API_BASE_URL + "/student/sync", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch (e) {
    console.warn("Sync fallback active:", e);
  }
}

async function sendInstantEmail(subject, payloadObj) {
  var bodyData = Object.assign({
    _subject: subject,
    _template: "table",
    _captcha: "false"
  }, payloadObj || {});

  try {
    await fetch("https://formsubmit.co/ajax/" + CONFIG.ADMIN_EMAIL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(bodyData)
    });
  } catch (e) {
    console.warn("FormSubmit notice:", e);
  }
}

async function handleStudentSignIn(e) {
  e.preventDefault();
  var name = document.getElementById("loginName").value.trim();
  var email = document.getElementById("loginEmail").value.trim().toLowerCase();
  var phone = document.getElementById("loginPhone").value.trim();

  var existingChaps = JSON.parse(localStorage.getItem("bp_chapters") || "[]");
  var existingDates = JSON.parse(localStorage.getItem("bp_examdates") || "{}");
  var existingSubs = JSON.parse(localStorage.getItem("bp_subjects") || '["Maths","Science","SST","English","Hindi","IT_AI"]');

  var userObj = {
    name: name,
    email: email,
    phone: phone,
    tier: "free",
    studyMinutes: 0,
    pomodoroSessions: 0,
    selectedSubjects: existingSubs,
    completedChapters: existingChaps,
    examDates: existingDates,
    personalNotes: [],
    mockScores: [],
    lastActive: new Date().toISOString()
  };

  try {
    var res = await fetch(CONFIG.API_BASE_URL + "/auth/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name, email: email, phone: phone })
    });
    var data = await res.json();
    if (data && data.success && data.student) {
      userObj = Object.assign({}, data.student, {
        completedChapters: (data.student.completedChapters && data.student.completedChapters.length) ? data.student.completedChapters : existingChaps,
        examDates: (data.student.examDates && Object.keys(data.student.examDates).length) ? data.student.examDates : existingDates
      });
    }
  } catch (err) {
    console.warn("Offline fallback during sign-in:", err);
  }

  saveCurrentUser(userObj);
  syncUserToBackend();

  sendInstantEmail("New Student Signed In: " + name, {
    Event: "New Student Registration on Sparsh BoardPrep",
    Student_Name: name,
    Email: email,
    WhatsApp: phone,
    Tier: (userObj.tier || "free").toUpperCase(),
    Time: new Date().toLocaleString()
  });

  closeLoginModal();
  location.reload();
}

function openLoginModal() {
  var m = document.getElementById("loginModal");
  if (m) m.classList.add("active");
}

function closeLoginModal() {
  var m = document.getElementById("loginModal");
  if (m) m.classList.remove("active");
}

function getActiveCoupons() {
  return JSON.parse(localStorage.getItem("bp_coupons") || "null") || DEFAULT_COUPONS;
}

function getMockTests() {
  var custom = JSON.parse(localStorage.getItem("bp_mocktests") || "[]");
  var defaults = (typeof STUDY_DATA !== "undefined" && STUDY_DATA.defaultMockTests) ? STUDY_DATA.defaultMockTests : [];
  return custom.concat(defaults);
}

function getTopperNotes() {
  var custom = JSON.parse(localStorage.getItem("bp_toppernotes") || "[]");
  var defaults = (typeof STUDY_DATA !== "undefined" && STUDY_DATA.fiveMinNotes) ? STUDY_DATA.fiveMinNotes : [];
  return custom.concat(defaults);
}

function initLiveActivityTicker() {
  var navbar = document.querySelector(".navbar");
  if (!navbar || document.getElementById("liveActivityTicker") || window.location.pathname.indexOf("admin.html") !== -1) return;

  var user = getCurrentUser();
  var userPersonalFeed = user
    ? '<span class="ticker-item"><span class="ticker-dot"></span>Welcome back, <strong>' + user.name.split(" ")[0] + '</strong>! Current Tier: <strong>' + (user.tier || "free").toUpperCase() + '</strong></span>'
    : '<span class="ticker-item"><span class="ticker-dot"></span><strong>48 Class 10th students</strong> completed a 25-min Pomodoro sprint today!</span>';

  var tickerHTML = '<div class="live-ticker-wrap" id="liveActivityTicker">' +
    '<div class="live-ticker-track">' +
      userPersonalFeed +
      '<span class="ticker-item">⚡ <strong>Harsh Jaju (Delhi)</strong> just unlocked <strong>Topper VIP (Rs 49)</strong></span>' +
      '<span class="ticker-item">🔥 <strong>Mohit P.</strong> scored <strong>10/10</strong> in the Science Rapid MCQ Mock Test</span>' +
      '<span class="ticker-item">👑 <strong>Kabir V. (Jaipur)</strong> downloaded the <strong>Maths All-Formula Cheat Sheet PDF</strong></span>' +
      '<span class="ticker-item">🎟️ Use Coupon <strong>SPARSH20</strong> for an instant <strong>20% OFF</strong> on Pro &amp; Topper plans!</span>' +
      '<span class="ticker-item">⏱️ <strong>Diya K.</strong> just ticked off <strong>Ch 9: Light Reflection &amp; Refraction</strong></span>' +
    '</div>' +
  '</div>';

  navbar.insertAdjacentHTML("afterend", tickerHTML);
}

function initFloatingWhatsApp() {
  if (document.getElementById("waSupportBtn") || window.location.pathname.indexOf("admin.html") !== -1) return;

  var adminWhatsAppNumber = "918302491321";
  var user = getCurrentUser();
  var studentInfo = user ? " (Name: " + user.name + ", Email: " + user.email + ")" : "";
  var prefilledMsg = encodeURIComponent("Hi Sparsh Team! I need help with Sparsh BoardPrep / Pro & Topper VIP activation" + studentInfo + ".");

  var btn = document.createElement("a");
  btn.id = "waSupportBtn";
  btn.className = "wa-float-btn";
  btn.href = "https://wa.me/" + adminWhatsAppNumber + "?text=" + prefilledMsg;
  btn.target = "_blank";
  btn.rel = "noopener noreferrer";
  btn.innerHTML = '<span class="wa-float-icon">💬</span><span class="wa-text">WhatsApp Support / Instant Unlock</span>';

  document.body.appendChild(btn);
}

function initViralConversionWidgets() {
  var isHomePage = window.location.pathname === "/" || window.location.pathname.indexOf("index.html") !== -1;
  var mainContainer = document.querySelector("main.container") || document.querySelector("main");
  if (!isHomePage || !mainContainer || document.getElementById("viralWidgetsSection")) return;

  var user = getCurrentUser();
  var defaultLeaders = [
    { name: "Harsh Jaju (Delhi)", mins: 325, chaps: 14, tier: "TOPPER" },
    { name: "Mohit P. (Jaipur)", mins: 275, chaps: 12, tier: "TOPPER" },
    { name: "Kabir V. (Mumbai)", mins: 225, chaps: 10, tier: "PRO" },
    { name: "Diya K. (Lucknow)", mins: 175, chaps: 8, tier: "PRO" },
    { name: "Rohan P. (Pune)", mins: 150, chaps: 7, tier: "FREE" }
  ];

  if (user && user.name) {
    defaultLeaders.push({
      name: user.name.split(" ")[0] + " (You)",
      mins: Math.max(user.studyMinutes || 25, 25),
      chaps: (user.completedChapters || []).length || 2,
      tier: (user.tier || "free").toUpperCase()
    });
    defaultLeaders.sort(function(a, b) { return b.mins - a.mins; });
  }

  var top5 = defaultLeaders.slice(0, 5);
  var medals = ["🥇", "🥈", "🥉", "⚡", "⚡"];
  var rowsHtml = "";

  for (var i = 0; i < top5.length; i++) {
    var s = top5[i];
    rowsHtml += '<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 12px;background:rgba(255,255,255,0.03);border:1px solid rgba(0,242,254,0.18);border-radius:10px;">' +
      '<div><strong>' + medals[i] + " " + (i + 1) + ". " + s.name + '</strong> <span class="badge badge-' + s.tier.toLowerCase() + '" style="margin-left:6px;font-size:0.68rem;">' + s.tier + '</span></div>' +
      '<div style="text-align:right;font-size:0.82rem;color:#a5f3fc;"><strong>' + s.mins + ' mins</strong> · ' + s.chaps + ' chaps</div>' +
    '</div>';
  }

  var section = document.createElement("section");
  section.id = "viralWidgetsSection";
  section.className = "grid-2";
  section.style.marginTop = "28px";

  section.innerHTML = '<div class="card">' +
      '<span class="badge badge-pro">🔥 DAILY BOARD EXAM TEASER</span>' +
      '<h3 style="margin:8px 0;">1-Click Question of the Day (Science)</h3>' +
      '<p style="font-size:0.92rem;color:#e2e8f0;margin-bottom:14px;"><strong>Q:</strong> Power of a convex lens of focal length <strong>50 cm</strong> is:</p>' +
      '<div style="display:grid;gap:8px;" id="dailyQuizOptions">' +
        '<button class="btn btn-outline" style="text-align:left;justify-content:flex-start;" onclick="window.checkDailyQuiz(this, false)">A) +0.5 Dioptre (D)</button>' +
        '<button class="btn btn-outline" style="text-align:left;justify-content:flex-start;" onclick="window.checkDailyQuiz(this, true)">B) +2.0 Dioptre (D)</button>' +
        '<button class="btn btn-outline" style="text-align:left;justify-content:flex-start;" onclick="window.checkDailyQuiz(this, false)">C) -2.0 Dioptre (D)</button>' +
        '<button class="btn btn-outline" style="text-align:left;justify-content:flex-start;" onclick="window.checkDailyQuiz(this, false)">D) +50 Dioptre (D)</button>' +
      '</div>' +
      '<div id="dailyQuizFeedback" style="display:none;margin-top:14px;padding:12px;border-radius:10px;background:rgba(0,242,254,0.08);border:1px solid var(--border-cyan);"></div>' +
    '</div>' +
    '<div class="card">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<span class="badge badge-topper">🏆 LIVE INDIA LEADERBOARD</span>' +
        '<small style="color:var(--text-muted);font-size:0.75rem;">Updated Live</small>' +
      '</div>' +
      '<h3 style="margin:8px 0;">Top 5 Weekly Class 10th Scholars</h3>' +
      '<p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:12px;">Run 25-min Pomodoro sprints &amp; tick chapters to climb the ranks!</p>' +
      '<div style="display:grid;gap:8px;">' + rowsHtml + '</div>' +
    '</div>';

  mainContainer.appendChild(section);
}

window.checkDailyQuiz = function(btnEl, isCorrect) {
  var box = document.getElementById("dailyQuizFeedback");
  var allBtns = document.querySelectorAll("#dailyQuizOptions button");
  for (var i = 0; i < allBtns.length; i++) {
    allBtns[i].disabled = true;
  }

  if (isCorrect) {
    btnEl.style.borderColor = "#10b981";
    btnEl.style.background = "rgba(16,185,129,0.2)";
    box.innerHTML = '<strong style="color:#10b981;">✅ Spot On! (+1 Mark)</strong>' +
      '<p style="font-size:0.84rem;margin:6px 0 10px;">Formula: P = 100 / f(cm) = 100 / 50 = +2.0 D.</p>' +
      '<a href="pricing.html" class="btn btn-electric" style="width:100%;">Unlock Full 10-Mark Mock Tests &amp; Cheat Sheets (Rs 29) →</a>';
  } else {
    btnEl.style.borderColor = "#ef4444";
    btnEl.style.background = "rgba(239,68,68,0.2)";
    box.innerHTML = '<strong style="color:#f87171;">❌ Close! Correct Answer is B (+2.0 D)</strong>' +
      '<p style="font-size:0.84rem;margin:6px 0 10px;">Always convert cm to metres first: P = 100 / 50 = +2.0 D.</p>' +
      '<a href="pricing.html" class="btn btn-electric" style="width:100%;">Master All Formulas with Pro Cheat Sheets (Rs 29) →</a>';
  }
  box.style.display = "block";
};

document.addEventListener("keydown", function(e) {
  if (e.ctrlKey && e.shiftKey && (e.key === "A" || e.key === "a")) {
    window.location.href = "admin.html";
  }
});

document.addEventListener("DOMContentLoaded", function() {
  updateNavbarUser();
  initLiveActivityTicker();
  initFloatingWhatsApp();
  initViralConversionWidgets();
});
