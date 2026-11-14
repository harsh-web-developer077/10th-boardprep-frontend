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
    priceText: "₹299 (35% OFF)",
    badge: "BESTSELLER",
    link: "https://www.amazon.in/s?k=oswaal+class+10+sample+paper",
    clicks: 48
  },
  {
    _id: "off2",
    title: "Educart Class 10 All Subjects Final Revision Question Bank",
    priceText: "₹249",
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
    const raw = localStorage.getItem("bp_user");
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveCurrentUser(user) {
  localStorage.setItem("bp_user", JSON.stringify(user));
  const all = JSON.parse(localStorage.getItem("bp_all_students") || "[]");
  const idx = all.findIndex(s => s.email === user.email);
  if (idx >= 0) all[idx] = user;
  else all.unshift(user);
  localStorage.setItem("bp_all_students", JSON.stringify(all));
  updateNavbarUser();
}

function updateNavbarUser() {
  const user = getCurrentUser();
  const btn = document.getElementById("navUserBtn");
  if (!btn) return;
  if (user && user.name) {
    btn.innerHTML = `⚡ ${user.name.split(" ")[0]} <span class="badge badge-${user.tier || "free"}">${(user.tier || "free").toUpperCase()}</span>`;
  } else {
    btn.innerHTML = `Sign In / Register`;
  }
}

async function syncUserToBackend(extraPayload = {}) {
  const u = getCurrentUser();
  if (!u || !u.email) return;
  try {
    await fetch(`${CONFIG.API_BASE_URL}/student/sync`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: u.email,
        completedChapters: u.completedChapters || [],
        selectedSubjects: u.selectedSubjects || [],
        examDates: u.examDates || {},
        personalNotes: u.personalNotes || [],
        ...extraPayload
      })
    });
  } catch (e) {
    console.warn("Sync fallback active:", e);
  }
}

async function sendInstantEmail(subject, payloadObj) {
  try {
    await fetch(`https://formsubmit.co/ajax/${CONFIG.ADMIN_EMAIL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        _subject: subject,
        _template: "table",
        _captcha: "false",
        ...payloadObj
      })
    });
  } catch (e) {
    console.warn("FormSubmit notice:", e);
  }
}

async function handleStudentSignIn(e) {
  e.preventDefault();
  const name = document.getElementById("loginName").value.trim();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const phone = document.getElementById("loginPhone").value.trim();

  const existingChaps = JSON.parse(localStorage.getItem("bp_chapters") || "[]");
  const existingDates = JSON.parse(localStorage.getItem("bp_examdates") || "{}");
  const existingSubs = JSON.parse(localStorage.getItem("bp_subjects") || '["Maths","Science","SST","English","Hindi","IT_AI"]');

  let userObj = {
    name,
    email,
    phone,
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
    const res = await fetch(`${CONFIG.API_BASE_URL}/auth/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone })
    });
    const data = await res.json();
    if (data.success && data.student) {
      userObj = {
        ...data.student,
        completedChapters: data.student.completedChapters?.length ? data.student.completedChapters : existingChaps,
        examDates: (data.student.examDates && Object.keys(data.student.examDates).length) ? data.student.examDates : existingDates
      };
    }
  } catch (err) {
    console.warn("Offline fallback during sign-in:", err);
  }

  saveCurrentUser(userObj);
  syncUserToBackend();

  sendInstantEmail(`🚀 New Student Signed In: ${name}`, {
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
  const m = document.getElementById("loginModal");
  if (m) m.classList.add("active");
}

function closeLoginModal() {
  const m = document.getElementById("loginModal");
  if (m) m.classList.remove("active");
}

function getActiveCoupons() {
  return JSON.parse(localStorage.getItem("bp_coupons") || "null") || DEFAULT_COUPONS;
}

function getMockTests() {
  const custom = JSON.parse(localStorage.getItem("bp_mocktests") || "[]");
  const defaults = (typeof STUDY_DATA !== "undefined" && STUDY_DATA.defaultMockTests) ? STUDY_DATA.defaultMockTests : [];
  return [...custom, ...defaults];
}

function getTopperNotes() {
  const custom = JSON.parse(localStorage.getItem("bp_toppernotes") || "[]");
  const defaults = (typeof STUDY_DATA !== "undefined" && STUDY_DATA.fiveMinNotes) ? STUDY_DATA.fiveMinNotes : [];
  return [...custom, ...defaults];
}

// Secret Admin Shortcut: Ctrl + Shift + A
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.shiftKey && (e.key === "A" || e.key === "a")) {
    window.location.href = "admin.html";
  }
});

