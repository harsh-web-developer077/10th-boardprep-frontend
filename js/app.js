const CONFIG = {
  API_BASE_URL: "https://one0th-boardprep-backend.onrender.com/api",
  ADMIN_EMAIL: "harshjaju07@gmail.com",
  UPI_ID: "Please use our phone Number for payments: +917424874911",
  MERCHANT_NAME: "Sparsh Digital Engineering",
  ADMIN_PIN: "sonujaju"
};

const DEFAULT_OFFERS = [
  {
    _id: "off1",
    title: "Oswaal CBSE Sample Question Papers (Classes 8 to 12 All Streams)",
    priceText: "Rs 299 (35% OFF)",
    badge: "BESTSELLER",
    link: "https://www.amazon.in/s?k=oswaal+cbse+sample+paper",
    clicks: 48
  },
  {
    _id: "off2",
    title: "Educart Final Revision Question Bank (All Classes & Streams)",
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
    label: "Class 8th (New NCERT)",
    streamTag: "Ganita Prakash & Curiosity",
    proPrice: 19,
    topperPrice: 39,
    defaultSubs: ["Maths", "Science", "SST", "English", "Hindi"],
    teaser: {
      subject: "Class 8 Ganita Prakash & Curiosity",
      question: "In the Baudhayana-Pythagoras Theorem, if the two perpendicular sides of a right triangle are 6 cm and 8 cm, the hypotenuse is:",
      options: ["A) 12 cm", "B) 10 cm", "C) 14 cm", "D) 9 cm"],
      correctIndex: 1,
      explanation: "By Baudhayana-Pythagoras Theorem: c² = 6² + 8² = 36 + 64 = 100, so c = 10 cm."
    },
    leaders: [
      { name: "Vihaan K. (Delhi)", mins: 210, chaps: 9, tier: "TOPPER" },
      { name: "Ananya S. (Jaipur)", mins: 185, chaps: 8, tier: "PRO" },
      { name: "Reyansh T. (Pune)", mins: 160, chaps: 7, tier: "PRO" },
      { name: "Myra G. (Indore)", mins: 135, chaps: 6, tier: "FREE" },
      { name: "Atharv M. (Lucknow)", mins: 110, chaps: 5, tier: "FREE" }
    ],
    subjects: {
      Maths: {
        name: "Ganita Prakash (Maths Pt 1 & 2)",
        icon: "📐",
        chapters: [
          "Ch 1: A Square and A Cube",
          "Ch 2: Power Play (Exponents)",
          "Ch 3: A Story of Numbers",
          "Ch 4: Quadrilaterals",
          "Ch 5: Number Play",
          "Ch 6: We Distribute, Yet Things Multiply",
          "Ch 7: Proportional Reasoning-1",
          "Pt 2 Ch 1: Fractions in Disguise (Percentages & Interest)",
          "Pt 2 Ch 2: The Baudhayana-Pythagoras Theorem",
          "Pt 2 Ch 3: Proportional Reasoning-2",
          "Pt 2 Ch 4: Exploring Some Geometric Themes",
          "Pt 2 Ch 5: Tales by Dots and Lines (Data & Graphs)",
          "Pt 2 Ch 6: Algebra Play",
          "Pt 2 Ch 7: Area"
        ]
      },
      Science: {
        name: "Curiosity (New Science)",
        icon: "🔬",
        chapters: [
          "Ch 1: Exploring the Investigative World of Science",
          "Ch 2: The Invisible Living World: Beyond Our Naked Eye",
          "Ch 3: Health: The Ultimate Treasure",
          "Ch 4: Electricity: Magnetic and Heating Effects",
          "Ch 5: Exploring Forces",
          "Ch 6: Pressure, Winds, Storms, and Cyclones",
          "Ch 7: Particulate Nature of Matter",
          "Ch 8: Nature of Matter: Elements, Compounds, and Mixtures",
          "Ch 9: The Amazing World of Solutes, Solvents, and Solutions",
          "Ch 10: Light: Mirrors and Lenses",
          "Ch 11: Keeping Time with the Skies",
          "Ch 12: How Nature Works in Harmony",
          "Ch 13: Our Home: Earth, a Unique Life Sustaining Planet"
        ]
      },
      SST: {
        name: "Exploring Society: India & Beyond",
        icon: "🌍",
        chapters: [
          "Ch 1: Natural Resources and Their Use",
          "Ch 2: Reshaping India's Political Map",
          "Ch 3: The Rise of the Marathas",
          "Ch 4: The Colonial Era in India",
          "Ch 5: Universal Franchise and India's Electoral System",
          "Ch 6: The Parliamentary System: Legislature and Executive",
          "Ch 7: Factors of Production",
          "Pt 2: India's Long Road to Independence",
          "Pt 2: A Journey Through Indian Architecture",
          "Pt 2: The Role of the Judiciary & Citizenship"
        ]
      },
      English: {
        name: "Poorvi (New English)",
        icon: "📖",
        chapters: [
          "Unit 1: Wit and Wisdom",
          "Unit 2: Values and Dispositions",
          "Unit 3: Mystery and Magic",
          "Unit 4: Environment & Science",
          "Grammar, Notice & Creative Writing"
        ]
      },
      Hindi: {
        name: "Malhar (मल्हार - नई हिंदी)",
        icon: "✍️",
        chapters: [
          "मल्हार: गद्य एवं पद्य खंड (NCF नया पाठ्यक्रम)",
          "व्याकरण: संज्ञा, सर्वनाम, विशेषण, समास और मुहावरे",
          "रचनात्मक लेखन: पत्र, अनुच्छेद एवं संवाद लेखन"
        ]
      }
    }
  },
  "Class 9": {
    label: "Class 9th (New 2026-27)",
    streamTag: "Ganita Manjari & Exploration",
    proPrice: 19,
    topperPrice: 39,
    defaultSubs: ["Maths", "Science", "SST", "English", "Hindi", "IT_AI"],
    teaser: {
      subject: "Class 9 Science Exploration (New NCERT)",
      question: "In the new Class 9 chapter 'Work, Energy and Simple Machines', which simple machine uses a grooved wheel and a rope to lift heavy loads?",
      options: ["A) Inclined Plane", "B) Wedge", "C) Pulley", "D) Screw"],
      correctIndex: 2,
      explanation: "A pulley is a simple machine consisting of a grooved wheel and rope used to change the direction of force and lift loads."
    },
    leaders: [
      { name: "Shaurya P. (Noida)", mins: 265, chaps: 11, tier: "TOPPER" },
      { name: "Kritika R. (Chandigarh)", mins: 240, chaps: 10, tier: "TOPPER" },
      { name: "Devansh B. (Bhopal)", mins: 195, chaps: 8, tier: "PRO" },
      { name: "Saanvi L. (Surat)", mins: 170, chaps: 7, tier: "PRO" },
      { name: "Yash V. (Patna)", mins: 145, chaps: 6, tier: "FREE" }
    ],
    subjects: {
      Maths: {
        name: "Ganita Manjari (New Maths)",
        icon: "📐",
        chapters: [
          "Ch 1: Orienting Yourself: The Use of Coordinates",
          "Ch 2: Introduction to Linear Polynomials",
          "Ch 3: The World of Numbers",
          "Ch 4: Exploring Algebraic Identities",
          "Ch 5: I'm Up and Down, and Round and Round",
          "Ch 6: Measuring Space: Perimeter and Area",
          "Ch 7: The Mathematics of Maybe: Introduction to Probability",
          "Ch 8: Predicting What Comes Next: Exploring Sequences & Progressions",
          "Part II: Geometry of Lines, Triangles, Circles & Data Analysis"
        ]
      },
      Science: {
        name: "Science Exploration (New 2026-27)",
        icon: "🔬",
        chapters: [
          "Ch 1: Exploration: Entering the World of Secondary Science",
          "Ch 2: Cell: The Building Block of Life",
          "Ch 3: Tissues in Action",
          "Ch 4: Describing Motion Around Us",
          "Ch 5: Exploring Mixtures and Their Separation",
          "Ch 6: How Forces Affect Motion",
          "Ch 7: Work, Energy and Simple Machines (Levers, Pulleys & Ramps)",
          "Ch 8: Journey Inside the Atom",
          "Ch 9: Atomic Foundations of Matter",
          "Ch 10: Sound Waves: Characteristics and Applications",
          "Ch 11: Reproduction: How Life Continues",
          "Ch 12: Patterns in Life: Diversity and Classification",
          "Ch 13: Earth as a System: Energy, Matter and Life"
        ]
      },
      SST: {
        name: "Understanding Society: India & Beyond",
        icon: "🌍",
        chapters: [
          "Ch 1: Understanding Social Science",
          "Ch 2: Shaping of the Earth's Surface (Geography)",
          "Ch 3: Atmosphere and Climate (Geography)",
          "Ch 4: Early Humans and Beginning of Civilization (History)",
          "Ch 5: State and Society up to 1000 CE (History)",
          "Ch 6: Understanding Democracy (Political Science)",
          "Ch 7: Elections (Political Science)",
          "Ch 8: Building Blocks in Economics: The Problem of Choice",
          "Ch 9: The Price Puzzle: What Drives the Market"
        ]
      },
      English: {
        name: "Kaveri (New English 2026-27)",
        icon: "📖",
        chapters: [
          "Kaveri Prose (Chapters 1 to 8)",
          "Kaveri Poetry (Poems 1 to 8)",
          "Critical Interpretation & Reading Comprehension",
          "Grammar & Original Analytical Writing"
        ]
      },
      Hindi: {
        name: "Ganga (गंगा - नई हिंदी 2026-27)",
        icon: "✍️",
        chapters: [
          "गंगा: गद्य एवं काव्य खंड (नवीनतम NCERT 2026-27)",
          "व्याकरण: उपसर्ग-प्रत्यय, समास, अलंकार एवं वाक्य भेद",
          "लेखन कौशल: अनुच्छेद, पत्र, संवाद एवं सूचना लेखन"
        ]
      },
      IT_AI: {
        name: "IT (402) / AI (417) & Holistic Core",
        icon: "💻",
        chapters: [
          "Part 1: Employability & Communication Skills",
          "Part 2: Digital Documentation & Spreadsheets",
          "Part 3: AI Project Cycle & Data Literacy",
          "NCF Holistic Track: Individuals in Society"
        ]
      }
    }
  },
  "Class 10": {
    label: "Class 10th Boards",
    streamTag: "CBSE & State Board",
    proPrice: 29,
    topperPrice: 49,
    defaultSubs: ["Maths", "Science", "SST", "English", "Hindi", "IT_AI"],
    teaser: {
      subject: "Class 10 Science (Light Optics)",
      question: "Power of a convex lens of focal length 50 cm is:",
      options: ["A) +0.5 Dioptre (D)", "B) +2.0 Dioptre (D)", "C) -2.0 Dioptre (D)", "D) +50 Dioptre (D)"],
      correctIndex: 1,
      explanation: "Always convert cm to metres: P = 100 / f(cm) = 100 / 50 = +2.0 D."
    },
    leaders: [
      { name: "Aarav S. (Delhi)", mins: 325, chaps: 14, tier: "TOPPER" },
      { name: "Riya M. (Jaipur)", mins: 275, chaps: 12, tier: "TOPPER" },
      { name: "Kabir V. (Mumbai)", mins: 225, chaps: 10, tier: "PRO" },
      { name: "Diya K. (Lucknow)", mins: 175, chaps: 8, tier: "PRO" },
      { name: "Rohan P. (Pune)", mins: 150, chaps: 7, tier: "FREE" }
    ],
    subjects: null
  },
  "Class 11 Science": {
    label: "Class 11th Science",
    streamTag: "PCM / PCB Stream",
    proPrice: 39,
    topperPrice: 69,
    defaultSubs: ["Physics", "Chemistry", "Maths", "Biology", "English"],
    teaser: {
      subject: "Class 11 Physics (Kinematics & Units)",
      question: "For a projectile launched at an angle θ, the horizontal range R is maximum when θ is:",
      options: ["A) 30°", "B) 45°", "C) 60°", "D) 90°"],
      correctIndex: 1,
      explanation: "Range R = (u² sin 2θ) / g. Since sin 2θ is maximum (1) at 2θ = 90°, θ = 45° gives maximum range."
    },
    leaders: [
      { name: "Aditya N. (Kota)", mins: 360, chaps: 15, tier: "TOPPER" },
      { name: "Ishita V. (Delhi)", mins: 310, chaps: 13, tier: "TOPPER" },
      { name: "Kunal S. (Hyderabad)", mins: 260, chaps: 11, tier: "PRO" },
      { name: "Neha M. (Nagpur)", mins: 215, chaps: 9, tier: "PRO" },
      { name: "Pranav D. (Bengaluru)", mins: 180, chaps: 7, tier: "FREE" }
    ],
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
    proPrice: 39,
    topperPrice: 69,
    defaultSubs: ["Accountancy", "BusinessStudies", "Economics", "English"],
    teaser: {
      subject: "Class 11 Accountancy (Golden Rules)",
      question: "According to Traditional Classification of Accounts, 'Debit the receiver, Credit the giver' applies to:",
      options: ["A) Real Accounts", "B) Nominal Accounts", "C) Personal Accounts", "D) Valuation Accounts"],
      correctIndex: 2,
      explanation: "Personal Accounts follow: Debit the receiver, Credit the giver."
    },
    leaders: [
      { name: "Harshita J. (Mumbai)", mins: 295, chaps: 12, tier: "TOPPER" },
      { name: "Manav G. (Ahmedabad)", mins: 255, chaps: 10, tier: "TOPPER" },
      { name: "Tanvi K. (Jaipur)", mins: 220, chaps: 9, tier: "PRO" },
      { name: "Chirag B. (Surat)", mins: 185, chaps: 8, tier: "PRO" },
      { name: "Rashi A. (Delhi)", mins: 140, chaps: 6, tier: "FREE" }
    ],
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
    proPrice: 39,
    topperPrice: 69,
    defaultSubs: ["History", "PolScience", "Geography", "Economics", "English"],
    teaser: {
      subject: "Class 11 Political Science (Constitution)",
      question: "Which part of the Indian Constitution is known as the 'Magna Carta of India' (Fundamental Rights)?",
      options: ["A) Part II", "B) Part III", "C) Part IV (DPSP)", "D) Part IVA"],
      correctIndex: 1,
      explanation: "Part III (Articles 12 to 35) guarantees Fundamental Rights to citizens."
    },
    leaders: [
      { name: "Meera S. (Kolkata)", mins: 270, chaps: 11, tier: "TOPPER" },
      { name: "Arjun D. (Delhi)", mins: 235, chaps: 10, tier: "PRO" },
      { name: "Kavya N. (Lucknow)", mins: 190, chaps: 8, tier: "PRO" },
      { name: "Samarth T. (Patna)", mins: 160, chaps: 7, tier: "FREE" },
      { name: "Zoya M. (Bhopal)", mins: 130, chaps: 5, tier: "FREE" }
    ],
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
    proPrice: 49,
    topperPrice: 89,
    defaultSubs: ["Physics", "Chemistry", "Maths", "Biology", "English"],
    teaser: {
      subject: "Class 12 Physics (Electrostatics)",
      question: "What is the SI unit of Electric Flux (Φ_E)?",
      options: ["A) Volt / metre", "B) Newton · metre² / Coulomb (N·m²/C)", "C) Coulomb / metre²", "D) Tesla · metre²"],
      correctIndex: 1,
      explanation: "Electric flux Φ = E · A = (N/C) · m² = N·m²/C (or Volt·metre)."
    },
    leaders: [
      { name: "Raghav IIT-Target (Kota)", mins: 410, chaps: 18, tier: "TOPPER" },
      { name: "Shruti NEET (Delhi)", mins: 385, chaps: 16, tier: "TOPPER" },
      { name: "Aryan K. (Jaipur)", mins: 340, chaps: 14, tier: "TOPPER" },
      { name: "Palak S. (Chandigarh)", mins: 290, chaps: 12, tier: "PRO" },
      { name: "Nikhil V. (Pune)", mins: 245, chaps: 10, tier: "PRO" }
    ],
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
    proPrice: 49,
    topperPrice: 89,
    defaultSubs: ["Accountancy", "BusinessStudies", "Economics", "English"],
    teaser: {
      subject: "Class 12 Accountancy (Partnership)",
      question: "In the absence of a Partnership Deed, interest on a partner's loan to the firm is allowed at:",
      options: ["A) 10% per annum", "B) 6% per annum", "C) 12% per annum", "D) No interest is allowed"],
      correctIndex: 1,
      explanation: "As per the Indian Partnership Act 1932, partners get 6% p.a. interest on loans advanced to the firm when no deed exists."
    },
    leaders: [
      { name: "Siddharth SRCC-Aim (Delhi)", mins: 375, chaps: 15, tier: "TOPPER" },
      { name: "Muskan J. (Mumbai)", mins: 330, chaps: 14, tier: "TOPPER" },
      { name: "Yuvraj M. (Jaipur)", mins: 280, chaps: 11, tier: "PRO" },
      { name: "Nandini R. (Indore)", mins: 240, chaps: 10, tier: "PRO" },
      { name: "Parth G. (Ahmedabad)", mins: 195, chaps: 8, tier: "FREE" }
    ],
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
    proPrice: 49,
    topperPrice: 89,
    defaultSubs: ["History", "PolScience", "Geography", "Economics", "English"],
    teaser: {
      subject: "Class 12 History (Bricks, Beads & Bones)",
      question: "Which Harappan site is famous for its advanced water management system and reservoirs cut into rock?",
      options: ["A) Kalibangan", "B) Lothal", "C) Dholavira", "D) Banawali"],
      correctIndex: 2,
      explanation: "Dholavira (in Gujarat) had sophisticated rock-cut water reservoirs to store rainwater in an arid climate."
    },
    leaders: [
      { name: "Anika UPSC-Aim (Delhi)", mins: 345, chaps: 14, tier: "TOPPER" },
      { name: "Ritvik S. (Prayagraj)", mins: 300, chaps: 12, tier: "TOPPER" },
      { name: "Simran K. (Chandigarh)", mins: 255, chaps: 10, tier: "PRO" },
      { name: "Tushar B. (Patna)", mins: 210, chaps: 9, tier: "PRO" },
      { name: "Aditi V. (Jaipur)", mins: 175, chaps: 7, tier: "FREE" }
    ],
    subjects: {
      History: { name: "Indian History (Class 12 Boards)", icon: "🏛️", chapters: ["Part 1: Bricks, Beads and Bones (Harappan)", "Part 1: Kings, Farmers and Towns", "Part 1: Thinkers, Beliefs and Buildings", "Part 2: Through the Eyes of Travellers", "Part 2: Bhakti-Sufi Traditions & Vijayanagara", "Part 3: Rebels and the Raj (1857)", "Part 3: Mahatma Gandhi and the Nationalist Movement", "Part 3: Framing the Constitution"] },
      PolScience: { name: "Political Science (Class 12 Boards)", icon: "⚖️", chapters: ["Book 1: The End of Bipolarity", "Book 1: Contemporary Centres of Power & South Asia", "Book 1: International Organisations, Security & Environment", "Book 2: Challenges of Nation Building", "Book 2: Politics of Planned Development & Foreign Policy", "Book 2: Crisis of Democratic Order & Regional Aspirations"] },
      Geography: { name: "Human & India Geography (Class 12)", icon: "🌍", chapters: ["Book 1: Human Geography, World Population & Human Development", "Book 1: Primary, Secondary, Tertiary & Quaternary Activities", "Book 2: India Population, Migration & Human Settlements", "Book 2: Land, Water, Mineral & Energy Resources in India"] },
      Economics: { name: "Macroeconomics & Indian Eco", icon: "📈", chapters: ["National Income, Money & Banking", "Government Budget & Balance of Payments", "Indian Economic Development (1947 to Present)"] },
      English: { name: "English Core (Flamingo & Vistas)", icon: "📖", chapters: ["Flamingo Prose & Poetry", "Vistas Supplementary Reader", "Notice, Letter to Editor & Article Writing"] }
    }
  }
};

