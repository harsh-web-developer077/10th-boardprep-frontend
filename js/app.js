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
    title: "Oswaal CBSE Sample Question Papers (Classes 9, 10, 11 & 12)",
    priceText: "Rs 299 (35% OFF)",
    badge: "BESTSELLER",
    link: "https://www.amazon.in/s?k=oswaal+cbse+sample+paper",
    clicks: 48
  },
  {
    _id: "off2",
    title: "Educart Final Revision Question Bank (All Streams)",
    priceText: "Rs 249",
    badge: "TOPPER PICK",
    link: "https://www.amazon.in/s?k=educart+question+bank",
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

var MULTI_CLASS_CATALOG = {
  "Class 8": {
    label: "Class 8th",
    streamTag: "NCERT Foundation",
    defaultSubs: ["Maths", "Science", "SST", "English", "Hindi"],
    subjects: {
      Maths: { name: "Mathematics (Class 8)", icon: "📐", chapters: ["Ch 1: Rational Numbers", "Ch 2: Linear Equations in One Variable", "Ch 3: Understanding Quadrilaterals", "Ch 4: Data Handling", "Ch 5: Squares and Square Roots", "Ch 6: Cubes and Cube Roots", "Ch 7: Comparing Quantities", "Ch 8: Algebraic Expressions", "Ch 9: Mensuration", "Ch 10: Exponents and Powers"] },
      Science: { name: "Science (Class 8)", icon: "🔬", chapters: ["Ch 1: Crop Production & Management", "Ch 2: Microorganisms", "Ch 3: Coal and Petroleum", "Ch 4: Combustion and Flame", "Ch 5: Reproduction in Animals", "Ch 6: Force and Pressure", "Ch 7: Friction", "Ch 8: Sound", "Ch 9: Chemical Effects of Electric Current", "Ch 10: Light"] },
      SST: { name: "Social Science (Class 8)", icon: "🌍", chapters: ["History: How, When and Where", "History: From Trade to Territory", "History: Rebels and the Raj (1857)", "Geography: Resources", "Geography: Agriculture", "Civics: The Indian Constitution", "Civics: Parliament and Making of Laws"] },
      English: { name: "English Honeydew", icon: "📖", chapters: ["The Best Christmas Present", "The Tsunami", "Glimpses of the Past", "Grammar: Integrated Exercises", "Writing: Notice & Story Writing"] },
      Hindi: { name: "Hindi Vasant", icon: "✍️", chapters: ["लाख की चूड़ियाँ", "बस की यात्रा", "व्याकरण: समास, मुहावरे और पत्र लेखन"] }
    }
  },
  "Class 9": {
    label: "Class 9th",
    streamTag: "CBSE / State Prep",
    defaultSubs: ["Maths", "Science", "SST", "English", "Hindi", "IT_AI"],
    subjects: {
      Maths: { name: "Mathematics (Class 9)", icon: "📐", chapters: ["Ch 1: Number Systems", "Ch 2: Polynomials", "Ch 3: Coordinate Geometry", "Ch 4: Linear Equations in Two Variables", "Ch 5: Lines and Angles", "Ch 6: Triangles", "Ch 7: Quadrilaterals", "Ch 8: Circles", "Ch 9: Heron Formula", "Ch 10: Surface Areas and Volumes", "Ch 11: Statistics"] },
      Science: { name: "Science (Class 9)", icon: "🔬", chapters: ["Ch 1: Matter in Our Surroundings", "Ch 2: Is Matter Around Us Pure", "Ch 3: Atoms and Molecules", "Ch 4: Structure of the Atom", "Ch 5: Fundamental Unit of Life (Cell)", "Ch 6: Tissues", "Ch 7: Motion", "Ch 8: Force and Laws of Motion", "Ch 9: Gravitation", "Ch 10: Work and Energy", "Ch 11: Sound"] },
      SST: { name: "Social Science (Class 9)", icon: "🌍", chapters: ["History: The French Revolution", "History: Socialism in Europe", "History: Nazism & Rise of Hitler", "Geography: India Size & Location", "Geography: Physical Features of India", "Geography: Drainage & Climate", "Civics: What is Democracy?", "Civics: Constitutional Design", "Economics: People as Resource"] },
      English: { name: "English Beehive & Moments", icon: "📖", chapters: ["The Fun They Had", "The Sound of Music", "The Little Girl", "The Lost Child", "Grammar & Analytical Paragraph"] },
      Hindi: { name: "Hindi Kshitij & Kritika", icon: "✍️", chapters: ["दो बैलों की कथा", "ल्हासा की ओर", "कबीर की साखियाँ", "व्याकरण एवं पत्र लेखन"] },
      IT_AI: { name: "IT (402) / AI (417)", icon: "💻", chapters: ["Employability Skills", "Digital Documentation", "Electronic Spreadsheet", "AI Project Cycle"] }
    }
  },
  "Class 10": {
    label: "Class 10th Boards",
    streamTag: "CBSE & State Board",
    defaultSubs: ["Maths", "Science", "SST", "English", "Hindi", "IT_AI"],
    subjects: null
  },
  "Class 11 Science": {
    label: "Class 11th Science",
    streamTag: "PCM / PCB Stream",
    defaultSubs: ["Physics", "Chemistry", "Maths", "Biology", "English"],
    subjects: {
      Physics: { name: "Physics (Class 11)", icon: "⚡", chapters: ["Ch 1: Units and Measurements", "Ch 2: Motion in a Straight Line", "Ch 3: Motion in a Plane", "Ch 4: Laws of Motion", "Ch 5: Work, Energy and Power", "Ch 6: System of Particles & Rotational Motion", "Ch 7: Gravitation", "Ch 8: Thermodynamics", "Ch 9: Oscillations and Waves"] },
      Chemistry: { name: "Chemistry (Class 11)", icon: "🧪", chapters: ["Ch 1: Basic Concepts of Chemistry", "Ch 2: Structure of Atom", "Ch 3: Classification of Elements", "Ch 4: Chemical Bonding", "Ch 5: Chemical Thermodynamics", "Ch 6: Equilibrium", "Ch 7: Redox Reactions", "Ch 8: Organic Chemistry Principles", "Ch 9: Hydrocarbons"] },
      Maths: { name: "Mathematics (Class 11)", icon: "📐", chapters: ["Ch 1: Sets, Relations & Functions", "Ch 2: Trigonometric Functions", "Ch 3: Complex Numbers", "Ch 4: Permutations and Combinations", "Ch 5: Sequences and Series", "Ch 6: Straight Lines & Conic Sections", "Ch 7: Limits and Derivatives", "Ch 8: Probability"] },
      Biology: { name: "Biology (Class 11)", icon: "🧬", chapters: ["Unit 1: Diversity in Living World", "Unit 2: Structural Organisation", "Unit 3: Cell Structure and Function", "Unit 4: Plant Physiology", "Unit 5: Human Physiology"] },
      English: { name: "English Core (Hornbill)", icon: "📖", chapters: ["The Portrait of a Lady", "We are Not Afraid to Die", "Discovering Tut", "The Summer of the Beautiful White Horse", "Note-Making & Classified Ads"] }
    }
  },
  "Class 11 Commerce": {
    label: "Class 11th Commerce",
    streamTag: "Accounts / BST / Eco",
    defaultSubs: ["Accountancy", "BusinessStudies", "Economics", "English"],
    subjects: {
      Accountancy: { name: "Accountancy (Class 11)", icon: "📊", chapters: ["Ch 1: Introduction to Accounting", "Ch 2: Theory Base of Accounting", "Ch 3: Recording of Transactions (Journal & Ledger)", "Ch 4: Bank Reconciliation Statement (BRS)", "Ch 5: Trial Balance & Rectification of Errors", "Ch 6: Depreciation, Provisions and Reserves", "Ch 7: Financial Statements of Sole Proprietorship"] },
      BusinessStudies: { name: "Business Studies (Class 11)", icon: "💼", chapters: ["Ch 1: Nature and Purpose of Business", "Ch 2: Forms of Business Organisation", "Ch 3: Public, Private and Global Enterprises", "Ch 4: Business Services", "Ch 5: Emerging Modes of Business", "Ch 6: Sources of Business Finance", "Ch 7: Internal Trade & International Business"] },
      Economics: { name: "Microeconomics & Stats", icon: "📈", chapters: ["Micro: Consumer Equilibrium & Demand", "Micro: Producer Behaviour & Supply", "Micro: Forms of Market & Price Determination", "Stats: Collection, Organisation & Presentation of Data", "Stats: Mean, Median, Mode & Correlation", "Stats: Index Numbers"] },
      English: { name: "English Core (Class 11)", icon: "📖", chapters: ["The Portrait of a Lady", "Discovering Tut", "Poster Making, Speech & Debate Writing"] }
    }
  },
  "Class 11 Arts": {
    label: "Class 11th Arts",
    streamTag: "Humanities Stream",
    defaultSubs: ["History", "PolScience", "Geography", "Economics", "English"],
    subjects: {
      History: { name: "World History (Class 11)", icon: "🏛️", chapters: ["Writing and City Life (Mesopotamia)", "An Empire Across Three Continents", "Nomadic Empires", "The Three Orders", "Changing Cultural Traditions", "Displacing Indigenous Peoples", "Paths to Modernisation"] },
      PolScience: { name: "Political Science (Class 11)", icon: "⚖️", chapters: ["Constitution: Why and How?", "Rights in the Indian Constitution", "Election and Representation", "Executive, Legislature & Judiciary", "Federalism & Local Governments", "Political Theory: Freedom, Equality & Justice"] },
      Geography: { name: "Physical Geography (Class 11)", icon: "🌍", chapters: ["Geography as a Discipline", "The Origin and Evolution of the Earth", "Interior of the Earth", "Distribution of Oceans and Continents", "Geomorphic Processes", "Composition and Structure of Atmosphere", "India: Physical Environment"] },
      Economics: { name: "Economics (Class 11)", icon: "📈", chapters: ["Statistics for Economics", "Introductory Microeconomics", "Consumer Equilibrium & Market Forms"] },
      English: { name: "English Core (Class 11)", icon: "📖", chapters: ["Hornbill Prose & Poetry", "Snapshots Supplementary", "Reading Comprehension & Writing Skills"] }
    }
  },
  "Class 12 Science": {
    label: "Class 12th Science",
    streamTag: "Boards + JEE/NEET",
    defaultSubs: ["Physics", "Chemistry", "Maths", "Biology", "English"],
    subjects: {
      Physics: { name: "Physics (Class 12 Boards)", icon: "⚡", chapters: ["Ch 1: Electric Charges and Fields", "Ch 2: Electrostatic Potential and Capacitance", "Ch 3: Current Electricity", "Ch 4: Moving Charges and Magnetism", "Ch 5: Magnetism and Matter", "Ch 6: Electromagnetic Induction (EMI) & AC", "Ch 7: Ray Optics and Optical Instruments", "Ch 8: Wave Optics", "Ch 9: Dual Nature of Radiation and Matter", "Ch 10: Atoms and Nuclei", "Ch 11: Semiconductor Electronics"] },
      Chemistry: { name: "Chemistry (Class 12 Boards)", icon: "🧪", chapters: ["Ch 1: Solutions", "Ch 2: Electrochemistry", "Ch 3: Chemical Kinetics", "Ch 4: d- and f-Block Elements", "Ch 5: Coordination Compounds", "Ch 6: Haloalkanes and Haloarenes", "Ch 7: Alcohols, Phenols and Ethers", "Ch 8: Aldehydes, Ketones and Carboxylic Acids", "Ch 9: Amines", "Ch 10: Biomolecules"] },
      Maths: { name: "Mathematics (Class 12 Boards)", icon: "📐", chapters: ["Ch 1: Relations and Functions", "Ch 2: Inverse Trigonometric Functions", "Ch 3: Matrices and Determinants", "Ch 4: Continuity and Differentiability", "Ch 5: Application of Derivatives (AOD)", "Ch 6: Integrals & Application of Integrals", "Ch 7: Differential Equations", "Ch 8: Vector Algebra & 3D Geometry", "Ch 9: Linear Programming & Probability"] },
      Biology: { name: "Biology (Class 12 Boards)", icon: "🧬", chapters: ["Ch 1: Sexual Reproduction in Flowering Plants", "Ch 2: Human Reproduction & Reproductive Health", "Ch 3: Principles of Inheritance and Variation", "Ch 4: Molecular Basis of Inheritance", "Ch 5: Evolution", "Ch 6: Human Health and Disease", "Ch 7: Biotechnology Principles & Applications", "Ch 8: Organisms, Ecosystem & Biodiversity"] },
      English: { name: "English Core (Flamingo & Vistas)", icon: "📖", chapters: ["The Last Lesson", "Lost Spring", "Deep Water", "The Rattrap", "Indigo", "My Mother at Sixty-Six", "The Third Level", "The Tiger King", "Notice, Invitation, Letter to Editor & Article Writing"] }
    }
  },
  "Class 12 Commerce": {
    label: "Class 12th Commerce",
    streamTag: "Boards + CUET Prep",
    defaultSubs: ["Accountancy", "BusinessStudies", "Economics", "English"],
    subjects: {
      Accountancy: { name: "Accountancy (Class 12 Boards)", icon: "📊", chapters: ["Part A: Accounting for Partnership Firms (Fundamentals)", "Part A: Reconstitution — Admission, Retirement & Death", "Part A: Dissolution of a Partnership Firm", "Part A: Accounting for Share Capital & Debentures", "Part B: Analysis of Financial Statements", "Part B: Accounting Ratios", "Part B: Cash Flow Statement"] },
      BusinessStudies: { name: "Business Studies (Class 12 Boards)", icon: "💼", chapters: ["Ch 1: Nature and Significance of Management", "Ch 2: Principles of Management (Fayol & Taylor)", "Ch 3: Business Environment", "Ch 4: Planning & Organising", "Ch 5: Staffing, Directing & Controlling", "Ch 6: Financial Management & Financial Markets", "Ch 7: Marketing Management & Consumer Protection"] },
      Economics: { name: "Macroeconomics & Indian Eco", icon: "📈", chapters: ["Macro: National Income and Related Aggregates", "Macro: Money and Banking", "Macro: Determination of Income and Employment", "Macro: Government Budget and the Economy", "Macro: Balance of Payments & Foreign Exchange", "Indian Eco: Development Experience (1947-90) & 1991 Reforms", "Indian Eco: Current Challenges (Human Capital, Rural Dev, Employment)", "Indian Eco: India vs Pakistan & China Development"] },
      English: { name: "English Core (Flamingo & Vistas)", icon: "📖", chapters: ["The Last Lesson", "Lost Spring", "Deep Water", "Indigo", "Notice, Invitation, Job Application & Report Writing"] }
    }
  },
  "Class 12 Arts": {
    label: "Class 12th Arts",
    streamTag: "Humanities Boards",
    defaultSubs: ["History", "PolScience", "Geography", "Economics", "English"],
    subjects: {
      History: { name: "Indian History (Class 12 Boards)", icon: "🏛️", chapters: ["Part 1: Bricks, Beads and Bones (Harappan)", "Part 1: Kings, Farmers and Towns", "Part 1: Thinkers, Beliefs and Buildings", "Part 2: Through the Eyes of Travellers", "Part 2: Bhakti-Sufi Traditions & Vijayanagara", "Part 3: Rebels and the Raj (1857)", "Part 3: Mahatma Gandhi and the Nationalist Movement", "Part 3: Framing the Constitution"] },
      PolScience: { name: "Political Science (Class 12 Boards)", icon: "⚖️", chapters: ["Book 1: The End of Bipolarity", "Book 1: Contemporary Centres of Power & South Asia", "Book 1: International Organisations, Security & Environment", "Book 2: Challenges of Nation Building", "Book 2: Politics of Planned Development & Foreign Policy", "Book 2: Crisis of Democratic Order & Regional Aspirations"] },
      Geography: { name: "Human & India Geography (Class 12)", icon: "🌍", chapters: ["Book 1: Human Geography, World Population & Human Development", "Book 1: Primary, Secondary, Tertiary & Quaternary Activities", "Book 2: India Population, Migration & Human Settlements", "Book 2: Land, Water, Mineral & Energy Resources in India"] },
      Economics: { name: "Macroeconomics & Indian Eco", icon: "📈", chapters: ["National Income, Money & Banking", "Government Budget & Balance of Payments", "Indian Economic Development (1947 to Present)"] },
      English: { name: "English Core (Flamingo & Vistas)", icon: "📖", chapters: ["Flamingo Prose & Poetry", "Vistas Supplementary Reader", "Notice, Letter to Editor & Article Writing"] }
    }
  }
};

// Keep current in-memory user profile synced with MongoDB
window._activeStudentProfile = null;

function getCurrentUser() {
  if (window._activeStudentProfile) return window._activeStudentProfile;
  try {
    var raw = localStorage.getItem("bp_user");
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveCurrentUser(user) {
  window._activeStudentProfile = user;
  localStorage.setItem("bp_user", JSON.stringify(user));
  var all = JSON.parse(localStorage.getItem("bp_all_students") || "[]");
  var idx = all.findIndex(function (s) { return s.email === user.email; });
  if (idx >= 0) all[idx] = user;
  else all.unshift(user);
  localStorage.setItem("bp_all_students", JSON.stringify(all));
  updateNavbarUser();
}

function getSelectedStudentClass() {
  var u = getCurrentUser();
  if (u && u.studentClass && MULTI_CLASS_CATALOG[u.studentClass]) {
    return u.studentClass;
  }
  return null;
}

function applyClassSyllabusToPage(classKey) {
  var config = MULTI_CLASS_CATALOG[classKey] || MULTI_CLASS_CATALOG["Class 10"];
  if (!config) return;

  if (typeof STUDY_DATA !== "undefined") {
    if (!window._originalClass10Subjects && STUDY_DATA.subjects) {
      window._originalClass10Subjects = JSON.parse(JSON.stringify(STUDY_DATA.subjects));
    }
    if (classKey === "Class 10" && window._originalClass10Subjects) {
      STUDY_DATA.subjects = window._originalClass10Subjects;
    } else if (config.subjects) {
      STUDY_DATA.subjects = config.subjects;
    }
  }

  var heroH1 = document.querySelector(".hero h1");
  if (heroH1 && (window.location.pathname === "/" || window.location.pathname.indexOf("index.html") !== -1)) {
    heroH1.innerHTML = 'Your Personal <span class="text-gradient">' + config.label + ' Command Center.</span>';
  }
  var brandSub = document.querySelector(".brand small");
  if (brandSub && window.location.pathname.indexOf("admin.html") === -1) {
    brandSub.textContent = config.label.toUpperCase() + " ELECTRIC OS";
  }

  var dropdown = document.getElementById("navClassDropdown");
  if (dropdown) {
    dropdown.value = classKey;
  }
}

// Run immediately before DOMContentLoaded so index.html renders the selected class subjects
(function preloadClassData() {
  var initialClass = getSelectedStudentClass();
  if (initialClass) {
    applyClassSyllabusToPage(initialClass);
  }
})();

function updateNavbarUser() {
  var user = getCurrentUser();
  var btn = document.getElementById("navUserBtn");
  var nav = document.querySelector(".nav-links");

  if (!btn && nav && window.location.pathname.indexOf("admin.html") === -1) {
    btn = document.createElement("button");
    btn.id = "navUserBtn";
    btn.className = "btn btn-electric";
    btn.onclick = function () {
      if (document.getElementById("loginModal")) openLoginModal();
      else showDatabaseClassModal(true);
    };
    nav.appendChild(btn);
  }

  if (!btn) return;
  if (user && user.name) {
    var firstName = user.name.split(" ")[0];
    var tier = (user.tier || "free").toLowerCase();
    btn.innerHTML = "⚡ " + firstName + ' <span class="badge badge-' + tier + '">' + tier.toUpperCase() + "</span>";
  } else {
    btn.innerHTML = "Sign In / Select Class";
  }
}

async function syncUserToBackend(extraPayload) {
  var u = getCurrentUser();
  if (!u || !u.email) return;
  var payload = Object.assign({
    email: u.email,
    studentClass: u.studentClass || "Class 10",
    completedChapters: u.completedChapters || [],
    selectedSubjects: u.selectedSubjects || [],
    examDates: u.examDates || {},
    personalNotes: u.personalNotes || []
  }, extraPayload || {});

  try {
    var res = await fetch(CONFIG.API_BASE_URL + "/student/sync", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    var data = await res.json();
    if (data && data.success && data.student) {
      saveCurrentUser(data.student);
    }
  } catch (e) {
    console.warn("Database sync fallback:", e);
  }
}

async function fetchLatestProfileFromDatabase() {
  var u = getCurrentUser();
  if (!u || !u.email) return;
  try {
    var res = await fetch(CONFIG.API_BASE_URL + "/student/profile?email=" + encodeURIComponent(u.email));
    var data = await res.json();
    if (data && data.success && data.student) {
      var prevClass = u.studentClass;
      saveCurrentUser(data.student);
      applyClassSyllabusToPage(data.student.studentClass || "Class 10");
      if (prevClass && data.student.studentClass && prevClass !== data.student.studentClass) {
        localStorage.setItem("bp_subjects", JSON.stringify(data.student.selectedSubjects || []));
        location.reload();
      }
    }
  } catch (e) {
    console.warn("Profile fetch notice:", e);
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
  var currentClass = getSelectedStudentClass() || "Class 10";
  var classConfig = MULTI_CLASS_CATALOG[currentClass] || MULTI_CLASS_CATALOG["Class 10"];

  var existingChaps = JSON.parse(localStorage.getItem("bp_chapters") || "[]");
  var existingDates = JSON.parse(localStorage.getItem("bp_examdates") || "{}");

  var userObj = {
    name: name,
    email: email,
    phone: phone,
    studentClass: currentClass,
    tier: "free",
    studyMinutes: 0,
    pomodoroSessions: 0,
    selectedSubjects: classConfig.defaultSubs,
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
      body: JSON.stringify({
        name: name,
        email: email,
        phone: phone,
        studentClass: currentClass,
        selectedSubjects: classConfig.defaultSubs
      })
    });
    var data = await res.json();
    if (data && data.success && data.student) {
      userObj = data.student;
      localStorage.setItem("bp_subjects", JSON.stringify(userObj.selectedSubjects || classConfig.defaultSubs));
    }
  } catch (err) {
    console.warn("Offline fallback during sign-in:", err);
  }

  saveCurrentUser(userObj);

  sendInstantEmail("New Student Signed In (" + (userObj.studentClass || currentClass) + "): " + name, {
    Event: "Student Registration on Sparsh BoardPrep",
    Student_Name: name,
    Class_Stream: userObj.studentClass || currentClass,
    Email: email,
    WhatsApp: phone,
    Tier: (userObj.tier || "free").toUpperCase(),
    Time: new Date().toLocaleString()
  });

  closeLoginModal();
  location.reload();
}

// Switch Class from Navbar Dropdown & Save Directly to MongoDB Database
async function switchClassInDatabase(newClassKey) {
  var config = MULTI_CLASS_CATALOG[newClassKey];
  if (!config) return;

  var u = getCurrentUser();
  if (!u || !u.email) {
    showDatabaseClassModal(true, newClassKey);
    return;
  }

  u.studentClass = newClassKey;
  u.selectedSubjects = config.defaultSubs;
  localStorage.setItem("bp_subjects", JSON.stringify(config.defaultSubs));
  saveCurrentUser(u);

  await syncUserToBackend({
    studentClass: newClassKey,
    selectedSubjects: config.defaultSubs
  });

  location.reload();
}

// Inject "Classes" Dropdown Menu in Navbar
function injectNavbarClassDropdown() {
  var nav = document.querySelector(".nav-links");
  if (!nav || document.getElementById("navClassDropdown") || window.location.pathname.indexOf("admin.html") !== -1) return;

  var currentClass = getSelectedStudentClass() || "Class 10";
  var wrapper = document.createElement("div");
  wrapper.className = "nav-class-dropdown-wrap";

  var select = document.createElement("select");
  select.id = "navClassDropdown";
  select.className = "nav-class-select";
  select.title = "Switch Class & Stream (Synced to Database)";

  var defaultPrompt = document.createElement("option");
  defaultPrompt.disabled = true;
  defaultPrompt.textContent = "🎓 Classes (Switch Stream)";
  select.appendChild(defaultPrompt);

  var keys = Object.keys(MULTI_CLASS_CATALOG);
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    var opt = document.createElement("option");
    opt.value = k;
    opt.textContent = "📚 " + MULTI_CLASS_CATALOG[k].label;
    if (k === currentClass) opt.selected = true;
    select.appendChild(opt);
  }

  select.onchange = function () {
    switchClassInDatabase(this.value);
  };

  wrapper.appendChild(select);
  nav.insertBefore(wrapper, nav.firstChild);
}

// Full-Screen First-Visit Modal: Asks "Which Class Are You In?" + Saves to MongoDB Database
var _pickedOnboardingClass = "Class 10";

function showDatabaseClassModal(forceOpen, preselectedClass) {
  if (window.location.pathname.indexOf("admin.html") !== -1) return;

  var u = getCurrentUser();
  if (!forceOpen && u && u.email && u.studentClass) {
    applyClassSyllabusToPage(u.studentClass);
    return;
  }

  var existingModal = document.getElementById("classOnboardingModal");
  if (existingModal) existingModal.remove();

  _pickedOnboardingClass = preselectedClass || (u && u.studentClass) || "Class 10";

  var overlay = document.createElement("div");
  overlay.id = "classOnboardingModal";
  overlay.className = "class-modal-overlay";

  var buttonsHtml = "";
  var keys = Object.keys(MULTI_CLASS_CATALOG);
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    var item = MULTI_CLASS_CATALOG[k];
    var activeClass = (k === _pickedOnboardingClass) ? " class-option-btn active-class-choice" : " class-option-btn";
    buttonsHtml += '<button type="button" class="' + activeClass + '" data-classkey="' + k + '" onclick="window.pickClassTile(this, \'' + k + '\')">' +
      '<span>🎓 ' + item.label + '</span>' +
      '<small>' + item.streamTag + '</small>' +
    '</button>';
  }

  var prefillName = (u && u.name) ? u.name : "";
  var prefillEmail = (u && u.email) ? u.email : "";
  var prefillPhone = (u && u.phone) ? u.phone : "";

  overlay.innerHTML = '<div class="class-modal-box">' +
    '<span class="badge badge-pro">⚡ SPARSH BOARDPREP MULTI-CLASS OS</span>' +
    '<h2 style="margin:8px 0 4px;font-size:1.45rem;">Which Class &amp; Stream are you in?</h2>' +
    '<p style="color:var(--text-muted);font-size:0.85rem;margin-bottom:12px;">Step 1: Select your class below. Step 2: Enter your details to save your syllabus directly to our cloud database.</p>' +
    '<div class="class-grid" id="onboardingClassGrid">' + buttonsHtml + '</div>' +
    '<form id="onboardingDbForm" style="margin-top:18px;text-align:left;background:rgba(255,255,255,0.03);padding:16px;border-radius:12px;border:1px solid rgba(0,242,254,0.2);">' +
      '<div style="font-size:0.82rem;font-weight:800;color:var(--cyan-electric);margin-bottom:10px;" id="selectedClassIndicator">Selected: ' + MULTI_CLASS_CATALOG[_pickedOnboardingClass].label + '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">' +
        '<input type="text" id="obName" class="input" placeholder="Your Full Name *" value="' + prefillName + '" required />' +
        '<input type="email" id="obEmail" class="input" placeholder="Your Email ID *" value="' + prefillEmail + '" required />' +
        '<input type="tel" id="obPhone" class="input" placeholder="WhatsApp Number *" value="' + prefillPhone + '" required />' +
      '</div>' +
      '<button type="submit" id="obSubmitBtn" class="btn btn-electric" style="width:100%;margin-top:12px;padding:12px;font-size:0.95rem;">Save Class to Database &amp; Open My Study Hub →</button>' +
    '</form>' +
  '</div>';

  document.body.appendChild(overlay);

  var form = document.getElementById("onboardingDbForm");
  form.onsubmit = async function (ev) {
    ev.preventDefault();
    var btn = document.getElementById("obSubmitBtn");
    btn.textContent = "Syncing with MongoDB Cloud...";
    btn.disabled = true;

    var nameVal = document.getElementById("obName").value.trim();
    var emailVal = document.getElementById("obEmail").value.trim().toLowerCase();
    var phoneVal = document.getElementById("obPhone").value.trim();
    var chosenCfg = MULTI_CLASS_CATALOG[_pickedOnboardingClass] || MULTI_CLASS_CATALOG["Class 10"];

    var newProfile = {
      name: nameVal,
      email: emailVal,
      phone: phoneVal,
      studentClass: _pickedOnboardingClass,
      tier: (u && u.tier) ? u.tier : "free",
      studyMinutes: (u && u.studyMinutes) ? u.studyMinutes : 0,
      pomodoroSessions: (u && u.pomodoroSessions) ? u.pomodoroSessions : 0,
      selectedSubjects: chosenCfg.defaultSubs,
      completedChapters: (u && u.completedChapters) ? u.completedChapters : [],
      examDates: (u && u.examDates) ? u.examDates : {},
      personalNotes: (u && u.personalNotes) ? u.personalNotes : [],
      mockScores: (u && u.mockScores) ? u.mockScores : []
    };

    try {
      var res = await fetch(CONFIG.API_BASE_URL + "/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nameVal,
          email: emailVal,
          phone: phoneVal,
          studentClass: _pickedOnboardingClass,
          selectedSubjects: chosenCfg.defaultSubs
        })
      });
      var data = await res.json();
      if (data && data.success && data.student) {
        newProfile = data.student;
        newProfile.studentClass = _pickedOnboardingClass;
        newProfile.selectedSubjects = chosenCfg.defaultSubs;
        await fetch(CONFIG.API_BASE_URL + "/student/sync", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: emailVal,
            studentClass: _pickedOnboardingClass,
            selectedSubjects: chosenCfg.defaultSubs
          })
        });
      }
    } catch (err) {
      console.warn("Saved with fallback:", err);
    }

    localStorage.setItem("bp_subjects", JSON.stringify(chosenCfg.defaultSubs));
    saveCurrentUser(newProfile);

    sendInstantEmail("Class Selected (" + _pickedOnboardingClass + "): " + nameVal, {
      Student_Name: nameVal,
      Class_And_Stream: _pickedOnboardingClass,
      Email: emailVal,
      WhatsApp: phoneVal,
      Time: new Date().toLocaleString()
    });

    location.reload();
  };
}