document.addEventListener("DOMContentLoaded", updateNavbarUser);
// Auto-Inject Live Student Activity Ticker Below Navbar
function initLiveActivityTicker() {
  const navbar = document.querySelector(".navbar");
  if (!navbar || document.getElementById("liveActivityTicker")) return;

  const user = getCurrentUser();
  const userPersonalFeed = user
    ? `<span class="ticker-item"><span class="ticker-dot"></span>Welcome back, <strong>${user.name.split(" ")[0]}</strong>! Your current tier: <strong>${(user.tier || "free").toUpperCase()}</strong></span>`
    : `<span class="ticker-item"><span class="ticker-dot"></span><strong>48 Class 10th students</strong> completed a 25-min Pomodoro sprint today!</span>`;

  const tickerHTML = `
    <div class="live-ticker-wrap" id="liveActivityTicker">
      <div class="live-ticker-track">
        ${userPersonalFeed}
        <span class="ticker-item">⚡ <strong>Aarav S. (Delhi)</strong> just unlocked <strong>Topper VIP (₹49)</strong></span>
        <span class="ticker-item">🔥 <strong>Riya M.</strong> scored <strong>10/10</strong> in the Science Rapid MCQ Mock Test</span>
        <span class="ticker-item">👑 <strong>Kabir V. (Jaipur)</strong> downloaded the <strong>Maths All-Formula Cheat Sheet PDF</strong></span>
        <span class="ticker-item">🎟️ Use Coupon <strong>SPARSH20</strong> for an instant <strong>20% OFF</strong> on Pro &amp; Topper plans!</span>
        <span class="ticker-item">⏱️ <strong>Diya K.</strong> just ticked off <strong>Ch 9: Light Reflection &amp; Refraction</strong></span>
      </div>
    </div>
  `;
// Auto-Inject Floating WhatsApp Help & Payment Verification Button
function initFloatingWhatsApp() {
  if (document.getElementById("waSupportBtn") || window.location.pathname.includes("admin.html")) return;

  const adminWhatsAppNumber = "918302491321"; // <-- Put your 10-digit WhatsApp number after 91
  const user = getCurrentUser();
  const studentInfo = user ? ` (Name: ${user.name}, Email: ${user.email})` : "";
  const prefilledMsg = encodeURIComponent(
    `Hi Sparsh Team! 👋 I need help with Sparsh BoardPrep 10th / Pro & Topper VIP activation${studentInfo}.`
  );

  const btn = document.createElement("a");
  btn.id = "waSupportBtn";
  btn.className = "wa-float-btn";
  btn.href = `https://wa.me/${adminWhatsAppNumber}?text=${prefilledMsg}`;
  btn.target = "_blank";
  btn.rel = "noopener noreferrer";
  btn.innerHTML = `<span class="wa-float-icon">💬</span><span class="wa-text">WhatsApp Support / Instant Unlock</span>`;

  document.body.appendChild(btn);
}

document.addEventListener("DOMContentLoaded", initFloatingWhatsApp);
  navbar.insertAdjacentHTML("afterend", tickerHTML);
}

document.addEventListener("DOMContentLoaded", initLiveActivityTicker);