window._activeStudentProfile = null;

function getActiveClassTier(userObj) {
  if (!userObj) return "free";
  var cls = userObj.studentClass || "Class 10";
  if (userObj.classMemberships && typeof userObj.classMemberships === "object") {
    return userObj.classMemberships[cls] || "free";
  }
  return "free";
}

function getCurrentUser() {
  var u = window._activeStudentProfile;
  if (!u) {
    try {
      var raw = localStorage.getItem("bp_user");
      u = raw ? JSON.parse(raw) : null;
    } catch (e) {
      u = null;
    }
  }
  if (u) {
    if (!u.classMemberships || typeof u.classMemberships !== "object") {
      u.classMemberships = {};
      if (u.tier && u.tier !== "free") {
        u.classMemberships[u.studentClass || "Class 10"] = u.tier;
      }
    }
    u.tier = getActiveClassTier(u);
  }
  return u;
}

function saveCurrentUser(user) {
  if (!user.classMemberships || typeof user.classMemberships !== "object") {
    user.classMemberships = {};
  }
  user.tier = getActiveClassTier(user);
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

function getClassPricing(classKey) {
  var cls = classKey || getSelectedStudentClass() || "Class 10";
  var customMap = JSON.parse(localStorage.getItem("bp_class_pricing") || "{}");
  var baseCfg = MULTI_CLASS_CATALOG[cls] || MULTI_CLASS_CATALOG["Class 10"];
  if (customMap[cls] && customMap[cls].pro && customMap[cls].topper) {
    return { pro: Number(customMap[cls].pro), topper: Number(customMap[cls].topper) };
  }
  return { pro: baseCfg.proPrice || 29, topper: baseCfg.topperPrice || 49 };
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
    heroH1.innerHTML = 'Your Personal <span class="gradient-text">' + config.label + ' Command Center.</span>';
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
    nav.appendChild(btn);
  }

  if (!btn) return;
  btn.onclick = function () {
    if (document.getElementById("loginModal")) openLoginModal();
    else showDatabaseClassModal(true);
  };

  if (user && user.name) {
    var firstName = user.name.split(" ")[0];
    var activeTier = getActiveClassTier(user);
    btn.innerHTML = "⚡ " + firstName + ' <span class="badge badge-' + activeTier + '">' + activeTier.toUpperCase() + "</span>";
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
  try {
    var pRes = await fetch(CONFIG.API_BASE_URL + "/portal/content");
    var pData = await pRes.json();
    if (pData && pData.success && pData.data) {
      if (Array.isArray(pData.data.mockTests) && pData.data.mockTests.length) {
        localStorage.setItem("bp_mocktests", JSON.stringify(pData.data.mockTests));
      }
      if (Array.isArray(pData.data.topperNotes) && pData.data.topperNotes.length) {
        localStorage.setItem("bp_toppernotes", JSON.stringify(pData.data.topperNotes));
      }
      if (Array.isArray(pData.data.samplePapers) && pData.data.samplePapers.length) {
        localStorage.setItem("bp_samplepapers", JSON.stringify(pData.data.samplePapers));
      }
      if (Array.isArray(pData.data.coupons) && pData.data.coupons.length) {
        localStorage.setItem("bp_coupons", JSON.stringify(pData.data.coupons));
      }
      if (Array.isArray(pData.data.affiliateOffers) && pData.data.affiliateOffers.length) {
        localStorage.setItem("bp_offers", JSON.stringify(pData.data.affiliateOffers));
      }
      if (pData.data.customTeasers) {
        localStorage.setItem("bp_custom_teasers", JSON.stringify(pData.data.customTeasers));
      }
      if (pData.data.classPricing) {
        localStorage.setItem("bp_class_pricing", JSON.stringify(pData.data.classPricing));
      }
    }
  } catch (e) {
    console.warn("Portal content fetch fallback:", e);
  }

  var u = getCurrentUser();
  if (!u || !u.email) return;
  try {
    var res = await fetch(CONFIG.API_BASE_URL + "/student/profile?email=" + encodeURIComponent(u.email));
    var data = await res.json();
    if (data && data.success && data.student) {
      var prevClass = u.studentClass;
      var prevTier = u.tier;
      saveCurrentUser(data.student);
      applyClassSyllabusToPage(data.student.studentClass || "Class 10");
      if ((prevClass && data.student.studentClass && prevClass !== data.student.studentClass) || prevTier !== data.student.tier) {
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
      keepalive: true,
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(bodyData)
    });
  } catch (e) {
    console.warn("FormSubmit notice:", e);
  }
}


// BOARDPREP_EMAIL_OTP_PATCH
async function requestAndVerifyEmailOtp(email) {
  email = String(email || "").trim().toLowerCase();

  if (!email || !email.includes("@")) {
    throw new Error("Please enter a valid email address.");
  }

  // Open the tab immediately during the signup click, before awaiting fetch.
  const otpTab = window.open("about:blank", "_blank");

  if (!otpTab) {
    throw new Error("OTP page was blocked by your browser. Please allow pop-ups for BoardPrep and try again.");
  }

  let messageHandler;
  let timeoutId;
  let pollId;

  const verificationPromise = new Promise(function(resolve, reject) {
    messageHandler = function(event) {
      if (event.origin !== window.location.origin) return;

      const data = event.data || {};
      if (
        data.type === "BOARDPREP_EMAIL_OTP_VERIFIED" &&
        String(data.email || "").toLowerCase() === email
      ) {
        resolve(true);
      }
    };

    window.addEventListener("message", messageHandler);

    timeoutId = setTimeout(function() {
      reject(new Error("OTP verification timed out. Please try signup again."));
    }, 10 * 60 * 1000);

    pollId = setInterval(function() {
      if (otpTab.closed) {
        reject(new Error("OTP page was closed before verification."));
      }
    }, 1000);
  });

  try {
    const sendResponse = await fetch(CONFIG.API_BASE_URL + "/auth/send-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email })
    });

    const sendData = await sendResponse.json().catch(function() {
      return {};
    });

    if (!sendResponse.ok || !sendData.success) {
      let message = sendData.error || "Could not send OTP.";

      const waitSeconds = Number(sendData.retryAfter);
      if (Number.isFinite(waitSeconds) && waitSeconds > 0) {
        message += " Please try again in " + waitSeconds + " seconds.";
      }

      throw new Error(message);
    }

    const otpUrl = new URL("verify-email.html", window.location.href);
    otpUrl.searchParams.set("email", email);
    otpTab.location.href = otpUrl.toString();

    await verificationPromise;
    return true;
  } catch (error) {
    try {
      if (!otpTab.closed) otpTab.close();
    } catch (_) {}

    throw error;
  } finally {
    window.removeEventListener("message", messageHandler);
    clearTimeout(timeoutId);
    clearInterval(pollId);
  }
}