window.pickClassTile = function (btnEl, classKey) {
  _pickedOnboardingClass = classKey;
  var all = document.querySelectorAll("#onboardingClassGrid .class-option-btn");
  for (var i = 0; i < all.length; i++) {
    all[i].classList.remove("active-class-choice");
  }
  btnEl.classList.add("active-class-choice");
  var ind = document.getElementById("selectedClassIndicator");
  if (ind && MULTI_CLASS_CATALOG[classKey]) {
    ind.textContent = "Selected: " + MULTI_CLASS_CATALOG[classKey].label + " (" + MULTI_CLASS_CATALOG[classKey].streamTag + ")";
  }
};

function openLoginModal() {
  var m = document.getElementById("loginModal");
  if (m) m.classList.add("active");
  else showDatabaseClassModal(true);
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
  var clsLabel = (user && user.studentClass) ? user.studentClass : "Board";
  var userPersonalFeed = user
    ? '<span class="ticker-item"><span class="ticker-dot"></span>Welcome back, <strong>' + user.name.split(" ")[0] + ' (' + clsLabel + ')</strong>! Tier: <strong>' + (user.tier || "free").toUpperCase() + '</strong></span>'
    : '<span class="ticker-item"><span class="ticker-dot"></span><strong>64 Students (Classes 8th–12th)</strong> completed a 25-min Pomodoro sprint today!</span>';

  var tickerHTML = '<div class="live-ticker-wrap" id="liveActivityTicker">' +
    '<div class="live-ticker-track">' +
      userPersonalFeed +
      '<span class="ticker-item">⚡ <strong>Aarav S. (Class 12 Science)</strong> just unlocked <strong>Topper VIP (Rs 49)</strong></span>' +
      '<span class="ticker-item">🔥 <strong>Riya M. (Class 10)</strong> scored <strong>10/10</strong> in the Science Rapid MCQ Mock Test</span>' +
      '<span class="ticker-item">👑 <strong>Kabir V. (Class 11 Commerce)</strong> downloaded the <strong>Accountancy Cheat Sheet PDF</strong></span>' +
      '<span class="ticker-item">🎟️ Use Coupon <strong>SPARSH20</strong> for an instant <strong>20% OFF</strong> on Pro &amp; Topper plans!</span>' +
    '</div>' +
  '</div>';

  navbar.insertAdjacentHTML("afterend", tickerHTML);
}

