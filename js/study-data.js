const STUDY_DATA = {
  // 1. ALL CLASS 10 SUBJECTS & FULL CHAPTER LIST
  subjects: {
    Maths: {
      name: "Mathematics (Standard / Basic)",
      chapters: [
        "Ch 1: Real Numbers (HCF/LCM & Irrationality Proofs)",
        "Ch 2: Polynomials (Zeroes & Coefficients)",
        "Ch 3: Pair of Linear Equations in Two Variables",
        "Ch 4: Quadratic Equations (Nature of Roots & Formula)",
        "Ch 5: Arithmetic Progressions (nth Term & Sum)",
        "Ch 6: Triangles (BPT Theorem & Similarity)",
        "Ch 7: Coordinate Geometry (Distance & Section Formula)",
        "Ch 8: Introduction to Trigonometry (Identities)",
        "Ch 9: Some Applications of Trigonometry (Heights & Distances)",
        "Ch 10: Circles (Tangent Theorems)",
        "Ch 11: Areas Related to Circles (Sectors & Segments)",
        "Ch 12: Surface Areas and Volumes (Combination of Solids)",
        "Ch 13: Statistics (Mean, Median, Mode & Empirical Formula)",
        "Ch 14: Probability (Coins, Dice, Cards)"
      ]
    },
    Science: {
      name: "Science (Physics, Chemistry, Biology)",
      chapters: [
        "Ch 1: Chemical Reactions and Equations",
        "Ch 2: Acids, Bases and Salts (pH & Important Compounds)",
        "Ch 3: Metals and Non-Metals (Ionic Bonds & Extraction)",
        "Ch 4: Carbon and its Compounds (Homologous Series, Soap/Ester)",
        "Ch 5: Life Processes (Nutrition, Respiration, Circulation, Excretion)",
        "Ch 6: Control and Coordination (Brain, Reflex, Hormones)",
        "Ch 7: How do Organisms Reproduce? (Asexual & Sexual)",
        "Ch 8: Heredity (Mendel's Crosses & Sex Determination)",
        "Ch 9: Light – Reflection and Refraction (Mirror/Lens Numericals)",
        "Ch 10: The Human Eye and the Colourful World (Defects & Prism)",
        "Ch 11: Electricity (Ohm's Law, Series/Parallel, Heating Effect)",
        "Ch 12: Magnetic Effects of Electric Current (Solenoid, Fleming's Rule)",
        "Ch 13: Our Environment (10% Law, Biomagnification, Ozone)"
      ]
    },
    SST: {
      name: "Social Science (History, Geo, Civics, Eco)",
      chapters: [
        "History Ch 1: The Rise of Nationalism in Europe",
        "History Ch 2: Nationalism in India (1915-1947 + Map)",
        "History Ch 3: The Making of a Global World",
        "History Ch 4: Print Culture and the Modern World",
        "Geo Ch 1: Resources and Development (Soil Types)",
        "Geo Ch 2: Forest and Wildlife Resources",
        "Geo Ch 3: Water Resources (Dams Map Work)",
        "Geo Ch 4: Agriculture (Kharif/Rabi & Crops)",
        "Geo Ch 5: Minerals and Energy Resources",
        "Geo Ch 6: Manufacturing Industries",
        "Civics Ch 1: Power Sharing (Belgium & Sri Lanka)",
        "Civics Ch 2: Federalism (3 Lists & Decentralisation)",
        "Civics Ch 3: Gender, Religion and Caste",
        "Civics Ch 4: Political Parties (National vs Regional)",
        "Civics Ch 5: Outcomes of Democracy",
        "Eco Ch 1: Development (Per Capita Income, BMI, HDI)",
        "Eco Ch 2: Sectors of the Indian Economy (Primary, Secondary, Tertiary)",
        "Eco Ch 3: Money and Credit (SHGs, RBI, Collateral)",
        "Eco Ch 4: Globalisation and the Indian Economy"
      ]
    },
    English: {
      name: "English Language & Literature",
      chapters: [
        "Reading: Discursive & Case-Based Factual Passages",
        "Writing: Formal Letter (Editor, Complaint, Order, Inquiry)",
        "Writing: Analytical Paragraph (Data/Chart/Cue Based)",
        "Grammar: Tenses, Modals, Subject-Verb Concord, Reported Speech",
        "First Flight Prose: A Letter to God, Nelson Mandela, Anne Frank, Coorg, Valli, Buddha",
        "First Flight Poems: Dust of Snow, Fire & Ice, Tiger in the Zoo, Ball Poem, Amanda, Trees",
        "Footprints Without Feet: Triumph of Surgery, Thief's Story, Griffin, Bholi, Necklace, Matilda"
      ]
    },
    Hindi: {
      name: "Hindi (Course A & B)",
      chapters: [
        "व्याकरण: पदबंध / रचना के आधार पर वाक्य भेद / वाच्य / अलंकार",
        "लेखन: औपचारिक एवं अनौपचारिक पत्र लेखन",
        "लेखन: अनुच्छेद लेखन (120 शब्द) एवं विज्ञापन लेखन",
        "लेखन: सूचना लेखन / ई-मेल लेखन / संदेश लेखन",
        "साहित्य (गद्य एवं पद्य): मुख्य पाठ एवं कवि परिचय"
      ]
    },
    IT_AI: {
      name: "IT (402) / Artificial Intelligence (417)",
      chapters: [
        "Part A: Communication, Self-Management & ICT Skills",
        "Part A: Entrepreneurial & Green Skills (SDGs)",
        "IT 402: Digital Documentation (Styles, TOC, Mail Merge)",
        "IT 402: Electronic Spreadsheet (Subtotals, Goal Seek, Macros)",
        "IT 402: DBMS (SQL Commands, Primary/Foreign Key)",
        "AI 417: AI Project Cycle, Evaluation Metrics (Precision, Recall, F1)"
      ]
    },
    Sanskrit: {
      name: "Sanskrit (संस्कृतम्)",
      chapters: [
        "अपठित-अवबोधनम् एवं पत्र-लेखनम् (मञ्जूषा आधारित)",
        "चित्र-वर्णनम् एवं संस्कृत-अनुवादः",
        "व्याकरणम्: सन्धिः, समासः, प्रत्ययाः, वाच्यपरिवर्तनम्, समयलेखनम्",
        "शेमुषी (पठित-अवबोधनम्): श्लोक-अन्वयः एवं प्रश्ननिर्माणम्"
      ]
    }
  },

  // 2. PRO TIER (₹29): MASTER CHEAT SHEETS
  cheatSheets: [
    {
      id: "cs-maths",
      title: "📐 Complete Maths All-Chapters Formula Cheat Sheet",
      tier: "pro",
      badge: "PRO ₹29 CHEAT SHEET",
      content: `
        <h2>Maths Class 10 Master Formula Sheet</h2>
        <p><strong>1. Real Numbers:</strong> HCF(a,b) × LCM(a,b) = a × b</p>
        <p><strong>2. Polynomials:</strong> For ax² + bx + c: Sum (α+β) = -b/a | Product (αβ) = c/a | Quadratic = k[x² - (α+β)x + αβ]</p>
        <p><strong>3. Quadratic Equations:</strong> x = [-b ± √(b² - 4ac)] / 2a | D = b² - 4ac (D>0: 2 distinct real roots, D=0: equal roots, D<0: no real roots)</p>
        <p><strong>4. Arithmetic Progression:</strong> aₙ = a + (n-1)d | Sₙ = (n/2)[2a + (n-1)d] = (n/2)[a + l]</p>
        <p><strong>5. Coordinate Geometry:</strong> Distance = √[(x₂-x₁)² + (y₂-y₁)²] | Section = [(m₁x₂+m₂x₁)/(m₁+m₂), (m₁y₂+m₂y₁)/(m₁+m₂)]</p>
        <p><strong>6. Trigonometry:</strong> sin²θ + cos²θ = 1 | 1 + tan²θ = sec²θ | 1 + cot²θ = cosec²θ</p>
        <p><strong>7. Mensuration:</strong> Cone CSA = πrl | Sphere SA = 4πr², Vol = (4/3)πr³ | Cylinder Vol = πr²h | Sector Area = (θ/360)πr²</p>
        <p><strong>8. Statistics:</strong> 3 Median = Mode + 2 Mean</p>
      `
    },
    {
      id: "cs-science",
      title: "⚡ Science Equations, Physics Laws & Bio Diagrams Sheet",
      tier: "pro",
      badge: "PRO ₹29 CHEAT SHEET",
      content: `
        <h2>Science Class 10 Complete Cheat Sheet</h2>
        <p><strong>Chemistry Important Compounds:</strong></p>
        <ul>
          <li>Bleaching Powder: Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O</li>
          <li>Baking Soda: NaCl + H₂O + CO₂ + NH₃ → NH₄Cl + NaHCO₃</li>
          <li>Plaster of Paris: CaSO₄·2H₂O --(373K)--> CaSO₄·½H₂O + 1½H₂O</li>
          <li>Esterification: CH₃COOH + C₂H₅OH --(Acid)--> CH₃COOC₂H₅ (Sweet smell) + H₂O</li>
        </ul>
        <p><strong>Physics Numericals Vault:</strong></p>
        <ul>
          <li>Mirror Formula: 1/v + 1/u = 1/f | Magnification m = -v/u = h'/h</li>
          <li>Lens Formula: 1/v - 1/u = 1/f | Power P = 1/f(m) = 100/f(cm) Dioptre</li>
          <li>Electricity: V = IR | R = ρ(L/A) | P = VI = I²R = V²/R | Heat H = I²Rt</li>
        </ul>
      `
    },
    {
      id: "cs-english-it",
      title: "✍️ English Formats + Hindi + IT/AI Rapid Cheat Sheet",
      tier: "pro",
      badge: "PRO ₹29 CHEAT SHEET",
      content: `
        <h2>English, Hindi & IT/AI Scoring Formats</h2>
        <p><strong>Formal Letter to Editor Format (5 Marks):</strong> Sender's Address → Date (e.g., 15 February 2027) → The Editor, Newspaper Name, City → Subject → Salutation (Sir/Madam) → Para 1 (Purpose) → Para 2 (Issue & Impact) → Para 3 (Suggestions & "Through the columns of your esteemed newspaper...") → Yours sincerely.</p>
        <p><strong>IT 402 & AI 417 Golden Keywords:</strong> Primary Key (Unique + Not Null), Mail Merge (Main Doc + Data Source), Goal Seek (Back-solving single variable), F1 Score = 2 × (Precision × Recall) / (Precision + Recall).</p>
      `
    }
  ],

  // 3. TOPPER VIP TIER (₹49): SOLVED SAMPLE PAPERS
  samplePapers: [
    {
      id: "sp-maths",
      title: "🏆 CBSE Class 10 Maths Full Solved Blueprint Paper (With Step Marking)",
      tier: "topper",
      badge: "TOPPER VIP ₹49 PAPER",
      content: `
        <h2>Class 10 Maths Board Sample Paper (High-Yield Questions + Solutions)</h2>
        <p><strong>Q1 (3 Marks - Real Numbers): Prove that √5 is an irrational number.</strong><br>
        <em>Topper Solution:</em> Assume √5 = a/b where a, b are co-prime integers (b≠0). Squaring both sides: 5b² = a² ⇒ 5 divides a² ⇒ 5 divides a. Let a = 5c. Then 5b² = 25c² ⇒ b² = 5c² ⇒ 5 divides b. Thus a and b have 5 as a common factor, contradicting co-prime assumption. Hence √5 is irrational.</p>
        <p><strong>Q2 (5 Marks - Triangles): State and prove Basic Proportionality Theorem (Thales Theorem).</strong><br>
        <em>Topper Solution:</em> Statement (1M) + Given/To Prove/Construction of perpendiculars EN⊥AB and DM⊥AC & join BE, CD (1.5M) + Ratio of areas of ΔADE and ΔBDE = AD/DB and ΔADE/ΔCDE = AE/EC (2M) + Since ΔBDE and ΔCDE are on same base DE and between same parallels, ar(BDE)=ar(CDE) ⇒ AD/DB = AE/EC (0.5M).</p>
        <p><strong>Q3 (5 Marks - Heights & Distances):</strong> The angle of elevation of a cloud from a point 60m above a lake is 30° and the angle of depression of the reflection of the cloud in the lake is 60°. Find the height of the cloud.<br>
        <em>Topper Solution:</em> Let height of cloud be H. In ΔAPC, tan 30° = (H-60)/x ⇒ x = √3(H-60). In ΔAPC', tan 60° = (H+60)/x ⇒ √3 = (H+60)/[√3(H-60)] ⇒ 3(H-60) = H+60 ⇒ 2H = 240 ⇒ <strong>H = 120 metres</strong>.</p>
      `
    },
    {
      id: "sp-science",
      title: "🏆 Science Competency & Case-Study Solved Board Paper",
      tier: "topper",
      badge: "TOPPER VIP ₹49 PAPER",
      content: `
        <h2>Class 10 Science Solved Board Sample Paper</h2>
        <p><strong>Q1 (3 Marks - Electricity):</strong> Three resistors 2Ω, 3Ω, and 6Ω are given. How do you connect them to get (a) 4Ω and (b) 1Ω total resistance?<br>
        <em>Topper Solution:</em> (a) Connect 3Ω and 6Ω in parallel: 1/Rp = 1/3 + 1/6 = 1/2 ⇒ Rp = 2Ω. Now connect this in series with 2Ω: R = 2Ω + 2Ω = <strong>4Ω</strong>.<br>
        (b) Connect all three in parallel: 1/Rp = 1/2 + 1/3 + 1/6 = 6/6 ⇒ <strong>Rp = 1Ω</strong>.</p>
        <p><strong>Q2 (5 Marks - Life Processes):</strong> Explain Double Circulation in human beings and why it is necessary.<br>
        <em>Topper Solution:</em> Blood passes through the heart twice in one complete cycle: (1) Pulmonary Circulation (Right Ventricle → Lungs → Left Atrium) and (2) Systemic Circulation (Left Ventricle → Body Organs → Right Atrium). It prevents mixing of oxygenated and deoxygenated blood, ensuring high energy supply to maintain constant body temperature in mammals/birds.</p>
      `
    },
    {
      id: "sp-sst",
      title: "🏆 SST 80-Mark Paper + Guaranteed 5-Mark Map Work Vault",
      tier: "topper",
      badge: "TOPPER VIP ₹49 PAPER",
      content: `
        <h2>Social Science Guaranteed Map Work & 5-Mark Answers</h2>
        <p><strong>Guaranteed History Map Locations (2 Marks):</strong></p>
        <ul>
          <li><strong>Calcutta (Sep 1920), Nagpur (Dec 1920), Madras (1927):</strong> Indian National Congress Sessions.</li>
          <li><strong>Champaran (Bihar):</strong> Indigo Planters Movement | <strong>Kheda (Gujarat):</strong> Peasant Satyagraha | <strong>Ahmedabad:</strong> Cotton Mill Workers | <strong>Dandi (Gujarat):</strong> Civil Disobedience Salt March | <strong>Amritsar:</strong> Jallianwala Bagh.</li>
        </ul>
        <p><strong>Guaranteed Geography Map Locations (3 Marks):</strong></p>
        <ul>
          <li><strong>Dams:</strong> Salal (J&K), Bhakra Nangal (HP/Punjab), Tehri (Uttarakhand), Rana Pratap Sagar (Rajasthan), Sardar Sarovar (Gujarat), Hirakud (Odisha).</li>
          <li><strong>Nuclear Plants:</strong> Narora (UP), Kakrapara (Gujarat), Tarapur (Maharashtra), Kalpakkam (TN).</li>
        </ul>
      `
    }
  ],

  // 4. TOPPER VIP TIER (₹49): 5-MINUTE LAST-MINUTE EXAM CENTER REVISION NOTES
  fiveMinNotes: [
    {
      id: "rev-maths",
      subject: "Maths",
      title: "⚡ 5-Min Before Exam: Maths Zero-Mistake Checklist",
      bullets: [
        "Always write units (cm, m², cm³) in Surface Area & Volume answers (1/2 mark penalty otherwise).",
        "In Trigonometry proving questions, convert everything into sin θ and cos θ if stuck.",
        "Angle of Depression = Angle of Elevation (alternate interior angles)—always draw the horizontal dotted line at the top!",
        "Check if the question asks for Diameter or Radius before putting r in πr².",
        "Empirical Formula: 3 Median = Mode + 2 Mean. Probability is NEVER negative or > 1."
      ]
    },
    {
      id: "rev-science",
      subject: "Science",
      title: "⚡ 5-Min Before Exam: Science Last-Look Revision",
      bullets: [
        "Concave Mirror & Concave Lens ALWAYS have negative (-ve) focal length (f). Convex Mirror & Convex Lens ALWAYS have positive (+ve) focal length.",
        "Ammeter is connected in Series (low resistance); Voltmeter in Parallel (high resistance).",
        "Oxidation = Gain of O / Loss of H | Reduction = Loss of O / Gain of H.",
        "Functional Groups: -OH (Alcohol: -ol), -CHO (Aldehyde: -al), -CO- (Ketone: -one), -COOH (Carboxylic Acid: -oic acid).",
        "Mendel's Monohybrid Phenotypic Ratio = 3:1 (Genotypic = 1:2:1) | Dihybrid Ratio = 9:3:3:1."
      ]
    },
    {
      id: "rev-sst",
      subject: "SST",
      title: "⚡ 5-Min Before Exam: SST Dates & Keywords Flash",
      bullets: [
        "1815: Treaty of Vienna (Metternich) | 1871: Unification of Germany (Otto von Bismarck) & Italy.",
        "1919: Rowlatt Act & Jallianwala Bagh (13 April) | 1920: Non-Cooperation | 1922: Chauri Chaura Halt | 1930: Dandi March & Civil Disobedience.",
        "Alluvial Soil: Most fertile (Khadar = New, Bangar = Old) | Black/Regur Soil: Best for Cotton.",
        "Belgium: Accommodation (Equal Dutch & French ministers) | Sri Lanka: Majoritarianism (1956 Sinhala Act).",
        "RBI supervises formal loans; SHGs (15-20 rural women) overcome lack of collateral."
      ]
    },
    {
      id: "rev-eng-hindi-it",
      subject: "English / Hindi / IT",
      title: "⚡ 5-Min Before Exam: Languages & IT/AI Quick Flash",
      bullets: [
        "English Analytical Paragraph: NEVER add your own personal opinion; use phrases like 'The chart illustrates...', 'A striking comparison reveals...'.",
        "Hindi Vigyapan (Advertisement): Always draw a neat Rectangular Box around the ad and include a catchy rhyming slogan + contact details.",
        "IT 402 SQL: SELECT * FROM Table WHERE Marks > 80 ORDER BY Name ASC; (DDL = CREATE, ALTER, DROP | DML = SELECT, INSERT, UPDATE, DELETE)."
      ]
    }
  ],

  // 5. DEFAULT 10-MARK MCQ MOCK TESTS (For Pro ₹29 & Topper ₹49 + Admin can add more!)
  defaultMockTests: [
    {
      _id: "mock-sci-1",
      title: "Science High-Yield 10-Mark Rapid MCQ Test",
      subject: "Science",
      questions: [
        { q: "1. What is the focal length of a plane mirror?", options: ["Zero", "Infinity", "25 cm", "-25 cm"], ans: 1 },
        { q: "2. Which gas is flushed into chips packets to prevent rancidity?", options: ["Oxygen", "Hydrogen", "Nitrogen", "Chlorine"], ans: 2 },
        { q: "3. Where does complete digestion of carbohydrates, proteins, and fats occur?", options: ["Stomach", "Small Intestine", "Large Intestine", "Liver"], ans: 1 },
        { q: "4. What is the SI unit of Electric Power?", options: ["Joule", "Volt", "Watt", "Ampere"], ans: 2 },
        { q: "5. Which hormone regulates blood sugar levels in humans?", options: ["Thyroxin", "Insulin", "Adrenaline", "Growth Hormone"], ans: 1 },
        { q: "6. Pure gold is 24 carat. How many parts of gold are in 22 carat gold?", options: ["20", "22", "24", "18"], ans: 1 },
        { q: "7. The blue colour of the clear sky is due to:", options: ["Dispersion", "Refraction", "Scattering of light", "Reflection"], ans: 2 },
        { q: "8. Which non-metal is a good conductor of electricity?", options: ["Sulphur", "Graphite", "Phosphorus", "Bromine"], ans: 1 },
        { q: "9. According to the 10% Law, if plants have 10,000 J energy, how much reaches the Lion (Plant → Deer → Lion)?", options: ["1000 J", "100 J", "10 J", "1 J"], ans: 1 },
        { q: "10. What is the chemical formula of Plaster of Paris?", options: ["CaSO4.2H2O", "CaSO4.1/2H2O", "CaOCl2", "NaHCO3"], ans: 1 }
      ]
    },
    {
      _id: "mock-math-1",
      title: "Maths Board Booster 10-Mark MCQ Sprint",
      subject: "Maths",
      questions: [
        { q: "1. If HCF(26, 169) = 13, then LCM(26, 169) is:", options: ["26", "52", "338", "169"], ans: 2 },
        { q: "2. The zeroes of the quadratic polynomial x² - 15 are:", options: ["15, -15", "√15, -√15", "3, 5", "None"], ans: 1 },
        { q: "3. If a quadratic equation has two equal real roots, then Discriminant (D) is:", options: ["D > 0", "D < 0", "D = 0", "D = 1"], ans: 2 },
        { q: "4. Value of (sin² 30° + cos² 30°) is:", options: ["0", "1/2", "1", "√3/2"], ans: 2 },
        { q: "5. Distance of the point P(3, 4) from the origin (0, 0) is:", options: ["7 units", "5 units", "25 units", "1 unit"], ans: 1 },
        { q: "6. How many tangents can a circle have from an external point?", options: ["1", "2", "Infinite", "0"], ans: 1 },
        { q: "7. If P(E) = 0.07, what is the probability of 'not E'?", options: ["0.93", "0.30", "0.03", "1.07"], ans: 0 },
        { q: "8. The 10th term of the AP: 2, 7, 12, ... is:", options: ["45", "47", "50", "52"], ans: 1 },
        { q: "9. If two triangles are similar and their sides are in ratio 4:9, their areas are in ratio:", options: ["2:3", "4:9", "16:81", "81:16"], ans: 2 },
        { q: "10. The empirical relationship between Mean, Median, and Mode is:", options: ["Mode = 3 Median - 2 Mean", "Mode = 2 Median - 3 Mean", "Mean = 3 Median - 2 Mode", "None"], ans: 0 }
      ]
    }
  ]
};