async function handleStudentSignIn(e) {
  e.preventDefault();
  var name = document.getElementById("loginName").value.trim();
  var email = document.getElementById("loginEmail").value.trim().toLowerCase();
  var phone = document.getElementById("loginPhone").value.trim();
  var currentClass = getSelectedStudentClass() || "Class 10";
  var classConfig = MULTI_CLASS_CATALOG[currentClass] || MULTI_CLASS_CATALOG["Class 10"];

  try {
    await requestAndVerifyEmailOtp(email);
  } catch (otpError) {
    alert(otpError.message || "Email verification failed.");
    return;
  }

  var existingChaps = JSON.parse(localStorage.getItem("bp_chapters") || "[]");
  var existingDates = JSON.parse(localStorage.getItem("bp_examdates") || "{}");

  var initialMap = {};
  initialMap[currentClass] = "free";

  var userObj = {
    name: name,
    email: email,
    phone: phone,
    studentClass: currentClass,
    tier: "free",
    classMemberships: initialMap,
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
    if (!res.ok || !data || !data.success || !data.student) {
      throw new Error(data.error || "Cloud sign-in failed.");
    }
    if (data && data.success && data.student) {
      userObj = data.student;
      localStorage.setItem("bp_subjects", JSON.stringify(userObj.selectedSubjects || classConfig.defaultSubs));
    }
  } catch (err) {
    console.error("Sign-in failed:", err);
    alert(err.message || "Unable to sign in. Please try again.");
    return;
  }

  saveCurrentUser(userObj);

  await sendInstantEmail("New Student Signed In (" + (userObj.studentClass || currentClass) + "): " + name, {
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

async function switchClassInDatabase(newClassKey) {
  var config = MULTI_CLASS_CATALOG[newClassKey];
  if (!config) return;

  var u = getCurrentUser();
  if (!u || !u.email) {
    showDatabaseClassModal(true, newClassKey);
    return;
  }

  if (!u.classMemberships || typeof u.classMemberships !== "object") {
    u.classMemberships = {};
  }
  if (!u.classMemberships[newClassKey]) {
    u.classMemberships[newClassKey] = "free";
  }

  u.studentClass = newClassKey;
  u.tier = u.classMemberships[newClassKey];
  u.selectedSubjects = config.defaultSubs;
  localStorage.setItem("bp_subjects", JSON.stringify(config.defaultSubs));
  saveCurrentUser(u);

  await syncUserToBackend({
    studentClass: newClassKey,
    selectedSubjects: config.defaultSubs
  });

  location.reload();
}

function injectNavbarClassDropdown() {
  var nav = document.querySelector(".nav-links");
  if (!nav || document.getElementById("navClassDropdown") || window.location.pathname.indexOf("admin.html") !== -1) return;

  var currentClass = getSelectedStudentClass() || "Class 10";
  var wrapper = document.createElement("div");
  wrapper.className = "nav-class-dropdown-wrap";

  var select = document.createElement("select");
  select.id = "navClassDropdown";
  select.className = "nav-class-select";
  select.title = "Switch Class & Stream (Each class has its own syllabus & membership)";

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
  var initPrices = getClassPricing(_pickedOnboardingClass);

  overlay.innerHTML = '<div class="class-modal-box">' +
    '<span class="badge badge-pro">⚡ SPARSH BOARDPREP MULTI-CLASS OS</span>' +
    '<h2 style="margin:8px 0 4px;font-size:1.45rem;">Which Class &amp; Stream are you in?</h2>' +
    '<p style="color:var(--text-muted);font-size:0.85rem;margin-bottom:12px;">Step 1: Select your class below. Step 2: Enter your details to save your syllabus directly to our cloud database.</p>' +
    '<div class="class-grid" id="onboardingClassGrid">' + buttonsHtml + '</div>' +
    '<form id="onboardingDbForm" style="margin-top:18px;text-align:left;background:rgba(255,255,255,0.03);padding:16px;border-radius:12px;border:1px solid rgba(0,242,254,0.2);">' +
      '<div style="font-size:0.82rem;font-weight:800;color:var(--cyan-electric);margin-bottom:10px;" id="selectedClassIndicator">Selected: ' + MULTI_CLASS_CATALOG[_pickedOnboardingClass].label + ' (Pro: Rs ' + initPrices.pro + ' | Topper VIP: Rs ' + initPrices.topper + ')</div>' +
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

    try {
      await requestAndVerifyEmailOtp(emailVal);
    } catch (otpError) {
      alert(otpError.message || "Email verification failed.");
      btn.disabled = false;
      btn.textContent = "Save Class to Database & Open My Study Hub â†’";
      return;
    }
    var chosenCfg = MULTI_CLASS_CATALOG[_pickedOnboardingClass] || MULTI_CLASS_CATALOG["Class 10"];

    var existingMap = (u && u.classMemberships) ? u.classMemberships : {};
    if (!existingMap[_pickedOnboardingClass]) {
      existingMap[_pickedOnboardingClass] = "free";
    }

    var newProfile = {
      name: nameVal,
      email: emailVal,
      phone: phoneVal,
      studentClass: _pickedOnboardingClass,
      tier: existingMap[_pickedOnboardingClass] || "free",
      classMemberships: existingMap,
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
      if (!res.ok || !data || !data.success || !data.student) {
        throw new Error(data.error || "Cloud registration failed.");
      }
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
      console.error("Onboarding registration failed:", err);
      alert(err.message || "Registration failed. Please try again.");
      btn.disabled = false;
      btn.textContent = "Save Class to Database & Open My Study Hub â†’";
      return;
    }

    localStorage.setItem("bp_subjects", JSON.stringify(chosenCfg.defaultSubs));
    saveCurrentUser(newProfile);

    await sendInstantEmail("New Student Registered (" + _pickedOnboardingClass + "): " + nameVal, {
      Event: "Student Class Onboarding & Sign-In",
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
    var pr = getClassPricing(classKey);
    ind.textContent = "Selected: " + MULTI_CLASS_CATALOG[classKey].label + " (Pro: Rs " + pr.pro + " | Topper VIP: Rs " + pr.topper + ")";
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
  var currentClass = getSelectedStudentClass() || "Class 10";
  var custom = JSON.parse(localStorage.getItem("bp_mocktests") || "[]");
  var defaults = (typeof STUDY_DATA !== "undefined" && STUDY_DATA.defaultMockTests) ? STUDY_DATA.defaultMockTests : [];
  var combined = custom.concat(defaults);
  return combined.filter(function (t) {
    if (!t.targetClass) return currentClass === "Class 10";
    return t.targetClass === "All" || t.targetClass === currentClass;
  });
}

function getTopperNotes() {
  var currentClass = getSelectedStudentClass() || "Class 10";
  var custom = JSON.parse(localStorage.getItem("bp_toppernotes") || "[]");
  var defaults = (typeof STUDY_DATA !== "undefined" && STUDY_DATA.fiveMinNotes) ? STUDY_DATA.fiveMinNotes : [];
  var combined = custom.concat(defaults);
  return combined.filter(function (n) {
    if (!n.targetClass) return currentClass === "Class 10";
    return n.targetClass === "All" || n.targetClass === currentClass;
  });
}

function getSamplePapers() {
  var currentClass = getSelectedStudentClass() || "Class 10";
  var custom = JSON.parse(localStorage.getItem("bp_samplepapers") || "[]");
  return custom.filter(function (sp) {
    return !sp.targetClass || sp.targetClass === "All" || sp.targetClass === currentClass;
  });
}

function applyDynamicClassPricingOnPage() {
  if (window.location.pathname.indexOf("pricing.html") === -1) return;
  var currentCls = getSelectedStudentClass() || "Class 10";
  var clsCfg = MULTI_CLASS_CATALOG[currentCls] || MULTI_CLASS_CATALOG["Class 10"];
  var prices = getClassPricing(currentCls);

  var heroP = document.querySelector(".hero p");
  if (heroP) {
    heroP.innerHTML = 'Showing customized membership plans for <strong style="color:var(--cyan-electric);">' + clsCfg.label + ' (' + clsCfg.streamTag + ')</strong>. Membership unlocks resources strictly for this class.';
  }

  var allCards = document.querySelectorAll(".card");
  for (var i = 0; i < allCards.length; i++) {
    var card = allCards[i];
    var html = card.innerHTML;
    if (html.indexOf("Pro Scholar") !== -1 || html.indexOf("₹29") !== -1) {
      card.innerHTML = html
        .replace(/₹29/g, "₹" + prices.pro)
        .replace(/Rs 29/g, "Rs " + prices.pro)
        .replace(/29\)/g, prices.pro + ")");
    }
    if (html.indexOf("Topper VIP") !== -1 || html.indexOf("₹49") !== -1) {
      card.innerHTML = card.innerHTML
        .replace(/₹49/g, "₹" + prices.topper)
        .replace(/Rs 49/g, "Rs " + prices.topper)
        .replace(/49\)/g, prices.topper + ")");
    }
  }
}

function initLiveActivityTicker() {
  var navbar = document.querySelector(".navbar");
  if (!navbar || document.getElementById("liveActivityTicker") || window.location.pathname.indexOf("admin.html") !== -1) return;

  var user = getCurrentUser();
  var currentCls = getSelectedStudentClass() || "Class 10";
  var clsCfg = MULTI_CLASS_CATALOG[currentCls] || MULTI_CLASS_CATALOG["Class 10"];
  var prices = getClassPricing(currentCls);
  var topLeaderName = (clsCfg.leaders && clsCfg.leaders[0]) ? clsCfg.leaders[0].name : "Aarav S.";
  var activeTier = getActiveClassTier(user);

  var userPersonalFeed = user
    ? '<span class="ticker-item"><span class="ticker-dot"></span>Welcome, <strong>' + user.name.split(" ")[0] + ' (' + clsCfg.label + ')</strong>! Active Class Tier: <strong>' + activeTier.toUpperCase() + '</strong></span>'
    : '<span class="ticker-item"><span class="ticker-dot"></span><strong>' + clsCfg.label + ' Scholars</strong> are actively running 25-min Pomodoro sprints right now!</span>';

  var tickerHTML = '<div class="live-ticker-wrap" id="liveActivityTicker">' +
    '<div class="live-ticker-track">' +
      userPersonalFeed +
      '<span class="ticker-item">🏆 <strong>' + topLeaderName + '</strong> is #1 on the <strong>' + clsCfg.label + ' Leaderboard</strong> this week!</span>' +
      '<span class="ticker-item">⚡ Unlock <strong>' + clsCfg.label + ' Pro (Rs ' + prices.pro + ')</strong> &amp; <strong>Topper VIP (Rs ' + prices.topper + ')</strong></span>' +
      '<span class="ticker-item">🎟️ Use Coupon <strong>SPARSH20</strong> for an instant <strong>20% OFF</strong>!</span>' +
    '</div>' +
  '</div>';

  navbar.insertAdjacentHTML("afterend", tickerHTML);
}

function initSmallCornerChatbot() {
  if (document.getElementById("bpChatFab") || window.location.pathname.indexOf("admin.html") !== -1) return;

  var currentCls = getSelectedStudentClass() || "Class 10";
  var clsCfg = MULTI_CLASS_CATALOG[currentCls] || MULTI_CLASS_CATALOG["Class 10"];
  var prices = getClassPricing(currentCls);
  var user = getCurrentUser();
  var studentInfo = user ? " (Name: " + user.name + ", Class: " + currentCls + ")" : "";
  var waUrl = "https://wa.me/918302491321?text=" + encodeURIComponent("Hi Sparsh Team! I need help with Sparsh BoardPrep" + studentInfo + ".");

  var fab = document.createElement("button");
  fab.id = "bpChatFab";
  fab.className = "bp-chat-fab";
  fab.title = "Ask Sparsh AI Study Buddy";
  fab.innerHTML = "🤖";
  fab.onclick = function () {
    var win = document.getElementById("bpChatWindow");
    if (win) win.classList.toggle("open");
  };

  var win = document.createElement("div");
  win.id = "bpChatWindow";
  win.className = "bp-chat-window";
  win.innerHTML = '<div class="bp-chat-header">' +
      '<div>' +
        '<strong style="font-size:0.88rem;color:#fff;">⚡ Sparsh AI Buddy</strong>' +
        '<div style="font-size:0.68rem;color:var(--cyan-electric);">' + clsCfg.label + ' Mentor · Online</div>' +
      '</div>' +
      '<div style="display:flex;gap:6px;align-items:center;">' +
        '<a href="' + waUrl + '" target="_blank" rel="noopener" class="badge badge-pro" style="text-decoration:none;font-size:0.66rem;padding:4px 7px;">💬 WhatsApp Admin</a>' +
        '<button type="button" onclick="document.getElementById(\'bpChatWindow\').classList.remove(\'open\')" style="background:none;border:none;color:#94a3b8;font-size:1.1rem;cursor:pointer;">✕</button>' +
      '</div>' +
    '</div>' +
    '<div class="bp-chat-body" id="bpChatBody">' +
      '<div class="bp-msg bp-msg-bot">Hi ' + (user ? user.name.split(" ")[0] : "Scholar") + '! 👋 I am your <strong>' + clsCfg.label + ' AI Study Buddy</strong>. Ask me any doubt, formula, study plan, or tap a quick topic below:</div>' +
    '</div>' +
    '<div class="bp-chat-chips">' +
      '<span class="bp-chip" onclick="window.askBotChip(\'important\')">📚 Important Chaps</span>' +
      '<span class="bp-chip" onclick="window.askBotChip(\'timetable\')">⏳ 7-Day Plan</span>' +
      '<span class="bp-chip" onclick="window.askBotChip(\'pricing\')">💎 Plan Price &amp; Coupon</span>' +
      '<span class="bp-chip" onclick="window.askBotChip(\'tips\')">🔥 95% Topper Tip</span>' +
    '</div>' +
    '<form class="bp-chat-input-bar" onsubmit="window.handleBotSubmit(event)">' +
      '<input type="text" id="bpChatInput" class="input" placeholder="Ask any ' + clsCfg.label + ' doubt..." style="padding:7px 10px;font-size:0.8rem;" required />' +
      '<button type="submit" class="btn btn-electric" style="padding:7px 12px;font-size:0.8rem;">Send</button>' +
    '</form>';

  document.body.appendChild(fab);
  document.body.appendChild(win);
}

function appendBotExchange(userText, botReplyHtml) {
  var body = document.getElementById("bpChatBody");
  if (!body) return;

  var uDiv = document.createElement("div");
  uDiv.className = "bp-msg bp-msg-user";
  uDiv.textContent = userText;
  body.appendChild(uDiv);

  var bDiv = document.createElement("div");
  bDiv.className = "bp-msg bp-msg-bot";
  bDiv.innerHTML = botReplyHtml;
  body.appendChild(bDiv);

  body.scrollTop = body.scrollHeight;
}

window.askBotChip = function (topic) {
  var currentCls = getSelectedStudentClass() || "Class 10";
  var clsCfg = MULTI_CLASS_CATALOG[currentCls] || MULTI_CLASS_CATALOG["Class 10"];
  var prices = getClassPricing(currentCls);

  if (topic === "important") {
    var subList = clsCfg.defaultSubs.join(", ");
    appendBotExchange(
      "Most important chapters for " + clsCfg.label + "?",
      "For <strong>" + clsCfg.label + "</strong> (" + subList + "), start by ticking off the first 3 high-weightage chapters in your Study Hub checklist and take the 10-Mark MCQ Mock Test in the Vault!"
    );
  } else if (topic === "timetable") {
    appendBotExchange(
      "Give me a 7-Day Revision Plan",
      "<strong>⚡ 7-Day Topper Sprint (" + clsCfg.label + "):</strong><br>• Days 1–3: 2 Pomodoro sprints/day on Core Numericals/Concepts.<br>• Days 4–5: Revise Cheat Sheets &amp; 5-Min Notes.<br>• Days 6–7: Solve 2 Full Sample Papers in Vault!"
    );
  } else if (topic === "pricing") {
    appendBotExchange(
      "What is the price & coupon for " + clsCfg.label + "?",
      "For <strong>" + clsCfg.label + "</strong>:<br>• <strong>Pro Scholar:</strong> Rs " + prices.pro + "<br>• <strong>Topper VIP:</strong> Rs " + prices.topper + "<br>🎁 Use code <strong>SPARSH20</strong> on <a href='pricing.html' style='color:var(--cyan-electric);'>Plans &amp; Coupons</a> for 20% OFF!"
    );
  } else if (topic === "tips") {
    appendBotExchange(
      "How to score 95%+ in exams?",
      "Topper Rule: Never study passively for more than 25 mins. Use our <strong>25-Min Pomodoro Timer</strong>, write keywords in <strong>My Notes</strong>, and review <strong>5-Min Before Exam VIP Notes</strong>!"
    );
  }
};

window.handleBotSubmit = function (e) {
  e.preventDefault();
  var inp = document.getElementById("bpChatInput");
  var q = inp.value.trim();
  if (!q) return;
  inp.value = "";

  var lower = q.toLowerCase();
  var currentCls = getSelectedStudentClass() || "Class 10";
  var clsCfg = MULTI_CLASS_CATALOG[currentCls] || MULTI_CLASS_CATALOG["Class 10"];
  var prices = getClassPricing(currentCls);
  var reply = "";

  if (lower.indexOf("price") !== -1 || lower.indexOf("cost") !== -1 || lower.indexOf("plan") !== -1 || lower.indexOf("coupon") !== -1) {
    reply = "For <strong>" + clsCfg.label + "</strong>, Pro is <strong>Rs " + prices.pro + "</strong> and Topper VIP is <strong>Rs " + prices.topper + "</strong>. Apply coupon <strong>SPARSH20</strong> on the <a href='pricing.html' style='color:var(--cyan-electric);'>Pricing Page</a>!";
  } else if (lower.indexOf("sample paper") !== -1 || lower.indexOf("pdf") !== -1 || lower.indexOf("cheat") !== -1) {
    reply = "All <strong>" + clsCfg.label + " Solved Sample Papers &amp; Cheat Sheets</strong> are available inside <a href='vault.html' style='color:var(--cyan-electric);'>Vault &amp; Mock Tests</a>!";
  } else if (lower.indexOf("mock") !== -1 || lower.indexOf("test") !== -1 || lower.indexOf("mcq") !== -1) {
    reply = "You can attempt <strong>" + clsCfg.label + " MCQ Mock Tests</strong> with instant score calculation inside <a href='vault.html' style='color:var(--cyan-electric);'>Vault &amp; Mock Tests</a>.";
  } else {
    reply = "Great question on <strong>" + q + "</strong> (" + clsCfg.label + ")! 💡 Key Exam Tip: Break this topic into definition, core formula/rule, and 1 solved example. Save its summary in <a href='notes.html' style='color:var(--cyan-electric);'>My Notes</a> or check the Vault Cheat Sheet!";
  }

  appendBotExchange(q, reply);
};

async function initViralConversionWidgets() {
  var isHomePage = window.location.pathname === "/" || window.location.pathname.indexOf("index.html") !== -1;
  var mainContainer = document.querySelector("main.container") || document.querySelector("main");
  if (!isHomePage || !mainContainer || document.getElementById("viralWidgetsSection")) return;

  var user = getCurrentUser();
  var currentCls = getSelectedStudentClass() || "Class 10";
  var clsCfg = MULTI_CLASS_CATALOG[currentCls] || MULTI_CLASS_CATALOG["Class 10"];
  var prices = getClassPricing(currentCls);

  var customTeasers = JSON.parse(localStorage.getItem("bp_custom_teasers") || "{}");
  var teaserObj = customTeasers[currentCls] || clsCfg.teaser;

  var classLeaders = (clsCfg.leaders || []).slice();

  try {
    var res = await fetch(CONFIG.API_BASE_URL + "/leaderboard?studentClass=" + encodeURIComponent(currentCls));
    var data = await res.json();
    if (data && data.success && Array.isArray(data.leaders)) {
      for (var d = 0; d < data.leaders.length; d++) {
        var dbStu = data.leaders[d];
        if (dbStu && dbStu.name) {
          var stuTier = getActiveClassTier(dbStu).toUpperCase();
          classLeaders.push({
            name: dbStu.name.split(" ")[0] + " (" + clsCfg.label + ")",
            mins: Math.max(dbStu.studyMinutes || 25, 25),
            chaps: (dbStu.completedChapters || []).length || 2,
            tier: stuTier
          });
        }
      }
    }
  } catch (e) {
    if (user && user.name) {
      classLeaders.push({
        name: user.name.split(" ")[0] + " (You)",
        mins: Math.max(user.studyMinutes || 25, 25),
        chaps: (user.completedChapters || []).length || 2,
        tier: getActiveClassTier(user).toUpperCase()
      });
    }
  }

  classLeaders.sort(function (a, b) { return b.mins - a.mins; });
  var top5 = classLeaders.slice(0, 5);
  var medals = ["🥇", "🥈", "🥉", "⚡", "⚡"];
  var rowsHtml = "";

  for (var i = 0; i < top5.length; i++) {
    var s = top5[i];
    rowsHtml += '<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 12px;background:rgba(255,255,255,0.03);border:1px solid rgba(0,242,254,0.18);border-radius:10px;">' +
      '<div><strong>' + medals[i] + " " + (i + 1) + ". " + s.name + '</strong> <span class="badge badge-' + s.tier.toLowerCase() + '" style="margin-left:6px;font-size:0.68rem;">' + s.tier + '</span></div>' +
      '<div style="text-align:right;font-size:0.82rem;color:#a5f3fc;"><strong>' + s.mins + ' mins</strong> · ' + s.chaps + ' chaps</div>' +
    '</div>';
  }

  var optionsHtml = "";
  for (var j = 0; j < teaserObj.options.length; j++) {
    var isRight = (j === Number(teaserObj.correctIndex));
    optionsHtml += '<button class="btn btn-outline" style="text-align:left;justify-content:flex-start;" onclick="window.checkDailyQuiz(this, ' + isRight + ')">' + teaserObj.options[j] + '</button>';
  }

  window._currentTeaserExplanation = teaserObj.explanation || "Great attempt! Unlock full chapter-wise MCQs in Pro.";
  window._currentTeaserCorrectText = teaserObj.options[teaserObj.correctIndex] || "";
  window._currentClassProPrice = prices.pro;

  var section = document.createElement("section");
  section.id = "viralWidgetsSection";
  section.className = "grid-2";
  section.style.marginTop = "28px";

  section.innerHTML = '<div class="card">' +
      '<span class="badge badge-pro">🔥 ' + clsCfg.label.toUpperCase() + ' DAILY TEASER</span>' +
      '<h3 style="margin:8px 0;">1-Click Question: ' + teaserObj.subject + '</h3>' +
      '<p style="font-size:0.92rem;color:#e2e8f0;margin-bottom:14px;"><strong>Q:</strong> ' + teaserObj.question + '</p>' +
      '<div style="display:grid;gap:8px;" id="dailyQuizOptions">' + optionsHtml + '</div>' +
      '<div id="dailyQuizFeedback" style="display:none;margin-top:14px;padding:12px;border-radius:10px;background:rgba(0,242,254,0.08);border:1px solid var(--border-cyan);"></div>' +
    '</div>' +
    '<div class="card">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        '<span class="badge badge-topper">🏆 ' + clsCfg.label.toUpperCase() + ' LEADERBOARD</span>' +
        '<small style="color:var(--text-muted);font-size:0.75rem;">Live Class Rank</small>' +
      '</div>' +
      '<h3 style="margin:8px 0;">Top 5 ' + clsCfg.label + ' Scholars</h3>' +
      '<p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:12px;">Compete with students in your exact class &amp; stream!</p>' +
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

  var exp = window._currentTeaserExplanation || "";
  var ans = window._currentTeaserCorrectText || "";
  var pr = window._currentClassProPrice || 29;

  if (isCorrect) {
    btnEl.style.borderColor = "#10b981";
    btnEl.style.background = "rgba(16,185,129,0.2)";
    box.innerHTML = '<strong style="color:#10b981;">✅ Spot On! (+1 Mark)</strong>' +
      '<p style="font-size:0.84rem;margin:6px 0 10px;">' + exp + '</p>' +
      '<a href="pricing.html" class="btn btn-electric" style="width:100%;">Unlock All Chapter Mock Tests &amp; Cheat Sheets (Rs ' + pr + ') →</a>';
  } else {
    btnEl.style.borderColor = "#ef4444";
    btnEl.style.background = "rgba(239,68,68,0.2)";
    box.innerHTML = '<strong style="color:#f87171;">❌ Close! Correct Answer: ' + ans + '</strong>' +
      '<p style="font-size:0.84rem;margin:6px 0 10px;">' + exp + '</p>' +
      '<a href="pricing.html" class="btn btn-electric" style="width:100%;">Master All Concepts with Pro Cheat Sheets (Rs ' + pr + ') →</a>';
  }
  box.style.display = "block";
};

// Automatic Website View, Unique Visitor & Live Student Name Tracker
function initWebsiteTrafficTracker() {
  if (window.location.pathname.indexOf("admin.html") !== -1) return;

  var vid = localStorage.getItem("bp_visitor_id");
  var isNew = false;
  if (!vid) {
    vid = "v_" + Date.now() + "_" + Math.random().toString(36).substring(2, 8);
    localStorage.setItem("bp_visitor_id", vid);
    isNew = true;
  }

  function pingTrafficServer(heartbeatOnly) {
    var u = getCurrentUser();
    var pageName = window.location.pathname.split("/").pop() || "index.html";

    fetch(CONFIG.API_BASE_URL + "/portal/track-visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        visitorId: vid,
        name: (u && u.name) ? u.name : "Guest Scholar (Not Signed In)",
        email: (u && u.email) ? u.email : "-",
        studentClass: (u && u.studentClass) ? u.studentClass : (getSelectedStudentClass() || "Class 10"),
        tier: u ? getActiveClassTier(u) : "free",
        page: pageName,
        isNewVisitor: isNew && !heartbeatOnly,
        isHeartbeat: Boolean(heartbeatOnly)
      })
    }).catch(function () {});
    isNew = false;
  }

  pingTrafficServer(false);

  setInterval(function () {
    if (document.visibilityState === "visible") {
      pingTrafficServer(true);
    }
  }, 30000);
}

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
  applyDynamicClassPricingOnPage();
  initLiveActivityTicker();
  initSmallCornerChatbot();
  initViralConversionWidgets();
  initWebsiteTrafficTracker();
});