function initFloatingWhatsApp() {
  if (document.getElementById("waSupportBtn") || window.location.pathname.indexOf("admin.html") !== -1) return;

  var adminWhatsAppNumber = "919876543210";
  var user = getCurrentUser();
  var studentInfo = user ? " (Name: " + user.name + ", Class: " + (user.studentClass || "Class 10") + ")" : "";
  var prefilledMsg = encodeURIComponent("Hi Sparsh Team! I need help with Sparsh BoardPrep Pro/Topper VIP activation" + studentInfo + ".");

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
  var currentCls = getSelectedStudentClass() || "Class 10";
  var defaultLeaders = [
    { name: "Aarav S. (12th Sci)", mins: 325, chaps: 14, tier: "TOPPER" },
    { name: "Riya M. (10th)", mins: 275, chaps: 12, tier: "TOPPER" },
    { name: "Kabir V. (11th Com)", mins: 225, chaps: 10, tier: "PRO" },
    { name: "Diya K. (9th)", mins: 175, chaps: 8, tier: "PRO" },
    { name: "Rohan P. (8th)", mins: 150, chaps: 7, tier: "FREE" }
  ];

  if (user && user.name) {
    defaultLeaders.push({
      name: user.name.split(" ")[0] + " (You - " + currentCls + ")",
      mins: Math.max(user.studyMinutes || 25, 25),
      chaps: (user.completedChapters || []).length || 2,
      tier: (user.tier || "free").toUpperCase()
    });
    defaultLeaders.sort(function (a, b) { return b.mins - a.mins; });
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
      '<span class="badge badge-pro">🔥 DAILY EXAM TEASER (' + currentCls.toUpperCase() + ')</span>' +
      '<h3 style="margin:8px 0;">1-Click Question of the Day</h3>' +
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
        '<span class="badge badge-topper">🏆 ALL-INDIA LEADERBOARD</span>' +
        '<small style="color:var(--text-muted);font-size:0.75rem;">Classes 8th–12th</small>' +
      '</div>' +
      '<h3 style="margin:8px 0;">Top 5 Weekly Scholars</h3>' +
      '<p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:12px;">Run 25-min Pomodoro sprints &amp; tick chapters to climb the ranks!</p>' +
      '<div style="display:grid;gap:8px;">' + rowsHtml + '</div>' +
    '</div>';

  mainContainer.appendChild(section);
}

window.checkDailyQuiz = function (btnEl, isCorrect) {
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
      '<a href="pricing.html" class="btn btn-electric" style="width:100%;">Unlock Full Mock Tests &amp; Cheat Sheets (Rs 29) →</a>';
  } else {
    btnEl.style.borderColor = "#ef4444";
    btnEl.style.background = "rgba(239,68,68,0.2)";
    box.innerHTML = '<strong style="color:#f87171;">❌ Close! Correct Answer is B (+2.0 D)</strong>' +
      '<p style="font-size:0.84rem;margin:6px 0 10px;">Always convert cm to metres first: P = 100 / 50 = +2.0 D.</p>' +
      '<a href="pricing.html" class="btn btn-electric" style="width:100%;">Master All Formulas with Pro Cheat Sheets (Rs 29) →</a>';
  }
  box.style.display = "block";
};

document.addEventListener("keydown", function (e) {
  if (e.ctrlKey && e.shiftKey && (e.key === "A" || e.key === "a")) {
    window.location.href = "admin.html";
  }
});

document.addEventListener("DOMContentLoaded", function () {
  updateNavbarUser();
  injectNavbarClassDropdown();
  showDatabaseClassModal(false);
  fetchLatestProfileFromDatabase();
  initLiveActivityTicker();
  initFloatingWhatsApp();
  initViralConversionWidgets();
});
