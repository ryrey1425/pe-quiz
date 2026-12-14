/* ==========================================================================
   PHYSICAL EDUCATION 1 & 4 — ALL-HARD DETAIL + DEEP UNDERSTANDING QUESTION BANK
   Grounded 100% in all 10 official AdDU SHS PE 1 & PE & Health 4 Materials
   105 High-Detail Questions (55 Main + 25 Applied Math/Diagnosis + 25 Nightmare)
   Authored with love by Muhammad Reynard Fawwaz Nuriansyah
   ========================================================================== */

window.STAGES = [
  {
    id: 1,
    code: "STAGE 1",
    name: "Sharp Warm-Up",
    difficulty: "HARD",
    emoji: "🌶️",
    subtitle: "Exact Definitions & Conceptual Foundations",
    cheer: "No easy warm-up here — Stage 1 already tests exact slide definitions, distinctions, and WHY each concept works!",
    clearTitle: "Stage 1 Crushed!! 🌶️💪",
    clearMsg: "You nailed the exact definitions and core distinctions across Fitness, Nutrition, Swimming, and Outdoor Rec! Now let's turn up the heat with formulas and biomechanics!"
  },
  {
    id: 2,
    code: "STAGE 2",
    name: "Conditioning Surge",
    difficulty: "VERY HARD",
    emoji: "🔥",
    subtitle: "Formulas, Protocols & Nutrient Functions",
    cheer: "Stage 2 drills THR zones, test forms, warm-up vs. cool-down science, 7 exercise types, and exact vitamin/mineral/water data!",
    clearTitle: "Stage 2 Conquered!! 🔥⚡",
    clearMsg: "Your form, formulas, and nutrition science are seriously sharp! Ready for Brutal Stage 3 precision cutoffs, eating disorder differentials, and stroke mechanics?!"
  },
  {
    id: 3,
    code: "STAGE 3",
    name: "Precision & Cutoffs",
    difficulty: "BRUTAL",
    emoji: "⚡",
    subtitle: "Beep Test, Clinical Cues & Stroke Rules",
    cheer: "Stage 3 goes razor-sharp: Beep Test rules, score interpretation cutoffs, Eating Disorder distinctions, calorie burn, and stroke disqualifications!",
    clearTitle: "Stage 3 Dominated!! ⚡🏊",
    clearMsg: "Unbelievable detail retention! Only two stages left — Stage 4 tests full sequences, multi-select combos, and tap-to-pair mastery boards!"
  },
  {
    id: 4,
    code: "STAGE 4",
    name: "Master Synthesis",
    difficulty: "INSANE",
    emoji: "🌋",
    subtitle: "Exact Orders, Combos & Matching Boards",
    cheer: "Zero guessing allowed! Order full protocols, lock in exact multi-select sets, and match committees, injuries, thermal illnesses, and factors!",
    clearTitle: "Stage 4 Obliterated!! 🌋🏆",
    clearMsg: "You just survived the Insane synthesis gauntlet!! One final climb: Stage 5 GOD-TIER BOSS — Olympic dates, exact numbers, and fine-print mastery!"
  },
  {
    id: 5,
    code: "STAGE 5",
    name: "Gold Medal Boss",
    difficulty: "GOD-TIER",
    emoji: "👑",
    subtitle: "Olympic History, Exact Numbers & Deep Fine Print",
    cheer: "Final Boss mode! Exact years, 17 Olympic events, 2013 NNS stats, water minimums, Cura Personalis, and stroke mechanics. Claim your S+ Crown!",
    clearTitle: "GOD-TIER PE CHAMPION!! 👑🏅",
    clearMsg: "You conquered every single detail across all 10 official PE handouts & slide decks!"
  }
];

window.LESSONS = [
  {
    key: "pe_intro_fit",
    code: "Unit 1",
    title: "Intro to Fitness & 5 HRF Components",
    pages: "18 slides",
    emoji: "💪",
    color: "#0284c7"
  },
  {
    key: "pe_fit_tests",
    code: "Unit 2",
    title: "Fitness Tests, Formulas & Score Cutoffs",
    pages: "36 slides",
    emoji: "📏",
    color: "#e11d48"
  },
  {
    key: "pe_training",
    code: "Unit 3",
    title: "10 Training Principles, FITT & Circuit",
    pages: "3 pp.",
    emoji: "🏋️",
    color: "#7c3aed"
  },
  {
    key: "pe_exercise",
    code: "Unit 4",
    title: "Exercise Types & Workout Structure",
    pages: "8 pp.",
    emoji: "⚡",
    color: "#ea580c"
  },
  {
    key: "pe_nutrition",
    code: "Unit 5",
    title: "Eating Habits, Pinggang Pinoy & Nutrients",
    pages: "11 pp.",
    emoji: "🥗",
    color: "#16a34a"
  },
  {
    key: "pe_eating_dis",
    code: "Unit 6",
    title: "Types of Eating & 6 Eating Disorders",
    pages: "14 slides",
    emoji: "🧠",
    color: "#db2777"
  },
  {
    key: "pe_swim_hist",
    code: "Unit 7",
    title: "Swimming History, Olympics & Fundamentals",
    pages: "PE 4 • Pt 1",
    emoji: "🏊",
    color: "#0891b2"
  },
  {
    key: "pe_swim_strokes",
    code: "Unit 8",
    title: "Competitive & Rescue Swimming Strokes",
    pages: "PE 4 • Pt 2",
    emoji: "🌊",
    color: "#2563eb"
  },
  {
    key: "pe_outdoor",
    code: "Unit 9",
    title: "Outdoor Rec: Organizing & Safety",
    pages: "18 pp.",
    emoji: "🏕️",
    color: "#059669"
  }
];

window.PRAISE_LINES = [
  "GOLD MEDAL BRAIN!! 🏅💖",
  "Too sharp!! Every detail locked in! 🔥✨",
  "SLAY!! That was straight textbook perfection! 👑",
  "Olympic-level recall, love!! 🏊⚡",
  "ZERO hesitation — pure mastery!! 🧠💎",
  "You actually UNDERSTAND this deeply!! 🌟💖",
  "Coach Reynard is SO proud right now!! 🏆💕",
  "BOOM!! Straight through the finish line!! 🚀🌈"
];

window.COMFORT_LINES = [
  "Tricky detail trap — now you'll NEVER miss it! 🧠💖",
  "Ooh close!! Read the exact breakdown and Repeat it! 🔄✨",
  "Better to catch that fine print right now than on the exam! 💪",
  "Good catch!! Tap Repeat below so your brain locks it in! 🌟",
  "Super common exam trap — let's crush it on Repeat, love! 💕"
];

/* ==========================================================================
   MAIN 55 ESCALATING HARD QUESTIONS (Stages 1–5, 11 per stage, 15 Sprint)
   ========================================================================== */
window.QUESTIONS = [
  /* ===================== STAGE 1 — HARD (1–11) ===================== */
  {
    id: 1,
    stage: 1,
    sprint: true,
    lessonKey: "pe_intro_fit",
    lesson: "Unit 1 • Intro to Fitness & HRF",
    type: "mcq",
    prompt: "According to the PE 1 slide definition (<em>Human Kinetics</em>), what distinguishes <strong>Health-Related Fitness (HRF)</strong> from <strong>Skill-Related Fitness (SRF)</strong>, and which exact set of tissues makes up <strong>Body Composition</strong>?",
    options: [
      "HRF enables daily functioning and reduces chronic disease risk (while SRF helps perform well in motor-skill sports); Body Composition consists of fat, muscle, bone, and organs.",
      "HRF measures competitive athletic agility and speed (while SRF prevents disease); Body Composition consists strictly of body fat and skeletal muscle only.",
      "HRF focuses solely on weight loss and aesthetics (while SRF focuses on flexibility); Body Composition consists of water, fat, and skin thickness only.",
      "HRF and SRF both exist primarily to qualify athletes for sports tournaments; Body Composition measures only height-to-weight ratio."
    ],
    answer: 0,
    hint: "HRF is about daily life + preventing chronic disease; SRF is for sports motor skills. And remember ALL FOUR body tissues listed on the slide!",
    explanation: "<strong>Human Kinetics</strong> defines Fitness as the ability of your body systems to work together efficiently to stay healthy and perform activities of daily living. <strong>HRF</strong> helps you function effectively in daily activities AND reduces chronic disease risk (whereas <strong>SRF</strong> helps you perform well in sports requiring motor skills). <strong>Body Composition</strong> includes <strong>fat, muscle, bone, and organs</strong> — not just fat!"
  },
  {
    id: 2,
    stage: 1,
    sprint: false,
    lessonKey: "pe_intro_fit",
    lesson: "Unit 1 • Intro to Fitness & HRF",
    type: "match",
    prompt: "<strong>Fitness Detective Match:</strong> Pair each of the 4 <strong>Health-Related Fitness</strong> components with its exact conceptual distinction & real-world example from the slides.",
    pairs: [
      { left: "Cardiorespiratory Endurance", right: "Exercise the ENTIRE body for a long time without stopping (e.g., jogging outdoors)" },
      { left: "Muscular Strength", right: "Amount of FORCE muscles can produce / weight lifted (e.g., carrying heavy moving boxes)" },
      { left: "Muscular Endurance", right: "Use muscles MANY TIMES or hold sustained effort without tiring (e.g., forearm planks)" },
      { left: "Flexibility", right: "Use joints fully through a wide range of motion without injury (e.g., overhead desk stretch)" }
    ],
    hint: "Strength = peak FORCE (heavy boxes); Endurance = repeating/holding WITHOUT tiring (planks); Cardio = ENTIRE body long duration (jogging).",
    explanation: "Understanding the difference between <strong>Muscular Strength</strong> (max force produced — lifting heavy boxes) and <strong>Muscular Endurance</strong> (repeated/sustained contractions without fatigue — holding planks) is a classic PE exam favorite. Meanwhile, <strong>Cardiorespiratory Endurance</strong> involves the <em>entire body</em> over long duration, and <strong>Flexibility</strong> is full joint range of motion without injury."
  },
  {
    id: 3,
    stage: 1,
    sprint: false,
    lessonKey: "pe_fit_tests",
    lesson: "Unit 2 • Fitness Tests & Heart Rate",
    type: "mcq",
    prompt: "Why is a <strong>lower Resting Heart Rate (RHR)</strong> generally interpreted as a sign of better basic fitness, and how is <strong>Recovery Heart Rate (HRR on Slide 9)</strong> computed?",
    options: [
      "A well-conditioned heart pumps more efficiently with less effort and fewer beats per minute at rest; Recovery HR = Training HR − HR 1 minute after workout.",
      "A fitter heart beats faster at rest to supply extra oxygen; Recovery HR = 220 − Age.",
      "Resting HR only measures dehydration levels; Recovery HR = MHR − RHR divided by 2.",
      "A well-conditioned heart stops contracting briefly at rest; Recovery HR = HR 5 minutes after workout − Resting HR."
    ],
    answer: 0,
    hint: "Stronger heart muscle = fewer beats needed per minute at rest! And Slide 9 measures how much your HR drops 1 minute after stopping exercise.",
    explanation: "At complete rest, a <strong>more well-conditioned body</strong> requires less effort and <strong>fewer beats per minute (bpm)</strong>. Slide 9 defines <strong>Recovery HR (HRR)</strong> as <strong>Training HR − HR 1 minute after workout</strong> (a larger drop in 1 minute means faster cardiovascular recovery). <em>Exam watch-out:</em> On Slide 12 (Karvonen), the abbreviation <code>HRR</code> is also used for <strong>Heart Rate Reserve = MHR − RHR</strong> — know BOTH!"
  },
  {
    id: 4,
    stage: 1,
    sprint: true,
    lessonKey: "pe_exercise",
    lesson: "Unit 4 • Exercise Types & Structure",
    type: "mcq",
    prompt: "Which statement accurately captures the <strong>Golden Rule</strong> distinguishing <strong>Physical Activity</strong> from <strong>Exercise</strong> in the PEH 1 Session 3 handout?",
    options: [
      "All exercise is physical activity, but not all physical activity is exercise — because exercise must be planned, structured, repetitive, and done intentionally for a specific fitness goal.",
      "All physical activity is exercise, because any bodily movement that burns calories automatically improves structured fitness.",
      "Sweeping the floor, carrying groceries, and walking to school are forms of exercise because they use large muscle groups daily.",
      "Exercise only happens inside a gym using machines, whereas running a planned 5K outdoors counts only as physical activity."
    ],
    answer: 0,
    hint: "Think of the 3 magic words for Exercise: planned, structured, repetitive (+ a specific fitness goal)!",
    explanation: "<strong>Physical Activity</strong> is <em>any</em> movement requiring energy in daily life (walking to school, climbing stairs, sweeping, groceries, gardening) with no specific fitness goal. <strong>Exercise</strong> is a specialized subset: <strong>planned, structured, and repetitive</strong> movement performed intentionally to improve or maintain fitness. Hence: <strong>\"All exercise is physical activity, but not all physical activity is exercise.\"</strong>"
  },
  {
    id: 5,
    stage: 1,
    sprint: false,
    lessonKey: "pe_training",
    lesson: "Unit 3 • 10 Training Principles & FITT",
    type: "mcq",
    prompt: "How do the <strong>Principle of Overload</strong> and the <strong>Principle of Progression</strong> work together without causing injury?",
    options: [
      "Overload challenges the body beyond its normal level (via weight, reps, intensity, duration, or frequency), while Progression ensures that workload increases GRADUALLY over time as the body adapts.",
      "Overload means exercising until total exhaustion on Day 1, while Progression means doing the exact same light workout forever.",
      "Overload only applies to weightlifting, while Progression only applies to cardio running.",
      "Progression decreases workload each week while Overload removes rest days completely."
    ],
    answer: 0,
    hint: "Overload = pushing BEYOND normal capacity; Progression = doing that step-by-step / GRADUALLY so you adapt instead of getting hurt.",
    explanation: "Training principles make programs <strong>Safe, Effective, and Goal-oriented</strong>. Without <strong>Overload</strong> (exceeding normal stress), the body has no reason to adapt. Without <strong>Progression</strong> (gradually increasing workload over time), jumping too hard too fast causes overtraining and injury!"
  },
  {
    id: 6,
    stage: 1,
    sprint: false,
    lessonKey: "pe_nutrition",
    lesson: "Unit 5 • Nutrition & Pinggang Pinoy",
    type: "tf",
    prompt: "<strong>TRUE or FALSE:</strong> According to the official <em>Eating Habits: Food and Nutrition</em> module, <strong>Pinggang Pinoy</strong> was created by DOST-FNRI, DOH, and WHO to <strong>completely replace</strong> the Daily Nutritional Guide (Food Guide) Pyramid.",
    answer: false,
    hint: "Careful!! Does Pinggang Pinoy REPLACE the Food Guide Pyramid, or COMPLEMENT and SUPPLEMENT it?",
    explanation: "<strong>FALSE!</strong> Classic exam trap! <strong>Pinggang Pinoy</strong> does <strong>NOT replace</strong> the Food Guide Pyramid — it <strong>complements and supplements</strong> it by showing the right per-meal plate proportions (<strong>1/2 Glow</strong> fruits & veggies, <strong>1/4 Go</strong> carbs/grains, <strong>1/4 Grow</strong> protein + <strong>8 glasses of water/day</strong>), while the Pyramid shows total daily servings. Also remember the rule: <strong>20% exercise, 80% proper nutrition</strong>!"
  },
  {
    id: 7,
    stage: 1,
    sprint: false,
    lessonKey: "pe_eating_dis",
    lesson: "Unit 6 • Eating Habits & 6 Disorders",
    type: "match",
    prompt: "Pair each of the <strong>4 Types of Eating</strong> with its core psychological or physiological mechanism from the <em>Eating Habits</em> slide deck.",
    pairs: [
      { left: "Emotional Eating", right: "Uses high-sugar/fat/salt comfort foods to cope with stress, sadness, boredom, or happiness — not physical hunger" },
      { left: "Social Eating", right: "Shared meals at family gatherings/fiestas; builds bonds & manners but risks peer pressure & overeating" },
      { left: "Distracted Eating", right: "Eating in front of TV/movies/sports shifts focus to screens, blunting hunger & fullness cues" },
      { left: "Fueling Performance", right: "Intentionally timing right foods & fluids before/after activity to optimize energy, stamina & recovery" }
    ],
    hint: "Screens dull satiety signals (Distracted); feelings replace real hunger (Emotional); fiestas/friends (Social); timed pre/post athletic nutrition (Fueling).",
    explanation: "Notice WHY each habit matters: <strong>Emotional eating</strong> often ends in guilt and never solves the underlying emotion; <strong>Distracted eating</strong> impairs mindfulness and hunger/fullness signals; <strong>Social eating</strong> carries both positive bonding and peer-pressure overeating risks; <strong>Fueling performance</strong> deliberately times foods (e.g., banana + whole-grain toast before PE; grilled chicken/rice/veggies or yogurt/fruit after)."
  },
  {
    id: 8,
    stage: 1,
    sprint: true,
    lessonKey: "pe_swim_hist",
    lesson: "Unit 7 • Swimming Fundamentals",
    type: "mcq",
    prompt: "In Swimming Fundamentals, why do <strong>most competitive athletes exhale bubbles through the NOSE</strong> rather than only the mouth during <strong>rhythmic breathing (bobbing)</strong>?",
    options: [
      "Because inhaling through the mouth provides a larger windpipe (faster air intake), so exhaling through the nose keeps the breathing rhythm efficient while preventing water from rushing up the nostrils.",
      "Because it is physically impossible to exhale air through the mouth underwater.",
      "Because exhaling through the nose increases buoyancy by 50% compared to mouth exhalation.",
      "Because FINA rules disqualify any swimmer who ever releases bubbles from the mouth."
    ],
    answer: 0,
    hint: "Compare how fast you can inhale through your MOUTH vs. your nose — the handout explicitly mentions windpipe size!",
    explanation: "The PE & Health 4 swimming material explains that rhythmic breathing (<strong>Bubbles/Bobbing</strong>) can use nose or mouth bubbles, <strong>but most athletes prefer NOSE bubbles</strong> because <strong>mouth inhalation provides a larger windpipe</strong> (letting you gulp air quickly above water while steadily exhaling through the nose underwater). Also note: humans' innate swimming instinct disappears within <strong>a few months after birth</strong>!"
  },
  {
    id: 9,
    stage: 1,
    sprint: false,
    lessonKey: "pe_swim_hist",
    lesson: "Unit 7 • Swimming Fundamentals",
    type: "mcq",
    prompt: "Why do swimmers with <strong>very low body fat and high lean muscle mass</strong> often find <strong>Floating</strong> harder than people with higher body fat?",
    options: [
      "Because muscle tissue is denser and less buoyant than fat tissue — even though the human body is roughly 60% (about 2/3) water.",
      "Because fat tissue produces helium pockets while muscle absorbs pool water.",
      "Because floating is only possible in saltwater and never depends on body tissue density.",
      "Because muscle weighs less per unit volume than water and pushes swimmers sideways."
    ],
    answer: 0,
    hint: "Compare the density of muscle vs. fat in water! Floating is also listed as the FIRST step in learning freestyle.",
    explanation: "Buoyancy depends on tissue density relative to water. Although the human body is about <strong>60% (two-thirds) water</strong>, <strong>muscle is denser and less buoyant than fat</strong>, so very lean/muscular swimmers sink more easily unless they relax and hold lung air! Remember too: <strong>Floating is the first step in learning freestyle</strong>."
  },
  {
    id: 10,
    stage: 1,
    sprint: false,
    lessonKey: "pe_outdoor",
    lesson: "Unit 9 • Outdoor Rec: Organizing & Safety",
    type: "mcq",
    prompt: "In <em>Safety in Outdoor Recreational Activities</em>, what is the precise conceptual difference between <strong>Risk</strong> and <strong>Uncertainty</strong>?",
    options: [
      "Risk is the potential loss of value arising from an INTENTIONAL interaction with uncertainty; Uncertainty is an unpredictable, unmeasurable, and uncontrollable outcome.",
      "Risk means an unavoidable natural disaster, whereas Uncertainty means a minor scrape that is 100% predictable.",
      "Risk and Uncertainty are identical synonyms that mean an outdoor activity should be cancelled.",
      "Risk can never be reduced or managed, whereas Uncertainty can always be measured with exact probabilities."
    ],
    answer: 0,
    hint: "Key phrase from the handout: Risk = 'potential loss of value / intentional interaction with uncertainty'. Uncertainty = unpredictable, unmeasurable, uncontrollable!",
    explanation: "Mastering this distinction is key to Outdoor Recreation safety: <strong>Uncertainty</strong> is an <em>unpredictable, unmeasurable, and uncontrollable</em> outcome (e.g., sudden mountain weather shifts). <strong>Risk</strong> is the potential loss of something of value — an <strong>intentional interaction with uncertainty</strong> that organizers CAN identify, assess, manage, and reduce!"
  },
  {
    id: 11,
    stage: 1,
    sprint: false,
    lessonKey: "pe_outdoor",
    lesson: "Unit 9 • Outdoor Rec: Organizing & Safety",
    type: "mcq",
    prompt: "Why is <strong>Setting Goals and Objectives</strong> called the <em>first and most important step</em> in organizing a recreational activity, and how do a <strong>Goal</strong> and an <strong>Objective</strong> differ?",
    options: [
      "It gives the entire event clear direction; a Goal is the broad overarching 'destination', whereas Objectives are SMART (Specific, Measurable, Achievable, Relevant, Time-bound) checkpoints to reach it.",
      "It locks in the budget first; a Goal is a short checklist while Objectives are vague dreams.",
      "It replaces the need for Evaluation later; a Goal is measured in minutes while Objectives are general themes.",
      "It assigns committees first; Goals and Objectives are interchangeable terms with no structural difference."
    ],
    answer: 0,
    hint: "Goal = the big 'destination' (where you want to go); Objectives = the SMART measurable checkpoints along the road!",
    explanation: "<strong>Step 1 (Setting Goals & Objectives)</strong> anchors every later decision (budget, venue, committees, evaluation). Think of the <strong>Goal</strong> as the broad <em>destination</em> (e.g., promote campus wellness) and <strong>Objectives</strong> as the concrete <strong>SMART</strong> checkpoints (Specific, Measurable, Achievable, Relevant, Time-bound) proving you got there."
  },

  /* ===================== STAGE 2 — VERY HARD (12–22) ===================== */
  {
    id: 12,
    stage: 2,
    sprint: true,
    lessonKey: "pe_fit_tests",
    lesson: "Unit 2 • Fitness Tests & THR Zones",
    type: "match",
    prompt: "Match 4 of the <strong>5 Target Heart Rate (THR) Effort Zones</strong> with their exact % intensity range AND physiological benefit from the slides.",
    pairs: [
      { left: "Very Light (50–60%)", right: "Improves overall health and helps recovery" },
      { left: "Light (60–70%)", right: "Improves basic endurance and fat burning" },
      { left: "Moderate (70–80%)", right: "Improves aerobic fitness" },
      { left: "Hard (80–90%)", right: "Increases maximum performance capacity" }
    ],
    hint: "50–60% = health/recovery; 60–70% = endurance & fat burning; 70–80% = aerobic fitness; 80–90% = max performance capacity (and 90–100% Maximum = max performance & speed!).",
    explanation: "Know ALL FIVE THR zones cold! <strong>50–60% Very Light</strong> (overall health & recovery), <strong>60–70% Light</strong> (basic endurance & fat burning), <strong>70–80% Moderate</strong> (aerobic fitness), <strong>80–90% Hard</strong> (maximum performance capacity), and <strong>90–100% Maximum</strong> (develops maximum performance and <strong>speed</strong>)."
  },
  {
    id: 13,
    stage: 2,
    sprint: false,
    lessonKey: "pe_fit_tests",
    lesson: "Unit 2 • Fitness Tests & Protocols",
    type: "mcq",
    prompt: "Which set of exact execution details for the <strong>Push-Up Test</strong> (Muscular Strength of upper extremities) matches the official PE 1 slide protocol?",
    options: [
      "Cadence of 20 push-ups/min (2 sec down, 1 sec up); lower to a 90° elbow angle (upper arms parallel to floor); girls keep knees in contact with the floor; max cap 50 (boys) / 25 (girls).",
      "Cadence of 40 push-ups/min (1 sec down, 1 sec up); lower chest flat to mat; both boys and girls keep knees off floor; max cap 100 (boys) / 50 (girls).",
      "No cadence limit (go as fast as possible for 60 seconds); lower elbows to 45°; boys and girls both rest knees on the mat; max cap 33.",
      "Cadence of 15 push-ups/min (3 sec down, 1 sec up); palms wider than the mat with fingers pointing outward; no maximum repetition cap."
    ],
    answer: 0,
    hint: "20 reps/min = 3 seconds per rep (2s down + 1s up)! Elbow angle = 90°, boys cap = 50, girls cap = 25!",
    explanation: "Every detail here is testable: <strong>Purpose</strong> = upper-extremity muscular strength; <strong>Equipment</strong> = exercise/clean mat; <strong>Form</strong> = palms shoulder-width, fingers forward, <strong>90-degree elbow angle</strong> (upper arms parallel to floor); <strong>Boys</strong> = straight back & knees, toes supporting (max <strong>50</strong>); <strong>Girls</strong> = <strong>knees in contact with floor</strong>, straight back (max <strong>25</strong>); <strong>Cadence</strong> = <strong>20 push-ups/min (2s down, 1s up)</strong>."
  },
  {
    id: 14,
    stage: 2,
    sprint: false,
    lessonKey: "pe_fit_tests",
    lesson: "Unit 2 • Fitness Tests & Protocols",
    type: "mcq",
    prompt: "In the <strong>Basic Plank</strong> (Muscular Endurance of core muscles) and <strong>Sit-and-Reach</strong> (Flexibility of lower extremities/trunk), which pair of form rules is 100% accurate?",
    options: [
      "Plank: forearms & toes support weight, elbows aligned with shoulders, ankles/knees/thighs touching, head-neck-spine straight; Sit-and-Reach: back/head/shoulders flat on wall, feet 12 inches apart, thumbs interlocked, 0 point at middle fingertips, NO bouncing/jerking.",
      "Plank: hands straight locked out and feet 12 inches apart with hips raised slightly; Sit-and-Reach: knees slightly bent and quick bouncing allowed to maximize reach.",
      "Plank: elbows placed far ahead of shoulders and stomach relaxed downward; Sit-and-Reach: feet pressed together and 0 point placed at the heels.",
      "Plank: measured by counting repetitions up and down without a stopwatch; Sit-and-Reach: performed standing upright touching toes without a wall."
    ],
    answer: 0,
    hint: "Plank uses a stopwatch + forearms/toes + legs touching together. Sit-and-Reach starts flat against a wall with feet 12 inches apart and ZERO bouncing!",
    explanation: "<strong>Basic Plank</strong> tests core strength/stability with a mat + stopwatch: weight on <strong>forearms & toes</strong>, elbows under shoulders, <strong>ankles/knees/thighs touching</strong>, abs contracted (no stomach drop or hip rise). <strong>Sit-and-Reach</strong> uses a tape measure/meter stick: back/head/shoulders flat on wall, <strong>feet 12 inches apart</strong>, interlock thumbs, partner sets <strong>0 point at top of middle fingers</strong>, slide slowly with straight knees — <strong>no bouncing or jerking</strong>!"
  },
  {
    id: 15,
    stage: 2,
    sprint: true,
    lessonKey: "pe_exercise",
    lesson: "Unit 4 • Exercise Types & Structure",
    type: "mcq",
    prompt: "Why does the PEH 1 Session 3 handout prescribe <strong>Dynamic Stretching</strong> during the <strong>Warm-Up</strong> and <strong>Static Stretching</strong> during the <strong>Cool-Down</strong>?",
    options: [
      "Dynamic stretching moves joints through full ROM progressively (arm circles, leg swings, high knees, walking lunges, hip rotations) to raise HR, circulation, body temp, and muscle readiness; Static stretching holds slow stretches ~10 seconds or longer to relax/realign fibers, restore ROM, lower HR, and prevent dizziness.",
      "Dynamic stretching lowers heart rate before exercise, whereas Static stretching spikes body temperature at the end of a workout.",
      "Static stretching must always be held for 2 seconds before exercise, whereas Dynamic stretching is only safe after exercise.",
      "Warm-Up and Cool-Down are optional aesthetic phases that have no effect on dizziness, muscle strain, or delayed recovery."
    ],
    answer: 0,
    hint: "Warm-Up = ACTIVE movement (Dynamic) to prep muscles & raise HR/temp. Cool-Down = HELD stretch (~10s+, Static) to calm HR, prevent dizziness & realign fibers!",
    explanation: "The <strong>3 Components of a Safe & Effective Exercise Program</strong> are: <strong>I. Warm-Up</strong> (low-intensity aerobic + <strong>Dynamic Stretching</strong>: arm circles, leg swings, high knees, walking lunges, hip rotations), <strong>II. Exercise Proper / Conditioning Phase</strong> (Cardiovascular training often guided by MHR + anaerobic Muscular training), and <strong>III. Cool-Down</strong> (gradual return to rest + <strong>Static Stretching held ~10 seconds or longer</strong>: hamstring, quad, shoulder, calf). Skipping either phase raises risk of strain, injury, dizziness, and delayed recovery."
  },
  {
    id: 16,
    stage: 2,
    sprint: false,
    lessonKey: "pe_exercise",
    lesson: "Unit 4 • Exercise Types & Structure",
    type: "mcq",
    prompt: "Which pairing correctly contrasts <strong>Aerobic</strong>, <strong>Anaerobic</strong>, <strong>Calisthenics</strong>, <strong>HIIT</strong>, and <strong>Boot Camp Training</strong> from the 7 Types of Exercise handout?",
    options: [
      "Aerobic ('aero' = oxygen + 'bios' = life) is sustained rhythmic oxygen use; Anaerobic builds explosive power & bone density without relying primarily on oxygen; Calisthenics uses bodyweight + gravity; HIIT lasts ~10–30 min and boosts post-exercise metabolism; Boot Camp is a military-originated high-energy circuit.",
      "Aerobic uses zero oxygen for 10-second sprints; Anaerobic is slow 1-hour jogging; Calisthenics requires heavy barbell machines; HIIT lasts 2–3 hours; Boot Camp avoids aerobic work completely.",
      "Aerobic lowers bone density; Anaerobic only develops static flexibility; Calisthenics prohibits gravity resistance; HIIT never includes recovery intervals; Boot Camp originated in ballet studios.",
      "HIIT and Aerobic are identical low-intensity walks; Calisthenics is strictly underwater swimming; Boot Camp excludes functional drills."
    ],
    answer: 0,
    hint: "Check all 5 clues: aero+bios, explosive power + bone density, bodyweight + gravity, 10–30 min post-workout metabolism boost, and military origin!",
    explanation: "Every single one of these 5 exercise types has a distinct physiological signature in the handout: <strong>Aerobic</strong> (<em>aero</em> = air/oxygen, <em>bios</em> = life — continuous rhythmic oxygen use), <strong>Anaerobic</strong> (short, intense, doesn't rely primarily on oxygen; builds <strong>explosive power</strong> & <strong>bone density</strong>), <strong>Calisthenics</strong> (bodyweight + <strong>gravity</strong>, little/no equipment), <strong>HIIT</strong> (vigorous bursts + brief recovery, usually <strong>10–30 min</strong>, boosts metabolism <strong>even after exercise</strong>), and <strong>Boot Camp</strong> (military-originated high-energy circuit combining aerobic, resistance & functional drills)."
  },
  {
    id: 17,
    stage: 2,
    sprint: false,
    lessonKey: "pe_exercise",
    lesson: "Unit 4 • Exercise Types & Structure",
    type: "mcq",
    prompt: "In <strong>Balance and Stability Exercises</strong>, how are <strong>Balance</strong> and <strong>Stability</strong> technically differentiated, and which activities are explicitly cited as examples?",
    options: [
      "Balance is keeping the center of gravity over the base of support, while Stability is controlling movement and maintaining balance (e.g., one-leg stand, Tree Pose, Tai Chi, stability ball, balance board).",
      "Balance only applies when lying flat on a mat, while Stability only applies when sprinting at maximum speed (e.g., 100m dash and bench press).",
      "Balance measures muscle size, while Stability measures heart rate recovery (e.g., push-ups and Beep Test).",
      "Balance and Stability are only useful for gymnasts and do not help prevent falls or support healthy aging."
    ],
    answer: 0,
    hint: "Balance = center of gravity over base of support; Stability = controlling movement while maintaining balance. Think Tree Pose & Tai Chi!",
    explanation: "Understanding the exact mechanics: <strong>Balance</strong> = maintaining your <strong>center of gravity over your base of support</strong>; <strong>Stability</strong> = actively <strong>controlling movement</strong> and maintaining balance. Classic handout examples: <strong>one-leg stand, Tree Pose, Tai Chi, stability ball, balance board</strong> — vital for fall prevention, joint protection, and healthy aging."
  },
  {
    id: 18,
    stage: 2,
    sprint: false,
    lessonKey: "pe_training",
    lesson: "Unit 3 • 10 Training Principles & FITT",
    type: "mcq",
    prompt: "In the <strong>FITT Principle</strong> and <strong>Circuit Training</strong> notes, which FITT component is explicitly singled out as <em>\"one of the most important components\"</em>, which component ties directly to <strong>Specificity</strong>, and what is the exact rest/repeat guideline for Circuit Training?",
    options: [
      "Intensity ('how hard') is one of the most important; Type links directly to Specificity; Circuit Training rests 1–3 minutes after finishing all exercises and repeats the circuit 1–3 times.",
      "Time is the single most important; Frequency links exclusively to Flexibility; Circuit Training rests 10 minutes between every single exercise.",
      "Type is the most important; Intensity links only to hydration; Circuit Training requires 5–8 minutes of rest between stations and is never repeated.",
      "Frequency is the only component that matters; Time links to Specificity; Circuit Training requires resting 30 seconds after every single rep."
    ],
    answer: 0,
    hint: "F = how often, I = how hard (MOST IMPORTANT!), T = how long, T = specific activity (Specificity!). And Circuit Training uses 1–3 for BOTH rest minutes and repeats!",
    explanation: "Lock in these exact handout details: in <strong>FITT</strong>, <strong>Intensity</strong> (how hard you work) is highlighted as <strong>one of the most important components</strong>; <strong>Type</strong> (specific exercise chosen) connects directly to the <strong>Principle of Specificity</strong>; and in <strong>Circuit Training</strong>, you move station-to-station with little/no rest, then rest <strong>1–3 minutes</strong> after completing all exercises and repeat the circuit <strong>1–3 times</strong>."
  },
  {
    id: 19,
    stage: 2,
    sprint: true,
    lessonKey: "pe_nutrition",
    lesson: "Unit 5 • Nutrition & 6 Nutrients",
    type: "match",
    prompt: "Match these 4 essential <strong>Vitamins & Minerals</strong> to their exact biological role and food sources from the <em>Eating Habits: Food and Nutrition</em> handout.",
    pairs: [
      { left: "Vitamin K (spinach, liver, broccoli)", right: "Promotes blood clotting by increasing prothrombin" },
      { left: "Iron (leafy veggies, beans, fish)", right: "Forms red blood cell corpuscles carrying oxygen & prevents anemia" },
      { left: "Zinc (meats, nuts, beans)", right: "Maintains Vitamin E levels, aids Vitamin A absorption, boosts immunity & heals wounds" },
      { left: "Potassium (bananas, potatoes, avocados)", right: "Regulates blood pressure & supports healthy nerve function" }
    ],
    hint: "K = klotting (prothrombin)! Iron = RBC oxygen / anemia! Zinc = Vit E + Vit A + wound healing! Potassium = blood pressure & nerves!",
    explanation: "Review the full Vitamin & Mineral matrix: <strong>Vit A (beta carotene)</strong> eyesight/skin; <strong>Vit D ('sunshine')</strong> teeth/bones; <strong>Vit E (tocopherol)</strong> nerves/muscles; <strong>Vit K</strong> clotting via <strong>prothrombin</strong>; <strong>B Complex (B1,2,3,5,6,9,12)</strong> nerves; <strong>Vit C (ascorbic acid)</strong> immunity; <strong>Calcium</strong> bones/nails/teeth; <strong>Iron</strong> RBC corpuscles/prevents anemia; <strong>Zinc</strong> Vit E/Vit A/immunity/wounds; <strong>Potassium</strong> blood pressure/nerves. Recommended intake: <strong>3–5 servings/day</strong> of vitamin- and mineral-rich foods!"
  },
  {
    id: 20,
    stage: 2,
    sprint: false,
    lessonKey: "pe_nutrition",
    lesson: "Unit 5 • Nutrition & Water Science",
    type: "match",
    prompt: "Match 4 of the <strong>5 Types of Drinking Water</strong> from the nutrition module with their exact production method or scientific caveat.",
    pairs: [
      { left: "Mineral Water", right: "Sourced from underground springs; naturally contains calcium, magnesium & potassium" },
      { left: "Distilled Water", right: "Boiled to steam and condensed back to liquid; pure but contains little to no minerals" },
      { left: "Purified Water", right: "Treated via filtration, reverse osmosis, or deionization to remove contaminants" },
      { left: "Alkaline Water", right: "Has pH > 7 (less acidic), but scientific evidence does NOT prove it is significantly healthier than safe water" }
    ],
    hint: "Underground springs = Mineral; boiled→steam→condensed = Distilled; reverse osmosis/deionization = Purified; pH > 7 without strong extra health proof = Alkaline!",
    explanation: "The 5th type is <strong>Tap Water</strong> (public system — most accessible and affordable, though quality varies by location). Notice the critical scientific takeaway citing <em>Monge-Rojas et al., 2020</em>: while <strong>Alkaline water</strong> has <strong>pH > 7</strong>, current scientific evidence does <strong>NOT</strong> show it is significantly healthier than ordinary safe drinking water!"
  },
  {
    id: 21,
    stage: 2,
    sprint: false,
    lessonKey: "pe_nutrition",
    lesson: "Unit 5 • Nutrition & 6 Nutrients",
    type: "mcq",
    prompt: "How do <strong>Proteins</strong>, <strong>Carbohydrates</strong>, and <strong>Fats</strong> perform distinct essential roles in the body according to the nutrition module?",
    options: [
      "Proteins drive continuous growth & repair of tissues/muscles/organs/cells; Carbohydrates are the main source of heat & energy PLUS roughage for digestion; Fats supply heat & energy AND help store vitamins.",
      "Proteins are the main source of roughage; Carbohydrates exist solely to store vitamins; Fats repair muscle tissue without providing energy.",
      "Fats must be completely eliminated from the human diet because they serve no vitamin-storage or energy function.",
      "Carbohydrates only exist in table sugar and never include starch foods like rice, bread, potatoes, or pasta."
    ],
    answer: 0,
    hint: "Proteins = growth/repair; Carbs = MAIN heat/energy + roughage (starch + sugar); Fats = heat/energy + helps STORE VITAMINS!",
    explanation: "Don't overlook the fine details on macronutrients: <strong>Carbohydrates</strong> come in two forms — <em>starch</em> (cereals, breads, rice, potatoes, pasta) and <em>sugar</em> (fruits, veggies, honey, syrup) — and supply both main heat/energy AND <strong>roughage</strong> for digestion. <strong>Fats</strong> aren't villains: they supply heat/energy AND <strong>help store vitamins</strong>!"
  },
  {
    id: 22,
    stage: 2,
    sprint: false,
    lessonKey: "pe_training",
    lesson: "Unit 3 • 10 Training Principles & FITT",
    type: "multi",
    prompt: "Select ALL <strong>5 scientifically cited Benefits of Exercise</strong> explicitly listed in the <em>Training Principles</em> handout (avoid the 2 distractors!).",
    options: [
      "Reduces risk of heart disease",
      "Helps manage blood sugar and insulin levels",
      "Keeps thinking, learning, and judgment skills sharp",
      "Improves sleep",
      "Helps you live longer",
      "Guarantees immunity from all genetic disorders",
      "Replaces the need for proper nutrition completely"
    ],
    answers: [0, 1, 2, 3, 4],
    hint: "Pick the 5 realistic, handout-listed health benefits — heart, blood sugar/insulin, brain/judgment, sleep, and longevity!",
    explanation: "The <em>Training Principles</em> handout specifically enumerates these <strong>5 Benefits of Exercise</strong>: (1) reduce heart disease risk, (2) manage blood sugar & insulin, (3) keep thinking, learning, and judgment skills sharp, (4) improve sleep, and (5) live longer. Remember from nutrition too: fitness is still <strong>20% exercise, 80% proper nutrition</strong>!"
  },

  /* ===================== STAGE 3 — BRUTAL (23–33) ===================== */
  {
    id: 23,
    stage: 3,
    sprint: true,
    lessonKey: "pe_fit_tests",
    lesson: "Unit 2 • Beep Test Rules & Scoring",
    type: "mcq",
    prompt: "Which statement captures EVERY exact official rule of the <strong>Beep Test</strong> (also called the multi-stage fitness, bleep, pacer, or 20-meter shuttle run test)?",
    options: [
      "Tests VO2 max across 21 levels over 20 meters; 3 quick successive beeps start the test and each new level; you must NOT start a shuttle before the beep; missing 2 consecutive ends finishes the test; your score is the LAST successfully completed end.",
      "Tests anaerobic strength across 10 levels over 50 meters; 1 long whistle starts each level; you may start early anytime; missing 1 single end ends the test; your score is the end you failed on.",
      "Tests flexibility across 21 levels over 15 meters; 2 beeps start each level; missing 3 ends finishes the test; your score is rounded up to the next whole level.",
      "Tests resting heart rate across 15 levels over 20 meters; runners sprint continuously without waiting for the beep; failing any turn disqualifies the entire score."
    ],
    answer: 0,
    hint: "21 levels, 20 meters, 3 quick successive beeps, wait FOR the beep, 2 consecutive misses = out, and score = LAST completed end (NOT the failed one)!",
    explanation: "The Beep Test slides are packed with exam gold: it evaluates <strong>VO2 max</strong> across <strong>21 levels</strong> between lines <strong>20 meters apart</strong>. <strong>3 quick successive beeps</strong> signal the start AND every new level. You <strong>must NOT start a shuttle early</strong>. Common practice permits 1 missed shuttle if you catch up on the next, but <strong>2 consecutive misses</strong> end the test — and your official score is the <strong>LAST successfully completed end</strong>!"
  },
  {
    id: 24,
    stage: 3,
    sprint: false,
    lessonKey: "pe_fit_tests",
    lesson: "Unit 2 • Interpretation of Scores",
    type: "mcq",
    prompt: "In <em>PE 1: Interpretation of Scores</em>, how are fitness ratings classified into <strong>Strengths</strong> vs. <strong>Areas for Improvement</strong>, and what is the required length for each reflection answer?",
    options: [
      "Ratings from 'Excellent' to 'Average' are classified as Strengths; ratings from 'Below Average' to 'Poor' are Areas for Improvement; each reflection question requires 2–3 sentences.",
      "Only 'Excellent' counts as a Strength; everything from 'Very Good' downward is an Area for Improvement; reflections require a 5-paragraph essay.",
      "Ratings from 'Excellent' to 'Fair' are Strengths; only 'Very Poor' is an Area for Improvement; reflections require 1 single word.",
      "All BMI scores are Strengths regardless of category; reflection questions require 10 sentences each."
    ],
    answer: 0,
    hint: "Watch the exact boundary!! 'Average' still belongs to Strengths ('Excellent' to 'Average'), while 'Below Average' to 'Poor' = Areas for Improvement. Reflection = 2–3 sentences!",
    explanation: "Don't trip on the boundary: on the <em>Interpretation of Scores</em> deck, <strong>\"Excellent\" to \"Average\"</strong> count as <strong>Strengths</strong>, while <strong>\"Below Average\" to \"Poor\"</strong> are <strong>Areas for Improvement</strong>. And students write <strong>2–3 sentences</strong> per reflection question!"
  },
  {
    id: 25,
    stage: 3,
    sprint: false,
    lessonKey: "pe_training",
    lesson: "Unit 3 • 10 Training Principles",
    type: "match",
    prompt: "Pair the 4 trickiest advanced <strong>Training Principles</strong> with their exact physiological meaning from the handout.",
    pairs: [
      { left: "Principle of Ceiling", right: "There is an upper limit to improvement; closer to max potential, gains get smaller & demand more effort" },
      { left: "Principle of Interference", right: "Simultaneously training one component reduces gains in another (especially endurance & strength)" },
      { left: "Principle of Reversibility", right: "Fitness gains are lost when training stops or is greatly reduced ('use it or lose it')" },
      { left: "Principle of Maintenance", right: "Regular ongoing training over time is required; occasional workouts won't produce lasting results" }
    ],
    hint: "Ceiling = diminishing returns near max limit; Interference = endurance vs. strength clash; Reversibility = losing gains when stopping; Maintenance = staying regular over time!",
    explanation: "Most students only memorize Overload/Specificity and miss the bottom 4 principles — that's where hard exams strike! Know all 10: <strong>Individuality, Specificity, Overload, Progression, Variety, Rest & Recovery, Reversibility (handout: Reversability), Maintenance, Ceiling, and Interference</strong>."
  },
  {
    id: 26,
    stage: 3,
    sprint: true,
    lessonKey: "pe_eating_dis",
    lesson: "Unit 6 • 6 Eating Disorders",
    type: "mcq",
    prompt: "What is the <strong>primary clinical distinction</strong> between <strong>Bulimia Nervosa</strong> and <strong>Binge Eating Disorder (BED)</strong>, and which physical signs specifically point to Bulimia Nervosa?",
    options: [
      "Both involve recurrent binges, but Bulimia involves regular compensatory behaviors (vomiting, laxatives/diuretics/diet pills, fasting, excessive exercise) causing swollen cheeks/jaw (enlarged salivary glands), sore throat/acid reflux, and worn tooth enamel — whereas BED has NO regular compensatory behaviors.",
      "BED involves severe self-induced vomiting after every meal, whereas Bulimia never involves binge eating.",
      "Bulimia only occurs in people who are severely underweight, whereas BED is defined by eating chalk and dirt.",
      "Both disorders are simply voluntary lifestyle choices rather than serious medical conditions."
    ],
    answer: 0,
    hint: "Bulimia = 'The Binge–Purge Cycle' (compensatory behaviors ➜ stomach acid damages teeth & swells salivary glands). BED = 'Loss of Control Around Food' with NO purging!",
    explanation: "According to <strong>NIMH</strong> and <strong>Mayo Clinic (2024)</strong>, eating disorders are serious <strong>medical conditions — NOT lifestyle choices</strong> (many suffer in silence due to stigma). <strong>Bulimia Nervosa</strong> pairs bingeing with <strong>compensatory behaviors</strong> (vomiting, laxatives/diuretics/diet pills, fasting, excessive exercise), producing telltale physical clues: <strong>swollen cheeks/jaw (enlarged salivary glands)</strong>, sore throat/acid reflux, and <strong>worn tooth enamel from stomach acid</strong>. <strong>Binge Eating Disorder (BED)</strong> has recurrent rapid/uncontrolled secret binges until uncomfortably full, with <strong>NO regular compensatory behaviors</strong>."
  },
  {
    id: 27,
    stage: 3,
    sprint: false,
    lessonKey: "pe_eating_dis",
    lesson: "Unit 6 • 6 Eating Disorders",
    type: "mcq",
    prompt: "How does <strong>Selective Eating Disorder / ARFID</strong> (<em>Avoidant/Restrictive Food Intake Disorder</em>) fundamentally differ from <strong>Anorexia Nervosa</strong>, and what distinguishes <strong>Muscle Dysmorphia</strong> and <strong>Pica</strong>?",
    options: [
      "ARFID restricts food due to extreme sensitivity to texture, smell, color, or taste with NO fear of weight gain or body-shape concern (unlike Anorexia's intense fear of gaining weight & distorted body image); Muscle Dysmorphia (subtype of BDD) makes even muscular people feel 'too small'; Pica is eating non-food, non-nutritive items for ≥1 month.",
      "ARFID is caused exclusively by wanting a smaller waist, whereas Anorexia only rejects foods based on crunchy texture.",
      "Muscle Dysmorphia is a form of Pica caused by eating ice, whereas ARFID is defined by bingeing and using laxatives.",
      "Pica requires only a single accidental bite of paper once in a lifetime, and Anorexia never affects menstrual periods."
    ],
    answer: 0,
    hint: "ARFID = sensory avoidance (texture/smell/color/taste) + ZERO weight/body-shape fear! Anorexia = intense fear of weight gain + distorted body image + cold/dry skin/missed periods!",
    explanation: "This 4-way differential is essential for truly understanding the topic: (1) <strong>Anorexia Nervosa</strong> = severe restriction driven by <em>intense fear of weight gain & distorted body image</em> (feeling cold, dry skin, brittle hair/nails, missed/irregular menstrual periods); (2) <strong>ARFID</strong> = sensory avoidance (texture, smell, color, taste) with <strong>NO fear of weight gain or body-shape concerns</strong>; (3) <strong>Muscle Dysmorphia</strong> = subtype of <strong>Body Dysmorphic Disorder</strong> ('too small' / not lean or muscular enough); (4) <strong>Pica</strong> = repeatedly eating non-food, non-nutritive items for <strong>≥1 month</strong> (dirt, clay, chalk, paper, soap, hair, paint chips, or <strong>compulsive ice chewing linked to iron deficiency</strong>)."
  },
  {
    id: 28,
    stage: 3,
    sprint: false,
    lessonKey: "pe_swim_hist",
    lesson: "Unit 7 • Swimming Calories & Warm-Up",
    type: "mcq",
    prompt: "According to the <strong>1-Hour Swimming Calorie Burn Chart</strong> in the PE & Health 4 swimming material, which stroke burns the <strong>HIGHEST</strong> calories/hour and which burns the <strong>LOWEST</strong>?",
    options: [
      "Butterfly burns the highest (800 kcal/hr) and Breaststroke burns the lowest (360 kcal/hr); Freestyle & Fast swimming burn 550, while Slow swimming & Backstroke burn 450.",
      "Freestyle burns the highest (800 kcal/hr) and Backstroke burns the lowest (300 kcal/hr).",
      "Breaststroke burns the highest (750 kcal/hr) and Butterfly burns the lowest (450 kcal/hr).",
      "All four competitive swimming strokes burn an identical 500 kcal/hr."
    ],
    answer: 0,
    hint: "Highest = the most exhausting dolphin-kick stroke (800)! Lowest = the glide-heavy frog-kick stroke (360)! Slow & Backstroke = 450, Fast & Freestyle = 550.",
    explanation: "Memorize the full 6-entry <strong>1-Hour Calorie Chart</strong>: <strong>Butterfly = 800</strong> (highest), <strong>Freestyle = 550</strong>, <strong>Fast swimming = 550</strong>, <strong>Backstroke = 450</strong>, <strong>Slow swimming = 450</strong>, and <strong>Breaststroke = 360</strong> (lowest)."
  },
  {
    id: 29,
    stage: 3,
    sprint: false,
    lessonKey: "pe_swim_hist",
    lesson: "Unit 7 • Swimming Fundamentals",
    type: "match",
    prompt: "Match 4 of the <strong>5 Swimming Floats</strong> from PE & Health 4 with their exact position or special benchmark.",
    pairs: [
      { left: "Starfish Float", right: "Arms & legs spread wide; described as the MOST RELAXING float where you could practically doze off" },
      { left: "Jellyfish Float", right: "Face down, knees pulled in, hands HOLDING THE ANKLES for at least 10 seconds" },
      { left: "Turtle / Tuck / Egg Float", right: "Body curled tightly into a ball hugging knees to chest while bobbing near the surface" },
      { left: "Deadman's / Prone Float", right: "Face-down flat horizontal float with arms and legs extended straight in the water" }
    ],
    hint: "Starfish = most relaxing ('doze off'); Jellyfish = hold ankles ≥10 seconds; Turtle/Tuck/Egg = curled ball; Deadman's = face-down prone! (5th float = Horizontal survival/Back float.)",
    explanation: "Know all <strong>5 Floats</strong>: (1) <strong>Horizontal survival / Back float</strong>, (2) <strong>Deadman's / Prone float</strong>, (3) <strong>Starfish float</strong> (most relaxing — can doze off!), (4) <strong>Jellyfish float</strong> (hold ankles <strong>≥10 seconds</strong>), and (5) <strong>Turtle / Tuck / Egg float</strong>."
  },
  {
    id: 30,
    stage: 3,
    sprint: true,
    lessonKey: "pe_swim_hist",
    lesson: "Unit 7 • Swimming Fundamentals",
    type: "tf",
    prompt: "<strong>TRUE or FALSE:</strong> According to the PE & Health 4 swimming handout, the <strong>primary purpose</strong> of the <strong>Flutter Kick</strong> is to generate the main forward propulsion of the swimmer.",
    answer: false,
    hint: "WAIT A SECOND!! The handout explicitly says the primary purpose is NOT propulsion — what DOES it do?!",
    explanation: "<strong>FALSE!</strong> Huge detail trap directly from the PE & Health 4 swimming material: the <strong>primary purpose of the Flutter Kick is NOT propulsion</strong> — it is to <strong>keep the legs streamlined in the shadow of the upper body and assist body rotation</strong> (used in both Front and Back flutter kicks)!"
  },
  {
    id: 31,
    stage: 3,
    sprint: false,
    lessonKey: "pe_swim_strokes",
    lesson: "Unit 8 • Competitive Strokes",
    type: "mcq",
    prompt: "Compare the propulsion kick, hand mechanics, and breathing rules of <strong>Freestyle</strong> vs. <strong>Backstroke</strong> in the swimming handout:",
    options: [
      "Freestyle propulsion comes from the DOWN-kick (hardest part = breathing; turn head only enough — never lift head); Backstroke propulsion comes from the UP-kick, thumb leaves water FIRST, and its 2 keys are equal arm strength & side-to-side body roll (both use an 'S' underwater pull pattern).",
      "Freestyle propulsion comes from the UP-kick and swimmers should lift their head high out of the water; Backstroke propulsion comes from the DOWN-kick and the pinky leaves the water first.",
      "Freestyle is banned for beginners and uses a frog kick; Backstroke prohibits body rolling so the torso stays stiff and flat.",
      "Neither stroke uses an 'S' pull pattern, and breathing is the hardest part of Backstroke."
    ],
    answer: 0,
    hint: "Freestyle = easiest for beginners, DOWN-kick, turn (don't lift!) head; Backstroke = UP-kick, THUMB exits first, equal arm strength + side-to-side body roll!",
    explanation: "Notice the clean mechanical symmetry: <strong>Freestyle</strong> (easiest for beginners; hardest part = breathing; <strong>down-kick</strong> propulsion; <strong>'S' pattern</strong>; turn head slightly — lifting head creates drag & slows you down) vs. <strong>Backstroke</strong> (2 keys = <strong>equal arm strength</strong> & <strong>side-to-side body roll</strong>; <strong>up-kick</strong> propulsion; <strong>thumb leaves water first</strong>; also uses an <strong>'S' pattern</strong>)."
  },
  {
    id: 32,
    stage: 3,
    sprint: false,
    lessonKey: "pe_swim_strokes",
    lesson: "Unit 8 • Competitive Strokes",
    type: "mcq",
    prompt: "Which exact mechanical rules explain why BOTH <strong>Breaststroke</strong> and <strong>Butterfly</strong> are classified as <strong>NOT for beginners</strong>?",
    options: [
      "Breaststroke requires exquisite timing (missing even 1 stroke sequence risks disqualification; breathe every arm stroke); Butterfly requires the mermaid dolphin kick, earthworm torso undulation, TWO kicks per arm stroke, outward-facing palms, above-water arm recovery, and laying the head down BEFORE arms reach a 'T'.",
      "Breaststroke requires 3 dolphin kicks per breath and underwater recovery; Butterfly requires a frog kick and breathing only once every 4 strokes.",
      "Breaststroke allows over-head double-arm recovery above water; Butterfly keeps the hips completely rigid with zero torso undulation.",
      "Breaststroke and Butterfly both forbid exhaling through the nose and require wearing fins."
    ],
    answer: 0,
    hint: "Breaststroke = exquisite timing (DQ if miss 1 stroke!) + breathe every arm stroke. Butterfly = dolphin kick + earthworm undulation + TWO kicks/arm stroke + head lays down before 'T'!",
    explanation: "Every single phrase here comes straight from PE & Health 4: <strong>Breaststroke</strong> demands exquisite timing (<strong>disqualified if you miss 1 stroke</strong>; breathe every arm stroke — inhale mouth, exhale nose/mouth; note over-head double-arm recovery was forbidden in the <strong>1940s</strong>). <strong>Butterfly</strong> demands the <strong>dolphin kick</strong> (mermaid), <strong>earthworm torso undulation</strong>, <strong>TWO kicks per arm stroke</strong>, palms facing outward, above-water recovery, and <strong>head laying down BEFORE arm recovery reaches a \"T\"</strong>."
  },
  {
    id: 33,
    stage: 3,
    sprint: false,
    lessonKey: "pe_outdoor",
    lesson: "Unit 9 • Outdoor Rec: Safety & Venue",
    type: "mcq",
    prompt: "When selecting a <strong>Date and Venue</strong> for an outdoor recreational activity, which factor is explicitly designated the <strong>HIGHEST priority</strong>, and what must organizers verify regarding <strong>Before / During / After</strong> safety practices?",
    options: [
      "SAFETY is the highest priority (alongside accessibility including emergency vehicles, adequate facilities, and environmental sustainability); Before = venue/weather/gear check, During = buddy system/pacing/hydration, After = head count, injury check, cool-down & evaluation.",
      "Instagram-worthy scenery is the highest priority; After the event, organizers skip head counts and immediately leave the venue.",
      "Lowest rental price is the highest priority; During the event, participants should hike solo for independence and only drink water when severely thirsty.",
      "Proximity to malls is the highest priority; Safety evaluation ends the instant the closing ceremony finishes."
    ],
    answer: 0,
    hint: "Safety FIRST (including emergency vehicle access!), Buddy System DURING, and Head Count + Injury Check + Cool-down + Evaluation AFTER!",
    explanation: "For <strong>Selecting Date & Venue</strong>: <strong>Safety = HIGHEST priority</strong>, plus Accessibility (including <strong>emergency vehicles</strong>), Adequate facilities, and Environmental sustainability. For safety phases: <strong>Before</strong> (venue assessment, weather, gear), <strong>During</strong> (<strong>buddy system</strong>, pacing, hydration before feeling thirsty), and <strong>After</strong> (<strong>head count</strong>, injury check, cool-down, and evaluation — remember evaluation continues <em>after</em> the closing ceremony!)."
  },

  /* ===================== STAGE 4 — INSANE (34–44) ===================== */
  {
    id: 34,
    stage: 4,
    sprint: true,
    lessonKey: "pe_outdoor",
    lesson: "Unit 9 • Organizing Recreational Activity",
    type: "order",
    prompt: "Put ALL <strong>6 Essential Steps in Organizing a Recreational Activity</strong> into their exact chronological order from the PE 1 handout:",
    items: [
      "1. Setting Goals and Objectives",
      "2. Finding Resources",
      "3. Creating Committees",
      "4. Selecting Date and Venue",
      "5. Executing the Event",
      "6. Evaluating the Activities"
    ],
    hint: "Start with Goals & Objectives ➜ gather Resources ➜ build Committees ➜ pick Date & Venue ➜ Execute ➜ Evaluate AFTER!",
    explanation: "Memorize this 6-step backbone: <strong>(1) Setting Goals & Objectives</strong> (first & most important) ➜ <strong>(2) Finding Resources</strong> (Human, Financial, Material, Information) ➜ <strong>(3) Creating Committees</strong> (6 committees) ➜ <strong>(4) Selecting Date & Venue</strong> (Safety #1) ➜ <strong>(5) Executing the Event</strong> (Before/During with flexibility/After clean-up) ➜ <strong>(6) Evaluating the Activities</strong> (continues after closing ceremony for continuous improvement)."
  },
  {
    id: 35,
    stage: 4,
    sprint: false,
    lessonKey: "pe_swim_strokes",
    lesson: "Unit 8 • Competitive Strokes",
    type: "order",
    prompt: "Arrange the <strong>4 exact biomechanical phases of one Breaststroke cycle</strong> in their proper timing sequence:",
    items: [
      "Arms pull",
      "Breathe",
      "Frog kick",
      "Glide"
    ],
    hint: "Think of the smooth rhythm: Pull ➜ Breathe ➜ Kick ➜ Glide (P-B-K-G)!",
    explanation: "The exact <strong>Breaststroke</strong> cycle is <strong>Arms pull ➜ Breathe ➜ Frog kick ➜ Glide</strong>! Because the arm pull lifts the upper body to breathe before the frog kick propels you into a streamlined glide, breaking this rhythm ruins efficiency and can cause disqualification in races."
  },
  {
    id: 36,
    stage: 4,
    sprint: false,
    lessonKey: "pe_outdoor",
    lesson: "Unit 9 • Outdoor Rec Safety",
    type: "order",
    prompt: "Put the <strong>4 Components of Risk Management</strong> from <em>Safety in Outdoor Recreational Activities</em> in exact logical sequence:",
    items: [
      "Risk Identification",
      "Risk Assessment (degree & probability)",
      "Managing the Risk (Eliminate → Minimize)",
      "Risk Reduction"
    ],
    hint: "Spot the hazards (Identification) ➜ gauge severity & likelihood (Assessment) ➜ apply Hierarchy of Control (Managing) ➜ reduce residual danger (Reduction)!",
    explanation: "The <strong>4 Risk Management Components</strong> flow cleanly: (1) <strong>Risk Identification</strong> ➜ (2) <strong>Risk Assessment</strong> (evaluating degree AND probability) ➜ (3) <strong>Managing the Risk</strong> using the <strong>Hierarchy of Control (1st ELIMINATE, then MINIMIZE)</strong> ➜ (4) <strong>Risk Reduction</strong>."
  },
  {
    id: 37,
    stage: 4,
    sprint: false,
    lessonKey: "pe_outdoor",
    lesson: "Unit 9 • Organizing Recreational Activity",
    type: "multi",
    prompt: "Select ALL <strong>4 Resource Types</strong> required in Step 2 (<em>Finding Resources</em>) of organizing a recreational activity — avoid the 2 distractors!",
    options: [
      "Human Resources (volunteers, staff, facilitators)",
      "Financial Resources (budget including contingency funds)",
      "Material Resources (equipment, supplies, tools)",
      "Information Resources (permits, maps, rules, schedules)",
      "Celebrity Endorsement Resources",
      "Gambling Sponsorship Resources"
    ],
    answers: [0, 1, 2, 3],
    hint: "H-F-M-I: Human, Financial (don't forget contingency funds!), Material, and Information!",
    explanation: "Step 2 (<strong>Finding Resources</strong>) rests on <strong>4 Resource Types</strong>: <strong>Human</strong>, <strong>Financial</strong> (crucially including <strong>contingency funds</strong> for emergencies!), <strong>Material</strong>, and <strong>Information</strong>."
  },
  {
    id: 38,
    stage: 4,
    sprint: true,
    lessonKey: "pe_exercise",
    lesson: "Unit 4 • Flexibility Factors",
    type: "multi",
    prompt: "Select ALL <strong>6 Factors Affecting Flexibility</strong> explicitly listed in the <em>Types of Exercise</em> handout (skip the 2 fake distractors!):",
    options: [
      "Age",
      "Genetics",
      "Muscle elasticity",
      "Joint structure",
      "Physical activity level",
      "Previous injuries",
      "Blood type",
      "Hair thickness"
    ],
    answers: [0, 1, 2, 3, 4, 5],
    hint: "All 6 are real biomechanical/biological determinants of joint ROM: Age, Genetics, Muscle elasticity, Joint structure, Physical activity level, and Previous injuries!",
    explanation: "Understanding WHY two people have different Sit-and-Reach scores: Flexibility is shaped by <strong>6 exact factors</strong> — <strong>Age, Genetics, Muscle elasticity, Joint structure, Physical activity level, and Previous injuries</strong>. Examples of flexibility exercises include hamstring, butterfly, cobra, shoulder stretches, and yoga."
  },
  {
    id: 39,
    stage: 4,
    sprint: false,
    lessonKey: "pe_outdoor",
    lesson: "Unit 9 • Leave No Trace",
    type: "multi",
    prompt: "Select ALL <strong>5 Leave No Trace (LNT) Principles</strong> explicitly listed in the AdDU PE 1 <em>Safety in Outdoor Recreational Activities</em> handout:",
    options: [
      "Plan ahead and prepare",
      "Dispose of waste responsibly",
      "Respect wildlife and natural habitats",
      "Leave natural objects undisturbed",
      "Minimize environmental impact",
      "Feed friendly wild animals trail snacks",
      "Collect rare rocks and wildflowers as souvenirs"
    ],
    answers: [0, 1, 2, 3, 4],
    hint: "Pick the 5 stewardship principles — never feed wildlife and never take natural objects as souvenirs!",
    explanation: "The PE 1 handout highlights <strong>5 Leave No Trace Principles</strong>: (1) <strong>Plan ahead and prepare</strong>, (2) <strong>Dispose of waste responsibly</strong>, (3) <strong>Respect wildlife and natural habitats</strong>, (4) <strong>Leave natural objects undisturbed</strong>, and (5) <strong>Minimize environmental impact</strong>."
  },
  {
    id: 40,
    stage: 4,
    sprint: false,
    lessonKey: "pe_outdoor",
    lesson: "Unit 9 • 6 Event Committees",
    type: "match",
    prompt: "Match 4 of the <strong>6 Organizing Committees</strong> with their core operational responsibilities:",
    pairs: [
      { left: "Program Committee", right: "Plans event flow, games/activities schedule, emcees, and run-of-show timing" },
      { left: "Logistics Committee", right: "Handles venue setup, equipment transport, sound systems, tables, and physical materials" },
      { left: "Safety & Medical Committee", right: "Manages first-aid stations, emergency response plans, hazard checks, and participant health" },
      { left: "Documentation Committee", right: "Captures photos/videos, attendance records, incident logs, and post-event reports" }
    ],
    hint: "The other 2 committees making up all 6 are Finance (budget & contingency funds) and Registration (sign-ups, waivers, participant check-in)!",
    explanation: "Know ALL <strong>6 Committees</strong> from Step 3: <strong>Program, Finance, Logistics, Registration, Safety & Medical, and Documentation</strong>. Dividing work across specialized committees prevents bottlenecks during execution."
  },
  {
    id: 41,
    stage: 4,
    sprint: true,
    lessonKey: "pe_outdoor",
    lesson: "Unit 9 • Outdoor Injury First Aid",
    type: "match",
    prompt: "Match each of the <strong>4 Common Outdoor Injuries</strong> with its exact first-aid protocol from the PE 1 safety handout:",
    pairs: [
      { left: "Falls, Trips & Slips", right: "ASSESS BEFORE MOVING the victim; apply a cold compress for swelling/sprains" },
      { left: "Cuts, Wounds & Bruises", right: "Rinse with clean water, apply antiseptic & sterile dressing, and monitor for infection" },
      { left: "Fractures", right: "IMMOBILIZE the injured limb, avoid unnecessary movement, and seek immediate medical help" },
      { left: "Insect & Animal Bites", right: "Clean immediately, apply cold compress, and get medical help for severe allergic reactions/infections" }
    ],
    hint: "Falls = ASSESS BEFORE MOVING! Cuts = clean water + antiseptic + sterile dressing! Fractures = IMMOBILIZE! Bites = clean + cold compress + watch for allergic reactions!",
    explanation: "Knowing WHY saves lives outdoors: moving a fall victim prematurely can worsen spinal/internal injuries; moving an un-immobilized fracture causes severe bone/tissue damage; and insect/animal bites can trigger life-threatening <strong>severe allergic reactions</strong> or infections."
  },
  {
    id: 42,
    stage: 4,
    sprint: false,
    lessonKey: "pe_outdoor",
    lesson: "Unit 9 • Hydration & Thermal Illnesses",
    type: "match",
    prompt: "Match the <strong>3 Thermal / Hydration Conditions</strong> and <strong>Pre-Activity Hydration Rule</strong> with their exact symptoms or guidelines:",
    pairs: [
      { left: "Dehydration", right: "Dark urine, dizziness, dry mouth; prevent by drinking BEFORE feeling thirsty" },
      { left: "Hyperthermia", right: "Elevated body temp, muscle cramps, heat exhaustion/stroke; avoid peak heat hours & use cool compresses" },
      { left: "Hypothermia", right: "Below-normal temp, shivering, slurred speech, loss of coordination; remove wet clothes, layered dry clothes & warm beverages" },
      { left: "Pre-Activity Hydration", right: "Hydrate beforehand while avoiding excess CAFFEINE and SUGARY DRINKS" }
    ],
    hint: "HYPER = too HOT (peak heat, cool compresses); HYPO = too COLD (shivering, slurred speech, wet clothes off, warm drinks); Before activity = avoid excess caffeine & sugary drinks!",
    explanation: "Notice the critical physiological contrast: <strong>Hyperthermia</strong> = overheating (muscle cramps ➜ heat exhaustion ➜ heat stroke); <strong>Hypothermia</strong> = dangerous cooling (<strong>shivering, slurred speech, loss of coordination</strong> ➜ remove wet clothing, put on layered dry clothing, give warm beverages). And always drink <strong>before feeling thirsty</strong> during activity!"
  },
  {
    id: 43,
    stage: 4,
    sprint: false,
    lessonKey: "pe_outdoor",
    lesson: "Unit 9 • Mountaineering & Trekking",
    type: "multi",
    prompt: "From the <strong>8 Mountaineering Essentials</strong> in the handout, select ALL <strong>5 valid essentials</strong> below (skip the 3 unsafe/irrelevant distractors!):",
    options: [
      "Headlamp / flashlight",
      "Trekking poles",
      "Emergency whistle",
      "Navigation tools (maps / GPS)",
      "Appropriate clothing & rain protection",
      "Heavy glass dinnerware",
      "Loud Bluetooth party speaker",
      "High-heeled dress shoes"
    ],
    answers: [0, 1, 2, 3, 4],
    hint: "The remaining 3 of the 8 Mountaineering Essentials are Backpack, Water/hydration packs, and First aid kit!",
    explanation: "Memorize all <strong>8 Mountaineering Essentials</strong>: (1) Backpack, (2) Water/hydration packs, (3) First aid kit, (4) Headlamp/flashlight, (5) Appropriate clothing & rain protection, (6) Trekking poles, (7) Emergency whistle, and (8) Navigation tools (maps/GPS). And in <strong>Trekking</strong>: <em>Before</em> = <strong>inform responsible persons of travel plans</strong>; <em>During</em> = manageable pace, follow trail markers, stay with group; <em>After</em> = equipment check & cool-down!"
  },
  {
    id: 44,
    stage: 4,
    sprint: false,
    lessonKey: "pe_nutrition",
    lesson: "Unit 5 • Meiselman & Bell (2003)",
    type: "match",
    prompt: "Match 4 of the <strong>6 Factors Influencing Food Choices</strong> (<em>Herbert L. Meiselman & Richard Bell, 2003</em>) with the exact textbook examples from the module:",
    pairs: [
      { left: "Cost (Seasonal Value)", right: "Mangoes, cantaloupes & watermelon cheaper in summer; lanzones cheaper in Sept–Oct; fish/veggies vs. ham/sausages" },
      { left: "Local Availability", right: "Living near a farm yields fresh vegetables; living by the seaside brings abundant seafood" },
      { left: "Family / Religious Traditions", right: "Cultural & faith dietary rules such as vegetarianism or avoiding pork" },
      { left: "Convenience", right: "Grabbing ready-to-eat grocery-cart junk food instead of preparing nutritious meals" }
    ],
    hint: "The other 2 of the 6 Meiselman & Bell (2003) factors are Personal Taste and Friends / Peer Influence!",
    explanation: "Remember the authors' names — <strong>Herbert L. Meiselman & Richard Bell (2003)</strong> — and ALL <strong>6 Factors</strong>: (1) Personal Taste, (2) Family/Religious Traditions, (3) Convenience, (4) Cost (summer mangoes/cantaloupes/watermelon; <strong>Sept–Oct lanzones</strong>), (5) Friends/Peer Influence, and (6) Local Availability."
  },

  /* ===================== STAGE 5 — GOD-TIER (45–55) ===================== */
  {
    id: 45,
    stage: 5,
    sprint: true,
    lessonKey: "pe_swim_hist",
    lesson: "Unit 7 • Olympic Swimming History",
    type: "match",
    prompt: "<strong>GOD-TIER TIMELINE:</strong> Pair these 4 landmark <strong>Olympic Swimming Years</strong> with their exact historical milestones from PE & Health 4:",
    pairs: [
      { left: "1896 (Athens)", right: "First modern Olympic swimming — men's ONLY: Freestyle and Breaststroke" },
      { left: "1904", right: "Backstroke officially added to the Olympic swimming program" },
      { left: "1912 (Stockholm)", right: "Women's swimming officially debuted at the Olympic Games" },
      { left: "1956 (Melbourne)", right: "Butterfly made its official Olympic debut (after 1940s breaststroke rule split)" }
    ],
    hint: "1896 = Athens men's Free & Breast; 1904 = Backstroke; 1908 = FINA formed; 1912 = Stockholm Women; 1956 = Melbourne Butterfly!",
    explanation: "You just mastered the entire Olympic Swimming evolution: <strong>1896 Athens</strong> (men's Free + Breast) ➜ <strong>1904</strong> (Backstroke) ➜ <strong>1908</strong> (<strong>FINA</strong> — <em>Fédération Internationale de Natation</em> — formed) ➜ <strong>1912 Stockholm</strong> (Women's swimming) ➜ <strong>1940s</strong> (over-head double-arm recovery forbidden in breaststroke) ➜ <strong>1956 Melbourne</strong> (Butterfly debut)!"
  },
  {
    id: 46,
    stage: 5,
    sprint: false,
    lessonKey: "pe_swim_hist",
    lesson: "Unit 7 • Swimming Pioneers & Antiquity",
    type: "match",
    prompt: "Pair these 4 legendary <strong>Swimming Historical Figures & Milestones</strong> with their exact contribution from the PE & Health 4 handout:",
    pairs: [
      { left: "Pharaoh Rameses II (1290–1224 BC)", right: "Depictions of Egyptian soldiers swimming across the Orontes River" },
      { left: "J. Arthur Trudgen (1880)", right: "Refined the crawl stroke in modern Western swimming" },
      { left: "Charles Daniels (1906)", right: "Developed the American crawl adapted from the Australian crawl" },
      { left: "David Berkoff (Late 1980s)", right: "Pioneered the underwater dolphin kick in backstroke/butterfly" }
    ],
    hint: "Rameses II = Orontes River; Trudgen (1880) = refined crawl; Daniels (1906) = American crawl; Berkoff (late 1980s) = underwater dolphin kick!",
    explanation: "Don't forget the other exact history pearls too: earliest wall carvings <strong>9000 BC</strong>; Stone Age cave art (<strong>Bíró, Révész, & Hidvégi, 2015</strong>: clinging to <strong>logs & animal bladders</strong>); warriors & heroes (Greeks, Romans, Anglo-Saxons, Scandinavians); independent crawl strokes by <strong>South Pacific & Native Americans</strong>; <strong>1828 St. George's Baths</strong> (1st public pool, England); <strong>1837 National Swimming Society</strong> (England); and <strong>1862 London</strong> (1st competitive meet)!"
  },
  {
    id: 47,
    stage: 5,
    sprint: false,
    lessonKey: "pe_swim_hist",
    lesson: "Unit 7 • Present Olympic Swimming Events",
    type: "mcq",
    prompt: "Under the <strong>Present Olympic Swimming Program</strong> described in the PE & Health 4 handout, what is the pool length, how many events exist for men and women, and what is the exact distance-freestyle difference listed?",
    options: [
      "50-meter pool with 17 events each for men and women — featuring the 1500m freestyle for MEN and 800m freestyle for WOMEN (plus 50/100/200/400 free, 100/200 back/breast/fly, 200/400 IM, 4×100 & 4×200 free relays, 4×100 medley relay, and 10km marathon).",
      "25-meter pool with 10 events total — featuring 1500m freestyle exclusively for women and 50m butterfly.",
      "100-meter pool with 21 events each — excluding the 10km open-water marathon and medley relays.",
      "50-meter pool with 12 events for men and 8 events for women — excluding the 400m Individual Medley."
    ],
    answer: 0,
    hint: "50m pool, 17 events each, 1500m free (MEN) vs. 800m free (WOMEN), plus the 10km marathon!",
    explanation: "Every count adds up cleanly to <strong>17 events</strong> in the handout's Olympic table: 5 individual freestyles (50, 100, 200, 400 + <strong>1500m Men / 800m Women</strong>) + 6 stroke events (100/200 Back, Breast, Fly) + 2 IMs (200/400) + 3 Relays (4×100 Free, 4×200 Free, 4×100 Medley) + 1 <strong>10km Marathon</strong> = <strong>17 events</strong> in a <strong>50m pool</strong>!"
  },
  {
    id: 48,
    stage: 5,
    sprint: false,
    lessonKey: "pe_swim_hist",
    lesson: "Unit 7 • 12 Pre-Swim Warm-Up Stretches",
    type: "order",
    prompt: "The PE & Health 4 swimming handout lists <strong>12 Pre-Swim Warm-Up Stretches</strong> in a strict head-to-toe-then-back sequence. Order these 5 anchor stretches from earliest to latest in that 1–12 list:",
    items: [
      "1. Neck / Head",
      "4. Biceps (after Arm/Shoulders & Chest)",
      "6. Glutes (after Triceps)",
      "9. Quadriceps (after Outer thigh & Hamstring)",
      "12. Lower back (after Calf & Upper back)"
    ],
    hint: "Top-to-bottom progression: Neck/Head (1) ➜ Arms/Chest/Biceps/Triceps (2–5) ➜ Glutes/Outer thigh/Hamstring/Quads/Calf (6–10) ➜ Upper back & Lower back (11–12)!",
    explanation: "Here is the complete 1–12 Pre-Swim Warm-Up order: <strong>1 Neck/Head, 2 Arm/Shoulders, 3 Chest, 4 Biceps, 5 Triceps, 6 Glutes, 7 Outer thigh, 8 Hamstring, 9 Quadriceps, 10 Calf, 11 Upper back, 12 Lower back</strong>. Notice how it flows systematically from upper body ➜ lower body ➜ back!"
  },
  {
    id: 49,
    stage: 5,
    sprint: true,
    lessonKey: "pe_swim_strokes",
    lesson: "Unit 8 • Rescue & Beginner Strokes",
    type: "mcq",
    prompt: "Which exact mechanical comparison distinguishes the <strong>Elementary Backstroke</strong> from the <strong>Sidestroke</strong>?",
    options: [
      "Elementary Backstroke builds beginner confidence by sliding hands up the sides to ARMPIT height and pushing down with a BREASTSTROKE kick; Sidestroke is an asymmetric lifesaving/long-distance stroke using a SCISSORS kick where the real power comes from the LEGS.",
      "Elementary Backstroke uses a dolphin kick with arms recovering high above the head; Sidestroke uses a symmetric flutter kick powered purely by the shoulders.",
      "Elementary Backstroke is an Olympic sprint stroke; Sidestroke uses a frog kick and keeps the face submerged continuously.",
      "Both Elementary Backstroke and Sidestroke rely primarily on the arms rather than the legs for propulsion."
    ],
    answer: 0,
    hint: "Elementary Back = armpit height + breaststroke kick (beginner confidence); Sidestroke = asymmetric lifesaving/long-distance + SCISSORS kick + real power from LEGS!",
    explanation: "Know BOTH non-Olympic strokes in PE & Health 4: <strong>Elementary Backstroke</strong> (beginner confidence: hands slide up to <strong>armpit height</strong>, push down + <strong>breaststroke kick</strong>) and <strong>Sidestroke</strong> (asymmetric motion for <strong>lifesaving & long-distance</strong>: uses <strong>scissors kick</strong>, and the handout stresses that <strong>the real power comes from the LEGS</strong>)."
  },
  {
    id: 50,
    stage: 5,
    sprint: false,
    lessonKey: "pe_nutrition",
    lesson: "Unit 5 • DOST-FNRI 2013 8th NNS & Water",
    type: "mcq",
    prompt: "According to the <strong>2013 8th National Nutrition Survey (NNS)</strong> cited in the Pinggang Pinoy module AND the handout's <strong>Daily Minimum Water Requirements</strong>, which set of numbers is 100% exact?",
    options: [
      "1 in 10 Filipino adults had Chronic Energy Deficiency (CED) and 3 in 10 were obese (abdominal fat); minimum water intake: Women 8 glasses, Men 10 glasses, Pregnant women 2.5 L/day, Breastfeeding women 3 L/day.",
      "3 in 10 Filipino adults had CED and 1 in 10 were obese; minimum water intake: Women 6 glasses, Men 8 glasses, Pregnant 1.5 L/day, Breastfeeding 2 L/day.",
      "5 in 10 Filipino adults had CED and 5 in 10 were obese; minimum water intake is an identical 8 glasses for everyone including breastfeeding mothers.",
      "1 in 20 Filipino adults had CED and 1 in 20 were obese; pregnant women need 4 L/day while breastfeeding women need only 2 L/day."
    ],
    answer: 0,
    hint: "2013 8th NNS = 1 in 10 CED, 3 in 10 obese! Water = Women 8 glasses, Men 10 glasses, Pregnant 2.5 L, Breastfeeding 3 L!",
    explanation: "That 2013 8th NNS double-burden statistic explains <em>why</em> DOST-FNRI, DOH, and WHO launched Pinggang Pinoy: <strong>1 in 10</strong> Filipino adults suffered <strong>Chronic Energy Deficiency (CED)</strong> while <strong>3 in 10</strong> were <strong>obese</strong> (abdominal fat)! And remember the exact hydration targets: <strong>Women = 8 glasses</strong>, <strong>Men = 10 glasses</strong>, <strong>Pregnant = 2.5 L/day</strong>, <strong>Breastfeeding = 3 L/day</strong>."
  },
  {
    id: 51,
    stage: 5,
    sprint: false,
    lessonKey: "pe_nutrition",
    lesson: "Unit 5 • Human Body Water Composition",
    type: "match",
    prompt: "The human body is ~60% water, yet organs vary dramatically. Match these 4 body structures with their exact <strong>Water Percentage</strong> from the nutrition module:",
    pairs: [
      { left: "Lungs", right: "83% water (highest listed organ!)" },
      { left: "Muscles & Kidneys", right: "79% water" },
      { left: "Brain & Heart", right: "73% water" },
      { left: "Skin (and Bones note)", right: "Skin is 64% water (while Bones are almost 1/3 water)" }
    ],
    hint: "Descending order: Lungs 83% ➜ Muscles & Kidneys 79% ➜ Brain & Heart 73% ➜ Skin 64% ➜ Bones almost 1/3!",
    explanation: "This exact water-distribution ladder (<strong>83% Lungs ➜ 79% Muscles & Kidneys ➜ 73% Brain & Heart ➜ 64% Skin ➜ ~1/3 Bones</strong>) explains why even mild dehydration rapidly impairs breathing, muscle performance, kidney clearance, and brain cognition!"
  },
  {
    id: 52,
    stage: 5,
    sprint: false,
    lessonKey: "pe_outdoor",
    lesson: "Unit 9 • Ignatian Value & Hierarchy of Control",
    type: "mcq",
    prompt: "Which <strong>Ignatian value</strong> anchors <em>Safety in Outdoor Recreational Activities</em> at AdDU, and what is the exact priority order in the <strong>Hierarchy of Control</strong> when managing a risk?",
    options: [
      "Cura Personalis (care for the whole person); in the Hierarchy of Control, organizers must FIRST try to ELIMINATE the hazard, and if elimination is impossible, then MINIMIZE the risk.",
      "Magis (doing more extreme stunts); in the Hierarchy of Control, organizers MINIMIZE risks first and ignore elimination.",
      "Ad Majorem Dei Gloriam; in the Hierarchy of Control, participants sign waivers instead of managing hazards.",
      "Cura Personalis (competitive victory); in the Hierarchy of Control, risks are accepted untouched to build toughness."
    ],
    answer: 0,
    hint: "Cura Personalis = care for the whole person! And in Hierarchy of Control: always ELIMINATE first before settling for MINIMIZE!",
    explanation: "At Ateneo de Davao University, outdoor safety is rooted in <strong>Cura Personalis</strong> (<em>care for the whole person</em> — body, mind, and well-being). Under the <strong>Hierarchy of Control</strong>, you ALWAYS attempt to <strong>1st ELIMINATE</strong> the hazard outright, and only then <strong>MINIMIZE</strong> whatever residual risk remains."
  },
  {
    id: 53,
    stage: 5,
    sprint: true,
    lessonKey: "pe_fit_tests",
    lesson: "Unit 2 • WHO BMI Classes & Test Cutoffs",
    type: "match",
    prompt: "<strong>GOD-TIER CUTOFF BOARD:</strong> Match each fitness metric with its EXACT official <strong>Excellent</strong> threshold or <strong>WHO Obesity</strong> cutoff from the PE 1 slides:",
    pairs: [
      { left: "WHO Obese Class I / II / III", right: "Class I: 30.0–34.9 | Class II: 35.0–39.9 | Class III: ≥ 40.0" },
      { left: "Push-Up Test — Excellent", right: "33+ repetitions (Very Good: 25–32; Good: 17–24; Fair: 9–16)" },
      { left: "Basic Plank — Excellent", right: "51 seconds and above (Very Good: 46–50s; Good: 31–45s)" },
      { left: "Sit-and-Reach — Excellent", right: "24.01 inches and above (Very Good: 18.11–23.62 in)" }
    ],
    hint: "WHO Obesity starts at 30 (Class I 30–34.9, II 35–39.9, III ≥40); Push-Ups 33+; Plank 51s+; Sit-and-Reach 24.01+ inches!",
    explanation: "Keep all 4 exact benchmarks razor-sharp: <strong>WHO BMI</strong> (Underweight <18.5 | Normal 18.5–24.9 | Overweight 25.0–29.9 | Obese ≥30: Class I 30.0–34.9, Class II 35.0–39.9, Class III ≥40); <strong>Push-Up Excellent = 33+</strong>; <strong>Basic Plank Excellent = 51s+</strong>; <strong>Sit-and-Reach Excellent = 24.01+ inches</strong>."
  },
  {
    id: 54,
    stage: 5,
    sprint: false,
    lessonKey: "pe_swim_hist",
    lesson: "Unit 7 • Swimming Treading Formula",
    type: "mcq",
    prompt: "In Swimming Fundamentals, what exact two-part biomechanical equation produces <strong>Treading Water</strong> (staying vertical with your head above water)?",
    options: [
      "Eggbeater kick + Sculling stroke = Treading Water",
      "Dolphin kick + Freestyle 'S' pull = Treading Water",
      "Scissors kick + Over-head recovery = Treading Water",
      "Deadman's float + Flutter kick = Treading Water"
    ],
    answer: 0,
    hint: "Two exact words from the PE & Health 4 swimming formula: Eggbeater + Sculling!",
    explanation: "Direct equation from the PE & Health 4 swimming handout: <strong>Eggbeater kick + Sculling stroke = Treading</strong>! Keeping the body vertical with head above water lets swimmers rest, scan surroundings, or assist others in deep water without touching the bottom."
  },
  {
    id: 55,
    stage: 5,
    sprint: false,
    lessonKey: "pe_eating_dis",
    lesson: "Unit 6 • Fueling Performance Tips",
    type: "multi",
    prompt: "Select ALL <strong>3 Workout Fueling, Hydration & Sleep Rules</strong> explicitly taught in the <em>Eating Habits</em> slide deck (skip the 2 myths!):",
    options: [
      "Fuel properly before AND after vigorous workouts lasting longer than 1 hour",
      "Stay hydrated with water to support strength, speed, stamina, recovery, injury prevention, and COGNITION",
      "Get at least 8 hours of sleep every night for optimal recovery and performance",
      "Skip eating for 6 hours after intense practice to burn extra fat",
      "Replace water with sugary energy drinks during every 20-minute stretch"
    ],
    answers: [0, 1, 2],
    hint: "Remember the 3 exact athletic pillars on the Fueling Performance slide: >1 hour vigorous workouts, water (including COGNITION!), and ≥8 hours of sleep!",
    explanation: "The <em>Fueling Performance</em> slides emphasize <strong>3 concrete athletic habits</strong>: (1) fuel before & after vigorous workouts lasting <strong>>1 hour</strong> (e.g., banana + whole-grain toast pre-PE; grilled chicken/rice/veggies or yogurt/fruit post-PE), (2) hydrate with water for strength, speed, stamina, recovery, injury prevention, and <strong>cognition</strong>, and (3) sleep <strong>≥8 hours nightly</strong>!"
  }
];

/* ==========================================================================
   APPLIED SCENARIOS, MATH & DIAGNOSIS MODE (25 Qs — IDs 101–125)
   Tests real calculations, exact score tables, clinical differentials & cases!
   ========================================================================== */
window.APPLICATION_QUESTIONS = [
  {
    id: 101,
    stage: 3,
    lessonKey: "pe_fit_tests",
    lesson: "🧪 Applied Math • BMI & WHO Class",
    type: "mcq",
    prompt: "<strong>SLIDE WORKED CALCULATION:</strong> A student weighs <strong>50 kg</strong> and stands <strong>1.20 m</strong> tall. Using <code>BMI = Weight (kg) / Height (m²)</code>, what is their exact BMI and official WHO classification?",
    options: [
      "BMI = 34.72 → Obese (WHO Obese Class I: 30.0–34.9)",
      "BMI = 41.67 → Obese Class III (≥ 40.0)",
      "BMI = 27.78 → Overweight (25.0–29.9)",
      "BMI = 34.72 → Obese Class II (35.0–39.9)"
    ],
    answer: 0,
    hint: "First square the height: 1.20 × 1.20 = 1.44. Then divide 50 ÷ 1.44! Check which Obese Class holds 34.72!",
    explanation: "<strong>Step-by-step:</strong> <code>Height² = 1.20 × 1.20 = 1.44</code> ➜ <code>BMI = 50 ÷ 1.44 = 34.72</code>. Under WHO cutoffs, <strong>30.0–34.9 = Obese Class I</strong> (Class II starts at 35.0; Class III is ≥ 40.0). Note the classic student mistake in option B: forgetting to SQUARE height (50 ÷ 1.20 = 41.67)!"
  },
  {
    id: 102,
    stage: 3,
    lessonKey: "pe_fit_tests",
    lesson: "🧪 Applied Math • BMI Cutoff Edge Case",
    type: "mcq",
    prompt: "<strong>CUTOFF TRAP:</strong> A college athlete weighs <strong>64 kg</strong> and is <strong>1.60 m</strong> tall. Compute their exact BMI and identify the correct WHO Weight Status category:",
    options: [
      "BMI = 25.00 → Overweight (because Normal ends at 24.9 and Overweight starts at 25.0–29.9)",
      "BMI = 25.00 → Normal (because Normal includes up to 25.5)",
      "BMI = 40.00 → Obese Class III",
      "BMI = 20.00 → Normal"
    ],
    answer: 0,
    hint: "1.60² = 2.56, and 64 ÷ 2.56 = an exact whole number! Then watch the razor-thin boundary between Normal (18.5–24.9) and Overweight (25.0–29.9)!",
    explanation: "<strong>Math:</strong> <code>1.60 × 1.60 = 2.56</code> ➜ <code>64 ÷ 2.56 = 25.00</code>. Because Normal strictly spans <strong>18.5–24.9</strong>, a BMI of exactly <strong>25.0</strong> falls into <strong>Overweight (25.0–29.9)</strong>! Also remember conceptually: BMI is a weight-to-height index and doesn't directly separate lean muscle from fat."
  },
  {
    id: 103,
    stage: 4,
    lessonKey: "pe_fit_tests",
    lesson: "🧪 Applied Math • Karvonen Method (Slide 12)",
    type: "mcq",
    prompt: "<strong>SLIDE 12 KARVONEN CALCULATION:</strong> A <strong>33-year-old</strong> has a <strong>Resting HR (RHR) of 60 bpm</strong> and wants to train in the <strong>50%–60% (Very Light)</strong> zone using <code>THR = ((MHR − RHR) × %Intensity) + RHR</code>. What is their exact Target Heart Rate range?",
    options: [
      "124–136 bpm (MHR = 187, HRR = 127; Lower: 64 + 60 = 124, Upper: 76 + 60 = 136)",
      "94–112 bpm (forgetting to subtract and add back RHR)",
      "110–130 bpm (using MHR = 200 instead of 220 − 33)",
      "140–160 bpm (multiplying MHR directly by 50–60% and adding 60)"
    ],
    answer: 0,
    hint: "Step 1: MHR = 220 − 33 = 187. Step 2: HRR = 187 − 60 = 127. Step 3: Multiply 127 × 0.50 & 127 × 0.60, then ADD RHR (60) back!",
    explanation: "<strong>Exact Slide 12 Walkthrough:</strong><br/>1) <code>MHR = 220 − 33 = 187 bpm</code><br/>2) <code>HRR = 187 − 60 = 127 bpm</code><br/>3) Lower limit: <code>(127 × 0.50) + 60 = 63.5 (≈64) + 60 = 124 bpm</code><br/>4) Upper limit: <code>(127 × 0.60) + 60 = 76.2 (≈76) + 60 = 136 bpm</code>.<br/>The 50–60% zone improves <strong>overall health and helps recovery</strong>!"
  },
  {
    id: 104,
    stage: 4,
    lessonKey: "pe_fit_tests",
    lesson: "🧪 Applied Math • Fresh Karvonen Workout",
    type: "mcq",
    prompt: "<strong>FRESH KARVONEN CASE:</strong> A <strong>20-year-old</strong> PE student has a <strong>Resting HR of 60 bpm</strong> and wants to improve <strong>aerobic fitness</strong> (<strong>Moderate Zone: 70%–80%</strong>). Using the Karvonen Method, what is their exact Target Heart Rate range?",
    options: [
      "158–172 bpm (MHR = 200, HRR = 140; Lower: 98 + 60 = 158, Upper: 112 + 60 = 172)",
      "140–160 bpm (straight % of MHR without Karvonen RHR adjustment)",
      "98–112 bpm (forgot to add Resting HR back at the end!)",
      "168–184 bpm (used 80%–90% Hard zone instead)"
    ],
    answer: 0,
    hint: "MHR = 220 − 20 = 200. HRR = 200 − 60 = 140. Now calculate 70% and 80% of 140, and DO NOT forget to add RHR (60) back!",
    explanation: "<strong>Exact Math:</strong> <code>MHR = 220 − 20 = 200</code> ➜ <code>HRR = 200 − 60 = 140</code> ➜ Lower: <code>(140 × 0.70) + 60 = 98 + 60 = 158 bpm</code>; Upper: <code>(140 × 0.80) + 60 = 112 + 60 = 172 bpm</code>. Notice option C (98–112) is the #1 exam blunder: forgetting the final <code>+ RHR</code>!"
  },
  {
    id: 105,
    stage: 3,
    lessonKey: "pe_fit_tests",
    lesson: "🧪 Applied Math • Recovery Heart Rate",
    type: "mcq",
    prompt: "Right at the end of a brisk run, Carla's <strong>Training HR is 174 bpm</strong>. Exactly <strong>1 minute after stopping</strong>, her pulse drops to <strong>136 bpm</strong>. According to Slide 9, what is her <strong>Recovery HR (HRR)</strong> and what does a LARGER 1-minute drop indicate?",
    options: [
      "38 bpm — a larger drop within 1 minute indicates stronger cardiovascular conditioning and faster heart recovery.",
      "310 bpm — Recovery HR adds Training HR and post-workout HR together.",
      "136 bpm — Recovery HR ignores Training HR completely.",
      "38 bpm — a larger drop within 1 minute means the heart is poorly conditioned and weak."
    ],
    answer: 0,
    hint: "Slide 9 formula: Recovery HR = Training HR − HR 1 minute after workout! Subtract 136 from 174!",
    explanation: "<strong>Formula (Slide 9):</strong> <code>Training HR − HR 1 min after workout = 174 − 136 = 38 bpm</code>. A fitter heart slows down more rapidly after exercise stops, giving a larger 1-minute recovery drop!"
  },
  {
    id: 106,
    stage: 4,
    lessonKey: "pe_fit_tests",
    lesson: "🧪 Applied Score Table • Beep Test (16–17 F)",
    type: "mcq",
    prompt: "<strong>BEEP TEST SCORING CASE:</strong> A <strong>17-year-old female</strong> completes shuttle <strong>8.6</strong> before the beep, then fails to reach the 20m line on <strong>8.7</strong> AND again on <strong>8.8</strong>. What is her official Beep Test score, her rating, and is it a Strength or Area for Improvement?",
    options: [
      "Official score = 8.6 (last completed end) → Rating: GOOD (Female 16–17 Good = 8.5–9.7) → Classified as a STRENGTH.",
      "Official score = 8.8 (last attempted end) → Rating: VERY GOOD → Classified as a STRENGTH.",
      "Official score = 8.7 (first missed end) → Rating: AVERAGE → Area for Improvement.",
      "Official score = 8.6 → Rating: FAIR (Female 16–17) → Area for Improvement."
    ],
    answer: 0,
    hint: "1) Two consecutive misses end the test, and score = LAST COMPLETED end (8.6)! 2) Check Female 16–17 Good range: 8.5–9.7! 3) 'Excellent' to 'Average' = Strength!",
    explanation: "Three rules tested in one shot: (1) Missing <strong>2 consecutive ends</strong> (8.7 & 8.8) stops the test, and her score is the <strong>last successfully completed end = 8.6</strong>; (2) In the <strong>Age 16–17 Female</strong> table, <strong>Good = 8.5–9.7</strong> (Average is 7.2–8.4; Very Good is 9.8–11.10); (3) Because <em>Excellent through Average</em> are <strong>Strengths</strong>, Good is a Strength!"
  },
  {
    id: 107,
    stage: 4,
    lessonKey: "pe_fit_tests",
    lesson: "🧪 Applied Score Table • Beep Test (18–25 M)",
    type: "mcq",
    prompt: "<strong>BEEP TEST CUTOFF CASE:</strong> An <strong>18-year-old male</strong> finishes the Beep Test with a final completed shuttle of <strong>7.1</strong>. Using the official <strong>Age 18–25 Male</strong> norms, what is his exact rating?",
    options: [
      "Poor (Age 18–25 Male Poor = 5.2–7.1; Fair starts at 7.2–8.5) → Area for Improvement.",
      "Fair (Age 18–25 Male Fair = 6.9–8.2) → Area for Improvement.",
      "Average (Age 18–25 Male Average = 7.0–8.5) → Strength.",
      "Very Poor (Age 18–25 Male Very Poor = < 7.2) → Area for Improvement."
    ],
    answer: 0,
    hint: "Watch the AGE BRACKET!! 6.9–8.2 is Fair for 16–17 males — NOT 18–25 males! For 18–25 males, Poor goes up to 7.1 and Fair begins at 7.2!",
    explanation: "Age bracket shift trap! For <strong>Male 16–17</strong>, 7.1 would be Fair (6.9–8.2). But this student is <strong>18 years old</strong> (<strong>Age 18–25 Male</strong>): Very Poor <code>&lt;5.2</code> | <strong>Poor <code>5.2–7.1</code></strong> | Fair <code>7.2–8.5</code> | Average <code>8.6–10.1</code> | Good <code>10.2–11.5</code> | Very Good <code>11.6–13.10</code> | Excellent <code>&gt;13.10</code>. So 7.1 = <strong>Poor</strong> (Area for Improvement)!"
  },
  {
    id: 108,
    stage: 4,
    lessonKey: "pe_fit_tests",
    lesson: "🧪 Applied Score Table • Push-Up, Plank & Sit-and-Reach",
    type: "mcq",
    prompt: "Marco records <strong>24 push-ups</strong>, holds the <strong>Basic Plank for 47 seconds</strong>, and reaches <strong>18.50 inches</strong> on the <strong>Sit-and-Reach</strong>. What is his exact trio of official ratings?",
    options: [
      "Push-Up: Good (17–24) | Basic Plank: Very Good (46–50s) | Sit-and-Reach: Very Good (18.11–23.62 in)",
      "Push-Up: Very Good (24–32) | Basic Plank: Excellent (45s+) | Sit-and-Reach: Good (12.20–19.00 in)",
      "Push-Up: Fair (17–24) | Basic Plank: Good (31–50s) | Sit-and-Reach: Excellent (18.00+ in)",
      "Push-Up: Good (17–24) | Basic Plank: Good (31–48s) | Sit-and-Reach: Fair (6.29–18.50 in)"
    ],
    answer: 0,
    hint: "Push-Up Very Good starts at 25 (so 24 = Good)! Plank Very Good = 46–50s (Excellent is 51s+)! Sit-and-Reach Very Good = 18.11–23.62 in!",
    explanation: "Exact cutoff precision: <strong>Push-Up 24</strong> sits at the top of <strong>Good (17–24)</strong> (Very Good begins at 25–32); <strong>Basic Plank 47s</strong> is <strong>Very Good (46–50s)</strong> (Excellent begins at 51s+); <strong>Sit-and-Reach 18.50 in</strong> is <strong>Very Good (18.11–23.62 in)</strong> (Excellent begins at 24.01+ in)."
  },
  {
    id: 109,
    stage: 3,
    lessonKey: "pe_training",
    lesson: "🧪 Applied Training • Principle Violation",
    type: "mcq",
    prompt: "<strong>TRAINING CASE:</strong> Miguel wants to win a powerlifting bench-press meet while simultaneously running 20 km marathon mileage every day. After two months, his maximal strength gains stall and drop. Which exact <strong>Training Principle</strong> explains this phenomenon?",
    options: [
      "Principle of Interference — simultaneously training competing components (especially high-volume endurance and maximal strength) reduces improvements in one or both.",
      "Principle of Reversibility — because he stopped exercising completely.",
      "Principle of Variety — because changing workouts always reduces strength.",
      "Principle of Individuality — because marathon runners are genetically banned from lifting."
    ],
    answer: 0,
    hint: "Look at the two competing demands: high-volume ENDURANCE + maximal STRENGTH at the same time!",
    explanation: "This is the textbook demonstration of the <strong>Principle of Interference</strong>: training one fitness component can blunt improvements in another when performed heavily at the same time — the handout specifically flags <strong>endurance and strength</strong> as the classic clashing pair!"
  },
  {
    id: 110,
    stage: 3,
    lessonKey: "pe_training",
    lesson: "🧪 Applied Training • Ceiling vs. Reversibility",
    type: "mcq",
    prompt: "Compare two athletes:<br/>• <strong>Athlete A</strong> (an elite varsity sprinter near her peak) trains 40% harder all season yet shaves only 0.08 seconds off her time.<br/>• <strong>Athlete B</strong> stops training for 5 weeks after finals and watches his cardio endurance noticeably decline.<br/>Which pair of Training Principles explains Athlete A and Athlete B respectively?",
    options: [
      "Athlete A = Principle of Ceiling (diminishing gains near genetic/max potential); Athlete B = Principle of Reversibility (losing gains when training stops).",
      "Athlete A = Principle of Reversibility; Athlete B = Principle of Specificity.",
      "Athlete A = Principle of Overload; Athlete B = Principle of Ceiling.",
      "Athlete A = Principle of Interference; Athlete B = Principle of Variety."
    ],
    answer: 0,
    hint: "A = hitting the upper limit where extra effort produces tiny gains (Ceiling); B = 'use it or lose it' after stopping (Reversibility)!",
    explanation: "<strong>Athlete A</strong> illustrates the <strong>Principle of Ceiling</strong>: everyone has a physiological limit, and the closer you approach your max potential, the smaller your gains become despite greater effort. <strong>Athlete B</strong> illustrates the <strong>Principle of Reversibility</strong> (handout: <em>Reversability</em>): fitness gains disappear when training stops or drops sharply!"
  },
  {
    id: 111,
    stage: 3,
    lessonKey: "pe_training",
    lesson: "🧪 Applied FITT • Prescription Adjustment",
    type: "mcq",
    prompt: "Sofia wants to improve her <strong>Beep Test (cardiorespiratory endurance)</strong> score, so she switches from bicep curls to 30-minute tempo runs 4×/week at 75% THR. Switching from bicep curls to tempo runs applies which <strong>FITT letter</strong> AND which <strong>Training Principle</strong>?",
    options: [
      "Type (in FITT) paired with the Principle of Specificity — choosing the exact activity mode that directly trains the targeted fitness system.",
      "Frequency (in FITT) paired with the Principle of Ceiling.",
      "Time (in FITT) paired with the Principle of Rest and Recovery.",
      "Intensity (in FITT) paired with the Principle of Interference."
    ],
    answer: 0,
    hint: "Changing WHAT activity you do (bicep curls ➜ tempo runs) = T for TYPE, directly linked to SPECIFICITY!",
    explanation: "In the <em>Training Principles</em> handout, <strong>Type</strong> (specific exercise chosen) is explicitly tied to the <strong>Principle of Specificity</strong> (your body adapts specifically to the exact stress imposed). Her 4×/week = Frequency, 75% THR = Intensity, 30 minutes = Time, and tempo running = Type!"
  },
  {
    id: 112,
    stage: 3,
    lessonKey: "pe_exercise",
    lesson: "🧪 Applied Exercise • Warm-Up Safety Audit",
    type: "mcq",
    prompt: "Before a 100-meter sprint session, a student sits down cold on the grass and holds a <strong>30-second static hamstring stretch</strong>, then immediately sprints at 100% effort, and afterwards abruptly sits on the bleachers without cooling down. Identify BOTH errors according to the PEH 1 Session 3 handout:",
    options: [
      "1) Warm-Up should use low-intensity aerobic movement + DYNAMIC stretching (arm circles, leg swings, high knees, walking lunges), NOT cold static holds; 2) Skipping Cool-Down + static stretching (~10s+) raises risk of dizziness, blood pooling, soreness, strain, and delayed recovery.",
      "1) Static stretching should be held for 2 minutes before sprinting; 2) Sitting abruptly after sprinting is the fastest way to lower heart rate safely.",
      "1) Sprinting requires zero warm-up because it is anaerobic; 2) Dynamic high knees should replace cool-down stretches.",
      "1) Only older adults need warm-ups; 2) Cool-down is only required after swimming."
    ],
    answer: 0,
    hint: "Before workout = Dynamic (moving!) to raise HR/temp/blood flow. After workout = gradual Cool-Down + Static holds (~10s+) to lower HR & prevent dizziness!",
    explanation: "Every workout needs all 3 phases in the right order: <strong>I. Warm-Up (Dynamic Stretching)</strong> prepares cold muscles, raises HR/circulation/body temp; <strong>II. Exercise Proper</strong>; <strong>III. Cool-Down (Static Stretching held ≥10s)</strong> gradually lowers HR, <strong>prevents dizziness</strong>, realigns muscle fibers, and speeds recovery."
  },
  {
    id: 113,
    stage: 3,
    lessonKey: "pe_exercise",
    lesson: "🧪 Applied Exercise • Classifying Workouts",
    type: "mcq",
    prompt: "A 20-minute outdoor class alternates <strong>30 seconds of burpees & mountain climbers</strong> with <strong>30 seconds of brisk walking</strong> across bodyweight stations inspired by military drills. Which combination of exercise types from the 7-type handout best describes this session?",
    options: [
      "HIIT (10–30 min vigorous bursts + brief recovery boosting post-exercise metabolism), Calisthenics (bodyweight + gravity), and Boot Camp Training (military-originated high-energy circuit).",
      "Pure Static Flexibility and Balance/Stability only (like Tree Pose and Tai Chi).",
      "Pure low-intensity Aerobic walking with zero anaerobic contribution.",
      "Physical Activity only — because it uses no gym barbells, it cannot be classified as Exercise."
    ],
    answer: 0,
    hint: "30s burst / 30s recovery in 20 min = HIIT! Burpees & mountain climbers with zero gear = Calisthenics! Military-style high-energy group circuit = Boot Camp!",
    explanation: "Real workouts often combine multiple exercise modalities! Here you see <strong>HIIT</strong> (10–30 min vigorous bursts + recovery, elevates post-exercise metabolism), <strong>Calisthenics</strong> (bodyweight + gravity — burpees, push-ups, squats, planks), and <strong>Boot Camp</strong> (military-originated high-energy circuit)."
  },
  {
    id: 114,
    stage: 4,
    lessonKey: "pe_nutrition",
    lesson: "🧪 Applied Nutrition • Pinggang Pinoy Plate Audit",
    type: "mcq",
    prompt: "At lunch, Paolo fills <strong>3/4 of his plate with white rice</strong>, puts a small piece of fried pork on the remaining 1/4, adds <strong>zero vegetables or fruit</strong>, and drinks two cans of iced soda. Using <strong>Pinggang Pinoy</strong>, how should he fix his plate?",
    options: [
      "Make 1/2 the plate GLOW foods (fruits & vegetables for vitamins/minerals/fiber), reduce GO foods (rice/grains) to 1/4, keep GROW foods (protein like fish/lean meat/beans) at 1/4, and replace soda with water (toward 8+ glasses/day).",
      "Make 1/2 the plate GO foods (rice), 1/2 GROW foods (pork), and drink alkaline soda.",
      "Make 3/4 the plate GROW foods (meat) and 1/4 GLOW foods, skipping rice completely.",
      "Keep the exact plate as-is since rice provides all Vitamin C, Potassium, and roughage needed."
    ],
    answer: 0,
    hint: "Exact Pinggang Pinoy proportions: 1/2 GLOW (veggies/fruits) + 1/4 GO (rice/grains) + 1/4 GROW (protein) + water instead of sugary drinks!",
    explanation: "<strong>Pinggang Pinoy (DOST-FNRI / DOH / WHO)</strong> fixes Filipino meal imbalances visually: <strong>1/2 plate GLOW</strong> (body-regulating fruits & veggies), <strong>1/4 plate GO</strong> (energy-giving rice/grains/starches), <strong>1/4 plate GROW</strong> (body-building fish/meat/eggs/beans), plus <strong>water</strong> (avoiding soda/sugary drinks). Recall too: improper diet/lifestyle leads to <strong>constipation (\"mother of all diseases\")</strong>!"
  },
  {
    id: 115,
    stage: 4,
    lessonKey: "pe_nutrition",
    lesson: "🧪 Applied Nutrition • Nutrient Deficiency Diagnosis",
    type: "mcq",
    prompt: "Three patients visit a campus clinic:<br/>• <strong>Patient 1</strong> has pale fatigue and low oxygen-carrying red blood cells (anemia).<br/>• <strong>Patient 2</strong> suffers slow blood clotting due to low prothrombin.<br/>• <strong>Patient 3</strong> has poor wound healing and impaired Vitamin A absorption.<br/>Which exact trio of nutrients are they respectively lacking?",
    options: [
      "Patient 1 = Iron | Patient 2 = Vitamin K | Patient 3 = Zinc",
      "Patient 1 = Calcium | Patient 2 = Vitamin C | Patient 3 = Potassium",
      "Patient 1 = Vitamin D | Patient 2 = Vitamin E | Patient 3 = Iron",
      "Patient 1 = Potassium | Patient 2 = Vitamin A | Patient 3 = Calcium"
    ],
    answer: 0,
    hint: "Anemia / RBC oxygen = Iron! Prothrombin / blood clotting = Vitamin K! Wound healing + Vitamin A absorption + maintaining Vitamin E = Zinc!",
    explanation: "Direct textbook mapping from the 6 Nutrients tables: <strong>Iron</strong> builds red blood cell corpuscles carrying oxygen & prevents anemia; <strong>Vitamin K</strong> (spinach, liver, broccoli) increases <strong>prothrombin</strong> for blood clotting; <strong>Zinc</strong> (meats, nuts, beans) heals wounds, boosts immunity, maintains Vitamin E levels, and aids Vitamin A absorption!"
  },
  {
    id: 116,
    stage: 4,
    lessonKey: "pe_eating_dis",
    lesson: "🧪 Clinical Diagnosis • Bulimia vs. BED",
    type: "mcq",
    prompt: "<strong>CLINICAL CASE 1:</strong> A 17-year-old student secretly consumes large amounts of food rapidly twice a week, then immediately induces vomiting and takes laxatives out of fear of gaining weight. A dentist notices <strong>worn tooth enamel</strong> and <strong>swollen cheeks/jaw</strong>. What is the exact diagnosis?",
    options: [
      "Bulimia Nervosa — recurrent bingeing paired with compensatory purging behaviors, causing stomach-acid enamel erosion and enlarged salivary glands (swollen cheeks/jaw).",
      "Binge Eating Disorder (BED) — because BED always includes self-induced vomiting and laxatives.",
      "ARFID — because worn tooth enamel is caused by hating crunchy food textures.",
      "Pica Eating Disorder — because she ate food too fast."
    ],
    answer: 0,
    hint: "Binge + compensatory behaviors (vomiting/laxatives) + swollen cheeks/jaw (enlarged salivary glands) + acid-worn enamel = classic Bulimia Nervosa!",
    explanation: "Remember the slide's exact physical clues for <strong>Bulimia Nervosa (\"The Binge–Purge Cycle\")</strong>: binge + compensatory behaviors (vomiting, laxatives/diuretics/diet pills, fasting, excessive exercise) ➜ <strong>swollen cheeks/jaw (enlarged salivary glands)</strong>, sore throat/acid reflux, and <strong>worn tooth enamel from stomach acid</strong>. If there were NO regular compensatory behaviors, it would be <strong>BED</strong>!"
  },
  {
    id: 117,
    stage: 4,
    lessonKey: "pe_eating_dis",
    lesson: "🧪 Clinical Diagnosis • ARFID vs. Anorexia",
    type: "mcq",
    prompt: "<strong>CLINICAL CASE 2:</strong> A 16-year-old refuses almost all fruits, vegetables, and meats because their slimy <strong>texture</strong> and strong <strong>smell</strong> trigger gagging. He is underweight, yet repeatedly tells his doctor he <em>wishes</em> he could gain weight and has <strong>zero fear of getting fat or body-shape distortion</strong>. What is the exact diagnosis?",
    options: [
      "Selective Eating Disorder / ARFID (Avoidant/Restrictive Food Intake Disorder) — severe restriction driven by sensory sensitivity (texture, smell, color, taste) WITHOUT fear of weight gain or body-shape concerns.",
      "Anorexia Nervosa — because any underweight teen automatically has Anorexia.",
      "Muscle Dysmorphia — because he wants to gain weight.",
      "Binge Eating Disorder — because he avoids eating in public."
    ],
    answer: 0,
    hint: "Notice the smoking gun: sensory sensitivity (texture/smell) + NO fear of weight gain or body-image distortion!",
    explanation: "This is the #1 clinical differential between <strong>Anorexia Nervosa</strong> and <strong>ARFID</strong>: both can cause low weight and nutritional deficiency, <em>but</em> <strong>Anorexia</strong> is driven by an <strong>intense fear of gaining weight & distorted body image</strong>, whereas <strong>ARFID</strong> is driven by sensitivity to <strong>texture, smell, color, or taste</strong> with <strong>NO fear of weight gain or body-shape concerns</strong>!"
  },
  {
    id: 118,
    stage: 4,
    lessonKey: "pe_eating_dis",
    lesson: "🧪 Clinical Diagnosis • Pica & Muscle Dysmorphia",
    type: "mcq",
    prompt: "<strong>CLINICAL CASE 3:</strong><br/>• <strong>Case X:</strong> For 3 straight months, a student compulsively chews bowls of ice and eats classroom chalk, and blood work reveals <strong>iron deficiency</strong>.<br/>• <strong>Case Y:</strong> A visibly muscular gym-goer lifts 3 hours daily, avoids mirrors or checks them obsessively, takes unsafe supplements, and is convinced his body is <strong>\"too small\"</strong>.<br/>Diagnose Case X and Case Y:",
    options: [
      "Case X = Pica Eating Disorder (non-food/non-nutritive eating ≥1 month; compulsive ice chewing linked to iron deficiency) | Case Y = Muscle Dysmorphia (subtype of Body Dysmorphic Disorder).",
      "Case X = Anorexia Nervosa | Case Y = Binge Eating Disorder.",
      "Case X = Bulimia Nervosa | Case Y = Distracted Eating.",
      "Case X = ARFID | Case Y = Fueling Performance."
    ],
    answer: 0,
    hint: "Non-food items ≥1 month + compulsive ice chewing linked to iron deficiency = Pica! Muscular yet believing you're 'too small' = Muscle Dysmorphia (subtype of BDD)!",
    explanation: "Lock in both fine clinical details from the slides: <strong>Pica</strong> requires eating non-food, non-nutritive items for <strong>≥1 month</strong> (dirt, clay, chalk, paper, soap, hair, paint chips, or <strong>compulsive ice chewing linked to iron deficiency</strong> — risking dental damage, constipation, intestinal blockage, poisoning/infections). <strong>Muscle Dysmorphia</strong> is a subtype of <strong>Body Dysmorphic Disorder</strong> marked by believing one is \"too small\" or not lean/muscular enough."
  },
  {
    id: 119,
    stage: 4,
    lessonKey: "pe_swim_strokes",
    lesson: "🧪 Applied Swimming • Freestyle & Backstroke Fix",
    type: "mcq",
    prompt: "During PE 4 pool assessment, Coach observes two swimmers:<br/>• <strong>Swimmer 1 (Freestyle)</strong> lifts her entire head straight up out of the water every time she breathes and instantly slows down.<br/>• <strong>Swimmer 2 (Backstroke)</strong> pulls with her pinky exiting the water first while keeping her shoulders locked flat with zero roll.<br/>What exact mechanical corrections do they need?",
    options: [
      "Swimmer 1 must TURN her head only enough to breathe (lifting the head increases drag & slows you down); Swimmer 2 must let the THUMB leave the water first and add side-to-side body roll with equal arm strength.",
      "Swimmer 1 should lift her head higher and kick upward; Swimmer 2 should keep shoulders flat and switch to a frog kick.",
      "Swimmer 1 should hold her breath for the full 50m; Swimmer 2 should exit with the palm flat and eliminate the 'S' pull.",
      "Both swimmers are executing textbook Olympic form and require zero correction."
    ],
    answer: 0,
    hint: "Freestyle = TURN head just enough (don't lift!). Backstroke = THUMB exits first + side-to-side body roll + equal arm strength!",
    explanation: "Knowing <em>why</em> the cues exist makes them unforgettable: lifting your head in <strong>Freestyle</strong> drops your hips and creates massive drag (slowing you down); in <strong>Backstroke</strong>, exiting <strong>thumb-first</strong> prevents shoulder impingement, while <strong>side-to-side body roll</strong> and <strong>equal arm strength</strong> keep you straight and powerful!"
  },
  {
    id: 120,
    stage: 4,
    lessonKey: "pe_swim_strokes",
    lesson: "🧪 Applied Swimming • Butterfly Timing Fix",
    type: "mcq",
    prompt: "In <strong>Butterfly</strong> practice, a swimmer performs <strong>only 1 kick per arm stroke</strong> and keeps his head lifted up watching the wall until his arms are already swinging wide past a <strong>\"T\"</strong> position. Which TWO exact handout mechanics is he violating?",
    options: [
      "Butterfly requires TWO dolphin kicks per arm stroke (with earthworm torso undulation) AND the head must lay down BEFORE arm recovery reaches a 'T' position.",
      "Butterfly requires 4 flutter kicks per arm stroke and underwater arm recovery.",
      "Butterfly requires 1 frog kick per arm stroke and keeping the head above water the entire lap.",
      "Butterfly forbids dolphin kicks and requires palms to face inward during recovery."
    ],
    answer: 0,
    hint: "Check the exact numbers & letter from the Butterfly notes: how many kicks per arm stroke, and BEFORE what letter shape must the head lay down?!",
    explanation: "Nail every Butterfly biomechanical checkpoint: <strong>dolphin kick (mermaid)</strong>, <strong>earthworm torso undulation</strong>, <strong>TWO kicks per arm stroke</strong>, palms facing outward, above-water arm recovery, breathe at end of arm stroke, and <strong>head lays down BEFORE arm recovery reaches a \"T\"</strong>!"
  },
  {
    id: 121,
    stage: 4,
    lessonKey: "pe_swim_hist",
    lesson: "🧪 Applied Swimming • Buoyancy & Rescue Choice",
    type: "mcq",
    prompt: "A lifeguard must tow a tired swimmer a long distance across calm water while keeping one arm free to support the victim, and also wants a <strong>leg-powered asymmetric stroke</strong>. Which stroke from PE & Health 4 is specifically built for this purpose?",
    options: [
      "Sidestroke — an asymmetric stroke designed for lifesaving and long-distance swimming using a scissors kick, where the real power comes from the LEGS.",
      "Butterfly — because it burns 800 kcal/hr and uses above-water double-arm recovery.",
      "Breaststroke — because missing 1 stroke doesn't affect timing.",
      "Deadman's Float — because it keeps both hands locked underwater."
    ],
    answer: 0,
    hint: "Asymmetric motion + lifesaving & long-distance + scissors kick + real power from LEGS!",
    explanation: "<strong>Sidestroke</strong> is the signature <strong>lifesaving and long-distance</strong> stroke in PE & Health 4: its asymmetric side-lying motion frees an arm to carry a victim or gear while the <strong>scissors kick</strong> delivers real propulsion power from the <strong>LEGS</strong>!"
  },
  {
    id: 122,
    stage: 4,
    lessonKey: "pe_outdoor",
    lesson: "🧪 Applied Outdoor Safety • Cold Mountain Emergency",
    type: "mcq",
    prompt: "<strong>FIELD EMERGENCY:</strong> Halfway up a rain-soaked mountain trail, a trekker starts <strong>shivering uncontrollably, slurring her words, and stumbling with loss of coordination</strong> in wet clothes. Identify the condition AND the exact 3-part immediate field treatment:",
    options: [
      "Hypothermia (below-normal body temperature) → immediately REMOVE wet clothing, dress in LAYERED DRY clothing, and provide WARM beverages.",
      "Hyperthermia → apply cold compresses and pour ice water over her head.",
      "Dehydration → give caffeinated energy drinks and make her sprint uphill to warm up.",
      "Insect bite reaction → immobilize her leg with a splint and leave her wet jacket on."
    ],
    answer: 0,
    hint: "Shivering + slurred speech + loss of coordination + wet clothes = dangerously LOW body temp (Hypothermia)! Wet off ➜ layered dry on ➜ warm beverages!",
    explanation: "Recognizing <strong>Hypothermia</strong> early prevents tragedy: red-flag signs are <strong>shivering, slurred speech, and loss of coordination</strong>. Immediate protocol: <strong>remove wet clothing</strong> (wet fabric rapidly drains body heat), insulate with <strong>layered dry clothing</strong>, and give <strong>warm beverages</strong>!"
  },
  {
    id: 123,
    stage: 4,
    lessonKey: "pe_outdoor",
    lesson: "🧪 Applied Outdoor Safety • Fall vs. Fracture Protocol",
    type: "mcq",
    prompt: "During an outdoor camp trek, a participant slips on wet roots, tumbles down a bank, and cries out holding a visibly deformed forearm. Several panicking teammates rush to yank him to his feet and walk him to camp. Why must the <strong>Safety & Medical Committee</strong> stop them?",
    options: [
      "For Falls/Trips/Slips you must ASSESS BEFORE MOVING the victim, and for suspected Fractures you must IMMOBILIZE the injured area, avoid unnecessary movement, and seek immediate medical help.",
      "Because only the Documentation Committee is allowed to touch injured participants.",
      "Because fractures heal faster when the victim shakes the arm vigorously and jogs back to base.",
      "Because outdoor injuries never require medical help if a cold compress is applied."
    ],
    answer: 0,
    hint: "Two golden outdoor first-aid rules combined: Falls = ASSESS BEFORE MOVING; Fractures = IMMOBILIZE + avoid unnecessary movement + immediate medical help!",
    explanation: "Combining both PE 1 protocols: for <strong>Falls, Trips & Slips</strong>, always <strong>assess BEFORE moving the victim</strong> (to rule out neck/spine/bone trauma); for <strong>Fractures</strong>, <strong>immobilize</strong>, avoid unnecessary movement, and get immediate medical attention — true <strong>Cura Personalis</strong> in action!"
  },
  {
    id: 124,
    stage: 4,
    lessonKey: "pe_outdoor",
    lesson: "🧪 Applied Organizing • Venue & Budget Decisions",
    type: "mcq",
    prompt: "An SHS student council is choosing between two campsites for a Fun Hike:<br/>• <strong>Site A:</strong> Scenic cliffside, cheap, but ambulances cannot reach it and there are no restrooms.<br/>• <strong>Site B:</strong> Safe marked trails, full emergency-vehicle access, adequate facilities, eco-friendly waste bins — slightly pricier, so the Finance Committee sets aside an extra reserve fund.<br/>Which organizing principles justify picking Site B and budgeting that reserve?",
    options: [
      "In Step 4 (Selecting Date & Venue), SAFETY is the HIGHEST priority alongside accessibility (including emergency vehicles), adequate facilities & sustainability; the extra reserve is a Financial Resource called CONTINGENCY FUNDS (Step 2).",
      "In Step 4, low price always outweighs emergency-vehicle access; reserve money is a Material Resource.",
      "Site A is superior because scenic photos help the Documentation Committee more than safety.",
      "Contingency funds are illegal in student organizing and should never be included in Financial Resources."
    ],
    answer: 0,
    hint: "Venue #1 priority = SAFETY (+ emergency vehicle access + facilities + sustainability). Emergency money reserve = CONTINGENCY FUNDS under Financial Resources!",
    explanation: "Notice how Steps 2 & 4 connect in real event planning: <strong>Site B</strong> satisfies all 4 venue criteria (<strong>Safety = HIGHEST priority</strong>, Accessibility incl. <strong>emergency vehicles</strong>, Adequate facilities, Environmental sustainability), while setting aside <strong>contingency funds</strong> is an explicit requirement under <strong>Financial Resources</strong> in Step 2!"
  },
  {
    id: 125,
    stage: 5,
    lessonKey: "pe_eating_dis",
    lesson: "🧪 Applied Nutrition • Distracted vs. Performance Eating",
    type: "mcq",
    prompt: "Before a <strong>90-minute vigorous varsity training</strong>, Dana scrolls TikTok while eating chips (losing track of how much she ate), drinks only 2 glasses of water all day, and slept 5 hours last night. Using the <em>Eating Habits</em> slides, identify her current eating pattern AND the exact 3 fixes to switch to <strong>Fueling Performance</strong>:",
    options: [
      "Current habit = Distracted Eating (screen focus blunts hunger/fullness cues); Fixes = (1) fuel properly before & after vigorous workouts >1 hr (e.g., banana + whole-grain toast pre; grilled chicken/rice/veggies post), (2) hydrate well with water (for stamina, recovery, injury prevention & cognition), and (3) sleep ≥8 hours nightly.",
      "Current habit = Social Eating; Fixes = fast before practice, drink alkaline soda, and sleep 4 hours.",
      "Current habit = Muscle Dysmorphia; Fixes = eliminate all carbohydrates and stop drinking water during exercise.",
      "Current habit = Emotional Eating; Fixes = only eat after workouts lasting over 4 hours."
    ],
    answer: 0,
    hint: "Screen scrolling while snacking without noticing fullness = Distracted Eating! And recall the exact 3 Fueling Performance thresholds: >1 hr vigorous workout, water (incl. cognition), and ≥8 hrs sleep!",
    explanation: "Great synthesis of the entire <em>Eating Habits</em> deck! Scrolling screens during snacks is classic <strong>Distracted Eating</strong> (blunts hunger & fullness cues, reduces mindfulness). Switching to <strong>Fueling Performance</strong> means applying all 3 evidence-based tips: fueling before & after vigorous workouts <strong>>1 hour</strong>, hydrating with water (even supporting <strong>cognition</strong>!), and sleeping <strong>≥8 hours nightly</strong>!"
  },
  {
    id: 126,
    stage: 3,
    lessonKey: "pe_intro_fit",
    lesson: "🧪 Applied Fitness • HRF vs. SRF Diagnosis",
    type: "mcq",
    prompt: "<strong>HRF vs. SRF CASE:</strong> A physical therapist designs a program to help an office worker carry groceries effortlessly and lower her risk of heart disease and diabetes, while a basketball coach runs cone agility drills so a point guard can dodge defenders faster. Which category is EACH professional targeting?",
    options: [
      "The physical therapist targets Health-Related Fitness (daily functioning + chronic disease prevention); the basketball coach targets Skill-Related Fitness (motor-skill sports performance).",
      "Both target Skill-Related Fitness because carrying groceries is a competitive motor sport.",
      "The physical therapist targets Skill-Related Fitness; the basketball coach targets Body Composition only.",
      "Both target Flexibility exclusively."
    ],
    answer: 0,
    hint: "Daily living + reducing chronic disease risk = HRF! Excelling in motor-skill sports = SRF!",
    explanation: "Knowing <em>why</em> fitness is split into two categories makes every scenario obvious: <strong>HRF</strong> directly protects health, daily functioning, and chronic-disease prevention, whereas <strong>SRF</strong> enhances motor-skill performance in sports!"
  },
  {
    id: 127,
    stage: 3,
    lessonKey: "pe_intro_fit",
    lesson: "🧪 Applied Fitness • Strength vs. Endurance Trap",
    type: "mcq",
    prompt: "<strong>FITNESS DETECTIVE TRAP:</strong> Compare three gym actions:<br/>1) Lifting your absolute heaviest 1-rep barbell once.<br/>2) Doing 40 nonstop bodyweight squats without tiring.<br/>3) Running continuously around a track for 35 minutes.<br/>Which exact trio of HRF components is being demonstrated in order?",
    options: [
      "1) Muscular Strength (max force produced) | 2) Muscular Endurance (repeating muscle contractions without tiring) | 3) Cardiorespiratory Endurance (entire body working long duration without stopping)",
      "1) Muscular Endurance | 2) Muscular Strength | 3) Flexibility",
      "1) Body Composition | 2) Cardiorespiratory Endurance | 3) Muscular Strength",
      "1) Flexibility | 2) Muscular Strength | 3) Muscular Endurance"
    ],
    answer: 0,
    hint: "Peak 1-rep force = Muscular STRENGTH; many reps without tiring = Muscular ENDURANCE; whole-body long continuous work = CARDIORESPIRATORY Endurance!",
    explanation: "Students frequently mix up Muscular Strength, Muscular Endurance, and Cardiorespiratory Endurance! Always ask: is it <strong>peak force</strong> (Strength), <strong>local muscle reps/hold without tiring</strong> (Muscular Endurance), or <strong>entire-body sustained aerobic effort</strong> (Cardiorespiratory Endurance)?"
  },
  {
    id: 128,
    stage: 3,
    lessonKey: "pe_intro_fit",
    lesson: "🧪 Applied Fitness • Body Composition Concept",
    type: "mcq",
    prompt: "Two students both weigh <strong>62 kg</strong> and are the exact same height, yet Student A has high skeletal muscle mass and healthy bone density while Student B has high excess body fat and low muscle mass. Which HRF component explains why their health profiles differ completely despite identical scale weights?",
    options: [
      "Body Composition — because it evaluates the relative proportions of different tissues (fat, muscle, bone, and organs), not just total body weight.",
      "Flexibility — because muscle mass determines joint range of motion.",
      "Cardiorespiratory Endurance — because scale weight directly measures VO2 max.",
      "Skill-Related Fitness — because body fat only affects sports agility."
    ],
    answer: 0,
    hint: "Same weight on the scale, totally different ratio of fat, muscle, bone, and organs!",
    explanation: "This captures the true conceptual heart of <strong>Body Composition</strong>: total weight alone hides what your body is made of! Body Composition measures the relative proportions of <strong>fat, muscle, bone, and organs</strong>."
  }
];

/* ==========================================================================
   NIGHTMARE GENIUS GAUNTLET (25 BRUTAL FINE-PRINT & RECALL Qs — IDs 201–225)
   Zero-choice exact recall + razor-sharp numbers, years, formulas & mechanics!
   ========================================================================== */
window.NIGHTMARE_QUESTIONS = [
  {
    id: 201,
    stage: 5,
    lessonKey: "pe_outdoor",
    lesson: "💀 Nightmare Recall • Ignatian Value",
    type: "input",
    prompt: "<strong>ZERO-CHOICE RECALL:</strong> Type the exact <strong>two-word Latin Ignatian value</strong> (meaning <em>\"care for the whole person\"</em>) highlighted in <em>Safety in Outdoor Recreational Activities</em>:",
    placeholder: "Type two Latin words...",
    displayAnswer: "Cura Personalis",
    acceptedAnswers: ["cura personalis", "curapersonalis"],
    hint: "Two Latin words starting with C and P — literally 'care of the person'!",
    explanation: "<strong>Cura Personalis</strong> (<em>care for the whole person</em>) is the Ignatian value anchoring outdoor recreation safety at Ateneo de Davao University."
  },
  {
    id: 202,
    stage: 5,
    lessonKey: "pe_training",
    lesson: "💀 Nightmare Recall • Training Principles",
    type: "input",
    prompt: "<strong>ZERO-CHOICE RECALL:</strong> Type the exact name of the <strong>Training Principle</strong> stating that simultaneously training one fitness component (especially endurance and strength) reduces improvements in another:",
    placeholder: "Type the principle name...",
    displayAnswer: "Interference (Principle of Interference)",
    acceptedAnswers: ["interference", "principle of interference", "interference principle"],
    hint: "Starts with I — like radio signals clashing with each other!",
    explanation: "The <strong>Principle of Interference</strong> explains why heavily training conflicting physiological demands (especially endurance & strength) at the same time blunts maximal gains in one or both."
  },
  {
    id: 203,
    stage: 5,
    lessonKey: "pe_training",
    lesson: "💀 Nightmare Recall • Training Principles",
    type: "input",
    prompt: "<strong>ZERO-CHOICE RECALL:</strong> Type the exact name of the <strong>Training Principle</strong> stating that fitness gains are lost when training stops or is greatly reduced (both standard and handout spellings accepted!):",
    placeholder: "Type the principle name...",
    displayAnswer: "Reversibility (handout: Reversability)",
    acceptedAnswers: ["reversibility", "reversability", "principle of reversibility", "principle of reversability"],
    hint: "Starts with R — your fitness gains go in REVERSE when you stop training!",
    explanation: "The <strong>Principle of Reversibility</strong> (spelled <em>Reversability</em> in the handout — both accepted here!) means gains fade away if you stop or drastically reduce training."
  },
  {
    id: 204,
    stage: 5,
    lessonKey: "pe_nutrition",
    lesson: "💀 Nightmare Recall • Pinggang Pinoy Agency",
    type: "input",
    prompt: "<strong>ZERO-CHOICE RECALL:</strong> Type the acronym of the Philippine government food & nutrition research institute (under DOST) that developed <strong>Pinggang Pinoy</strong> in collaboration with DOH and WHO:",
    placeholder: "e.g. DOST-____",
    displayAnswer: "DOST-FNRI (or FNRI)",
    acceptedAnswers: ["dost fnri", "dost-fnri", "fnri", "food and nutrition research institute"],
    hint: "F-N-R-I — Food and Nutrition Research Institute under DOST!",
    explanation: "<strong>DOST-FNRI</strong> (Department of Science and Technology – Food and Nutrition Research Institute) developed <strong>Pinggang Pinoy</strong> alongside <strong>DOH</strong> and <strong>WHO</strong>."
  },
  {
    id: 205,
    stage: 5,
    lessonKey: "pe_nutrition",
    lesson: "💀 Nightmare Recall • Vitamin K Biochemistry",
    type: "input",
    prompt: "<strong>ZERO-CHOICE RECALL:</strong> Vitamin K (spinach, liver, broccoli) aids blood clotting by increasing levels of which exact clotting protein named in the nutrition handout?",
    placeholder: "Type the exact protein name...",
    displayAnswer: "Prothrombin",
    acceptedAnswers: ["prothrombin"],
    hint: "Starts with PRO- and ends with -THROMBIN!",
    explanation: "Fine-print gold from the Vitamin table: <strong>Vitamin K</strong> aids blood clotting specifically by increasing <strong>prothrombin</strong>!"
  },
  {
    id: 206,
    stage: 5,
    lessonKey: "pe_nutrition",
    lesson: "💀 Nightmare Recall • Vitamin Chemical Names",
    type: "input",
    prompt: "<strong>ZERO-CHOICE RECALL:</strong> Type the exact chemical name given in parentheses for <strong>Vitamin E</strong> (found in dark leafy greens & whole grains, supporting nerves and muscles):",
    placeholder: "Type chemical name of Vitamin E...",
    displayAnswer: "Tocopherol",
    acceptedAnswers: ["tocopherol", "tocopherols"],
    hint: "Starts with T-O-C-O-! (Remember: Vit A = beta carotene, Vit C = ascorbic acid, Vit E = T________!)",
    explanation: "Memorize all 3 parenthetical chemical names in the Vitamin table: <strong>Vitamin A = beta carotene</strong>, <strong>Vitamin E = tocopherol</strong>, and <strong>Vitamin C = ascorbic acid</strong> (plus <strong>Vitamin D = \"sunshine\" vitamin</strong>)!"
  },
  {
    id: 207,
    stage: 5,
    lessonKey: "pe_eating_dis",
    lesson: "💀 Nightmare Recall • Eating Disorders",
    type: "input",
    prompt: "<strong>ZERO-CHOICE RECALL:</strong> Type the exact name of the eating disorder defined by repeatedly eating non-food, non-nutritive substances (such as dirt, clay, chalk, paper, soap, hair, paint chips, or compulsive ice linked to iron deficiency) for <strong>≥1 month</strong>:",
    placeholder: "Type the disorder name...",
    displayAnswer: "Pica (Pica Eating Disorder)",
    acceptedAnswers: ["pica", "pica eating disorder", "pica disorder"],
    hint: "Short 4-letter word starting with P!",
    explanation: "<strong>Pica Eating Disorder</strong> involves repeatedly eating non-food, non-nutritive substances for <strong>at least 1 month</strong> (developmentally inappropriate and not culturally accepted) — and compulsive ice chewing is notably linked to <strong>iron deficiency</strong>!"
  },
  {
    id: 208,
    stage: 5,
    lessonKey: "pe_eating_dis",
    lesson: "💀 Nightmare Recall • Eating Disorders",
    type: "input",
    prompt: "<strong>ZERO-CHOICE RECALL:</strong> Type the <strong>5-letter acronym</strong> for <em>Avoidant/Restrictive Food Intake Disorder</em> (also called Selective Eating Disorder), where people avoid foods due to texture/smell/color/taste with NO fear of weight gain:",
    placeholder: "Type 5-letter acronym...",
    displayAnswer: "ARFID",
    acceptedAnswers: ["arfid", "avoidant restrictive food intake disorder", "selective eating disorder"],
    hint: "A-R-F-I-D: Avoidant / Restrictive Food Intake Disorder!",
    explanation: "<strong>ARFID</strong> (<em>Avoidant/Restrictive Food Intake Disorder</em>) — also called Selective Eating Disorder — is crucially distinguished from Anorexia Nervosa because there is <strong>NO fear of weight gain or body-shape concern</strong>."
  },
  {
    id: 209,
    stage: 5,
    lessonKey: "pe_swim_hist",
    lesson: "💀 Nightmare Recall • Calorie Chart Peak",
    type: "input",
    prompt: "<strong>ZERO-CHOICE RECALL:</strong> Which single swimming stroke burns an astonishing <strong>800 calories per hour</strong> — the HIGHEST on the PE & Health 4 calorie chart?",
    placeholder: "Type the stroke name...",
    displayAnswer: "Butterfly",
    acceptedAnswers: ["butterfly", "butterfly stroke"],
    hint: "Two dolphin kicks per arm stroke, earthworm undulation, debuted in the 1956 Melbourne Olympics!",
    explanation: "<strong>Butterfly</strong> burns <strong>800 kcal/hr</strong> (highest), compared with Freestyle/Fast (550), Backstroke/Slow (450), and Breaststroke (360 — lowest)."
  },
  {
    id: 210,
    stage: 5,
    lessonKey: "pe_swim_hist",
    lesson: "💀 Nightmare Recall • Calorie Chart Lowest",
    type: "input",
    prompt: "<strong>ZERO-CHOICE RECALL:</strong> Which swimming stroke burns the <strong>LOWEST</strong> calories per hour on the PE & Health 4 chart at <strong>360 kcal/hr</strong>?",
    placeholder: "Type the stroke name...",
    displayAnswer: "Breaststroke",
    acceptedAnswers: ["breaststroke", "breast stroke"],
    hint: "Uses the frog kick + glide, and missing 1 stroke can disqualify you in competition!",
    explanation: "<strong>Breaststroke</strong> burns <strong>360 kcal/hr</strong> — the lowest on the 1-hour chart — because of its gliding phase between strokes."
  },
  {
    id: 211,
    stage: 5,
    lessonKey: "pe_swim_hist",
    lesson: "💀 Nightmare Recall • 5 Floats Benchmark",
    type: "input",
    prompt: "<strong>ZERO-CHOICE RECALL:</strong> Which of the 5 swimming floats requires floating face-down while <strong>holding your ankles for at least 10 seconds</strong>?",
    placeholder: "Type the float name...",
    displayAnswer: "Jellyfish (Jellyfish Float)",
    acceptedAnswers: ["jellyfish", "jellyfish float"],
    hint: "Named after a drifting sea creature with dangling tentacles!",
    explanation: "The <strong>Jellyfish Float</strong> requires holding your ankles for <strong>≥10 seconds</strong>, whereas the <strong>Starfish Float</strong> is the most relaxing float (you can practically doze off!)."
  },
  {
    id: 212,
    stage: 5,
    lessonKey: "pe_swim_hist",
    lesson: "💀 Nightmare Recall • FINA Founding Year",
    type: "input",
    prompt: "<strong>ZERO-CHOICE RECALL:</strong> In what exact <strong>year</strong> was <strong>FINA</strong> (<em>Fédération Internationale de Natation</em>) founded as the IOC-recognized world governing body of swimming?",
    placeholder: "Type 4-digit year...",
    displayAnswer: "1908",
    acceptedAnswers: ["1908"],
    hint: "Right between 1904 (Backstroke added) and 1912 (Women's swimming added in Stockholm)!",
    explanation: "<strong>1908</strong>! Timeline anchor: 1896 Athens ➜ 1904 Backstroke ➜ <strong>1908 FINA</strong> ➜ 1912 Stockholm Women ➜ 1956 Melbourne Butterfly."
  },
  {
    id: 213,
    stage: 5,
    lessonKey: "pe_swim_hist",
    lesson: "💀 Nightmare Recall • First Public Pool",
    type: "input",
    prompt: "<strong>ZERO-CHOICE RECALL:</strong> In what exact <strong>year</strong> did <strong>St. George's Baths</strong> (the first public swimming pool, in England) open?",
    placeholder: "Type 4-digit year...",
    displayAnswer: "1828",
    acceptedAnswers: ["1828"],
    hint: "Nine years before England's 1837 National Swimming Society!",
    explanation: "<strong>1828</strong> — <strong>St. George's Baths</strong> opened in England, followed by the <strong>1837 National Swimming Society</strong> and the <strong>1862 London</strong> first competitive meet!"
  },
  {
    id: 214,
    stage: 5,
    lessonKey: "pe_swim_hist",
    lesson: "💀 Nightmare Recall • Ancient Swimming River",
    type: "input",
    prompt: "<strong>ZERO-CHOICE RECALL:</strong> Ancient Egyptian depictions of <strong>Pharaoh Rameses II (1290–1224 BC)</strong> show soldiers swimming across which exact river?",
    placeholder: "Type the river name...",
    displayAnswer: "Orontes (Orontes River)",
    acceptedAnswers: ["orontes", "orontes river", "river orontes"],
    hint: "NOT the Nile!! Starts with O-R-O-N-...",
    explanation: "Classic detail trap!! Most people guess the Nile, but the PE & Health 4 handout specifically states <strong>Pharaoh Rameses II's</strong> soldiers swimming across the <strong>Orontes River</strong>!"
  },
  {
    id: 215,
    stage: 5,
    lessonKey: "pe_fit_tests",
    lesson: "💀 Nightmare Recall • Beep Test Distance",
    type: "input",
    prompt: "<strong>ZERO-CHOICE RECALL:</strong> In the <strong>Beep Test</strong>, how many <strong>meters</strong> apart are the two end lines that runners shuttle continuously between?",
    placeholder: "Type the number of meters...",
    displayAnswer: "20 meters (20m)",
    acceptedAnswers: ["20", "20m", "20 m", "20 meters", "20 meter", "twenty", "twenty meters"],
    hint: "That's why one of its aliases is the '__-meter shuttle run'!",
    explanation: "<strong>20 meters!</strong> The Beep Test (multi-stage fitness test / bleep test / pacer test / <strong>20-meter shuttle run</strong>) has <strong>21 levels</strong> between two ends <strong>20m apart</strong>."
  },
  {
    id: 216,
    stage: 5,
    lessonKey: "pe_nutrition",
    lesson: "💀 Nightmare Fine Print • Constipation Quote",
    type: "mcq",
    prompt: "<strong>FINE-PRINT TRAP:</strong> In the <em>Eating Habits: Food and Nutrition</em> module, an improper diet and lifestyle is specifically warned to cause which condition nicknamed <strong>\"the mother of all diseases\"</strong>?",
    options: [
      "Constipation",
      "Hypothermia",
      "Anemia",
      "Muscle Dysmorphia"
    ],
    answer: 0,
    hint: "Linked directly to poor lifestyle, low water intake, and lack of dietary roughage/fiber!",
    explanation: "Exact quote from the <em>Eating Habits: Food and Nutrition</em> handout: improper lifestyle leads to <strong>constipation (\"mother of all diseases\")</strong> — which is why roughage (carbohydrates/GLOW fruits & veggies) and proper hydration are vital!"
  },
  {
    id: 217,
    stage: 5,
    lessonKey: "pe_nutrition",
    lesson: "💀 Nightmare Fine Print • Seasonal Fruit Months",
    type: "mcq",
    prompt: "Under <strong>Cost</strong> in the <em>Meiselman & Bell (2003)</em> food choice factors, which exact Filipino seasonal fruit pairing & months are cited in the module?",
    options: [
      "Mangoes, cantaloupes, and watermelon are cheaper in SUMMER; lanzones are cheaper in SEPTEMBER–OCTOBER.",
      "Lanzones are cheapest in March–April; mangoes are cheapest only in December.",
      "Strawberries and apples are cheaper in summer; durian is cheapest in January–February.",
      "Bananas and potatoes are exclusively seasonal in September–October."
    ],
    answer: 0,
    hint: "Summer = mangoes, cantaloupes, watermelon; Ber-months start = lanzones in Sept–Oct!",
    explanation: "Direct detail from the <em>Cost</em> factor: choosing seasonal produce saves money — <strong>mangoes, cantaloupes, and watermelon</strong> are cheaper in <strong>summer</strong>, while <strong>lanzones</strong> are cheaper in <strong>September–October</strong> (and buying nutritious fish & vegetables is far smarter than pricey processed ham/sausages!)."
  },
  {
    id: 218,
    stage: 5,
    lessonKey: "pe_nutrition",
    lesson: "💀 Nightmare Fine Print • Water Organ % Trap",
    type: "mcq",
    prompt: "<strong>NUMBERS TRAP:</strong> According to the nutrition module, which exact pair of organs is <strong>79% water</strong> vs. <strong>73% water</strong>?",
    options: [
      "Muscles & Kidneys = 79% water | Brain & Heart = 73% water (while Lungs = 83%, Skin = 64%, Bones = almost 1/3).",
      "Brain & Heart = 79% water | Muscles & Kidneys = 73% water.",
      "Skin & Bones = 79% water | Lungs & Heart = 73% water.",
      "Lungs & Brain = 79% water | Kidneys & Skin = 73% water."
    ],
    answer: 0,
    hint: "Lungs highest (83%), then Muscles & Kidneys (79%), then Brain & Heart (73%), then Skin (64%), then Bones (~1/3)!",
    explanation: "Super sneaky swap trap! <strong>Lungs = 83%</strong>, <strong>Muscles & Kidneys = 79%</strong>, <strong>Brain & Heart = 73%</strong>, <strong>Skin = 64%</strong>, and <strong>Bones = almost 1/3</strong> (overall body ≈ 60%)."
  },
  {
    id: 219,
    stage: 5,
    lessonKey: "pe_fit_tests",
    lesson: "💀 Nightmare Fine Print • Push-Up Cap & Cadence",
    type: "tf",
    prompt: "<strong>TRUE or FALSE:</strong> In the official PE 1 Push-Up Test protocol, the cadence is <strong>20 push-ups per minute (2 seconds down, 1 second up)</strong>, and the maximum test cap is <strong>50 repetitions for boys</strong> and <strong>25 repetitions for girls</strong>.",
    answer: true,
    hint: "2 seconds down + 1 second up = 3 seconds per push-up → 60 ÷ 3 = 20 push-ups/min! And check the boys/girls caps: 50 vs. 25!",
    explanation: "<strong>TRUE!</strong> Every single digit matches the PE 1 Health-Related Fitness Tests slide deck: <strong>20 push-ups/min (2 sec down, 1 sec up)</strong>, <strong>90° elbow angle</strong>, girls' knees in contact with the floor, and maximum caps of <strong>50 (boys) / 25 (girls)</strong>."
  },
  {
    id: 220,
    stage: 5,
    lessonKey: "pe_fit_tests",
    lesson: "💀 Nightmare Fine Print • Sit-and-Reach Setup",
    type: "mcq",
    prompt: "In the official PE 1 <strong>Sit-and-Reach</strong> procedure, how far apart are the feet placed, what do the thumbs do, and where does the partner place the <strong>0 point</strong> of the tape measure/meter stick?",
    options: [
      "Feet 12 inches apart; thumbs interlocked with fingertips on the floor without bending elbows; partner places the 0 point at the TOP OF THE MIDDLE FINGERS.",
      "Feet 6 inches apart; hands side-by-side without touching; partner places the 0 point at the ankles.",
      "Feet touching together; palms flat on knees; partner places the 0 point at the wall behind the back.",
      "Feet 24 inches apart; fingers interlocked behind the head; partner places the 0 point at the toes."
    ],
    answer: 0,
    hint: "12 inches apart, interlock thumbs, straight elbows & knees, 0 point right at the top of the middle fingers!",
    explanation: "Exact Sit-and-Reach checklist: sit with back, head, and shoulders flat on wall; <strong>feet 12 inches apart</strong>; <strong>interlock thumbs</strong> and place fingertips on floor without bending elbows; partner aligns the <strong>0 point at the top of the middle fingers</strong>; slide slowly forward without bending knees (<strong>no bouncing or jerking</strong>)!"
  },
  {
    id: 221,
    stage: 5,
    lessonKey: "pe_exercise",
    lesson: "💀 Nightmare Fine Print • Static Stretch Hold Time",
    type: "mcq",
    prompt: "During the <strong>Cool-Down</strong> phase in the PEH 1 Session 3 handout, how long should each <strong>Static Stretch</strong> (hamstring, quadriceps, shoulder, calf) be slowly held?",
    options: [
      "Approximately 10 seconds or longer (to relax/realign muscle fibers and restore ROM).",
      "Exactly 2 to 3 seconds with rapid bouncing.",
      "At least 5 full minutes per single muscle.",
      "Zero seconds — static stretching is only allowed before a warm-up."
    ],
    answer: 0,
    hint: "Short, memorable threshold from the Cool-Down section: ~__ seconds or longer!",
    explanation: "The PEH 1 Session 3 handout specifies holding each <strong>Static Stretch ~10 seconds or longer</strong> during Cool-Down to relax and realign muscle fibers and restore range of motion."
  },
  {
    id: 222,
    stage: 5,
    lessonKey: "pe_swim_hist",
    lesson: "💀 Nightmare Fine Print • Stone Age Cave Art Citation",
    type: "mcq",
    prompt: "According to <strong>Bíró, Révész, &amp; Hidvégi (2015)</strong> cited in the PE &amp; Health 4 swimming history section, what early buoyancy aids did Stone Age humans cling to in prehistoric depictions, and how old are the earliest swimming wall carvings?",
    options: [
      "Clinging to LOGS and ANIMAL BLADDERS; earliest wall carvings date back to 9000 BC.",
      "Inflatable rubber rings and wooden surfboards; earliest wall carvings date back to 500 AD.",
      "Bamboo rafts and metal fins; earliest wall carvings date back to 1828.",
      "Cork vests and reeds; earliest wall carvings date back to 1290 BC."
    ],
    answer: 0,
    hint: "Prehistoric humans stayed afloat using natural floating objects (logs & animal bladders), and the earliest wall carvings are 9000 BC!",
    explanation: "Incredible fine-print catch: earliest swimming wall carvings date to <strong>9000 BC</strong>, and <strong>Bíró, Révész, & Hidvégi (2015)</strong> note Stone Age humans clinging to <strong>logs and animal bladders</strong> (plus humans imitated animals with the <strong>dog paddle</strong>)!"
  },
  {
    id: 223,
    stage: 5,
    lessonKey: "pe_swim_strokes",
    lesson: "💀 Nightmare Fine Print • 1940s Breaststroke Rule",
    type: "tf",
    prompt: "<strong>TRUE or FALSE:</strong> In the <strong>1940s</strong>, over-head double-arm recovery was <strong>forbidden in Breaststroke</strong>, paving the way for Butterfly to become its own Olympic event in <strong>1956 (Melbourne)</strong>.",
    answer: true,
    hint: "That exact 1940s rule split Breaststroke and Butterfly into two separate strokes!",
    explanation: "<strong>TRUE!</strong> Swimmers had begun bringing both arms forward above water during breaststroke to go faster; forbidding <strong>over-head double-arm recovery in breaststroke in the 1940s</strong> separated the two strokes and led to <strong>Butterfly's Olympic debut at Melbourne 1956</strong>!"
  },
  {
    id: 224,
    stage: 5,
    lessonKey: "pe_nutrition",
    lesson: "💀 Nightmare Fine Print • Alkaline Water Evidence",
    type: "tf",
    prompt: "<strong>TRUE or FALSE:</strong> According to the nutrition module (citing <em>Monge-Rojas et al., 2020</em>), <strong>Alkaline Water (pH &gt; 7)</strong> has been scientifically proven to be significantly healthier than ordinary safe drinking water.",
    answer: false,
    hint: "Check the exact wording of the scientific disclaimer on Alkaline water!",
    explanation: "<strong>FALSE!</strong> The nutrition module explicitly cautions (citing <em>Monge-Rojas et al., 2020</em>) that although <strong>Alkaline water</strong> has a <strong>pH &gt; 7</strong> (less acidic), <strong>scientific evidence does NOT show it is significantly healthier</strong> than normal safe water!"
  },
  {
    id: 225,
    stage: 5,
    lessonKey: "pe_outdoor",
    lesson: "💀 Nightmare Fine Print • Trekking Pre-Departure & Evaluation",
    type: "mcq",
    prompt: "Which combination of two crucial fine-print rules from the <strong>Trekking Safety</strong> and <strong>Organizing Recreational Activities</strong> handouts is 100% accurate?",
    options: [
      "Before Trekking, always INFORM RESPONSIBLE PERSONS OF YOUR TRAVEL PLANS; and Step 6 (Evaluating the Activities) CONTINUES EVEN AFTER THE CLOSING CEREMONY for continuous improvement.",
      "Before Trekking, keep travel plans secret to avoid crowds; and Step 6 ends 10 minutes before the event starts.",
      "During Trekking, ignore trail markers to explore faster; and Evaluation only applies if someone gets injured.",
      "After Trekking, skip cool-down and equipment checks; and Step 5 (Execution) requires rigid refusal to adapt when weather changes."
    ],
    answer: 0,
    hint: "Tell responsible people your route BEFORE trekking! And Evaluation doesn't stop when the closing ceremony ends (while Execution demands flexibility)!",
    explanation: "Two high-yield closing rules: in <strong>Trekking</strong>, always <strong>inform responsible persons of travel plans</strong> before departing (plus manageable pace, trail markers, staying with the group during; equipment check & cool-down after). In <strong>Organizing</strong>, Step 5 requires <strong>flexibility</strong> during execution, and Step 6 (<strong>Evaluating Activities</strong>) <strong>continues AFTER the closing ceremony</strong> to drive continuous improvement!"
  }
];

/* ==========================================================================
   COMPLETE SEARCHABLE STUDY GUIDE (10 CARDS: Master Cheat Sheet + 9 Units)
   ========================================================================== */
window.STUDY_NOTES = [
  {
    key: "exam_matrix",
    title: "🎯 Master PE 1 & 4 Formulas, Cutoffs & Quick-Cram Cheat Sheet",
    badge: "MUST-KNOW TABLES",
    color: "linear-gradient(135deg, #0284c7, #7c3aed)",
    bullets: [
      "<strong>BMI Formula & WHO Cutoffs:</strong> <code>BMI = Weight (kg) / Height (m²)</code> • Slide Example: 50 kg / (1.20)² = <strong>34.72 (Obese Class I)</strong> • Underweight <strong>&lt;18.5</strong> | Normal <strong>18.5–24.9</strong> | Overweight <strong>25.0–29.9</strong> | Obese <strong>≥30</strong> (Class I: 30.0–34.9 | Class II: 35.0–39.9 | Class III: ≥40).",
      "<strong>Heart Rate Formulas:</strong> <code>MHR = 220 − AGE</code> • <strong>Recovery HR (Slide 9):</strong> <code>Training HR − HR 1 min after workout</code> • <strong>Karvonen THR (Slide 12):</strong> <code>THR = ((MHR − RHR) × %Intensity) + RHR</code> (where <code>HRR = MHR − RHR</code>; Age 33, RHR 60, 50–60% ➜ <strong>124–136 bpm</strong>).",
      "<strong>5 THR Effort Zones:</strong> Very Light (50–60%: health & recovery) | Light (60–70%: basic endurance & fat burning) | Moderate (70–80%: aerobic fitness) | Hard (80–90%: max performance capacity) | Maximum (90–100%: max performance & speed).",
      "<strong>Fitness Score Cutoffs:</strong> Strengths = <strong>Excellent to Average</strong> | Improvement = <strong>Below Average to Poor</strong> | Reflection = <strong>2–3 sentences</strong>.<br/>• <em>Push-Up:</em> Exc 33+ | VG 25–32 | Good 17–24 | Fair 9–16 | NI 1–8 | Poor Cannot execute (20/min = 2s down/1s up; Max cap: 50 boys / 25 girls).<br/>• <em>Basic Plank:</em> Exc 51s+ | VG 46–50s | Good 31–45s | Fair 16–30s | NI 1–15s.<br/>• <em>Sit-and-Reach (in):</em> Exc 24.01+ | VG 18.11–23.62 | Good 12.20–18.07 | Fair 6.29–12.16 | NI 0–6.25 (feet 12 in apart; 0 at middle fingers).<br/>• <em>Beep Test (16–17):</em> Exc M&gt;13.7/F&gt;11.10 | VG M 11.4–13.7/F 9.8–11.10 | Good M 9.10–11.3/F 8.5–9.7 | Avg M 8.3–9.9/F 7.2–8.4 | Fair M 6.9–8.2/F 5.7–7.1 | Poor M 5.1–6.8/F 4.2–5.6 | VP M&lt;5.1/F&lt;4.2.<br/>• <em>Beep Test (18–25):</em> Exc M&gt;13.10/F&gt;12.7 | VG M 11.6–13.10/F 10.2–12.7 | Good M 10.2–11.5/F 8.7–10.1 | Avg M 8.6–10.1/F 7.3–8.6 | Fair M 7.2–8.5/F 5.8–7.2 | Poor M 5.2–7.1/F 4.5–5.7 | VP M&lt;5.2/F&lt;4.5.",
      "<strong>Nutrition Quick Numbers:</strong> <strong>20% exercise, 80% nutrition</strong> • Pinggang Pinoy = <strong>1/2 GLOW, 1/4 GO, 1/4 GROW + 8 glasses water</strong> (complements, does NOT replace Pyramid) • 2013 8th NNS: <strong>1 in 10 CED, 3 in 10 obese</strong> • Organ Water %: <strong>Lungs 83%, Muscles/Kidneys 79%, Brain/Heart 73%, Skin 64%, Bones ~1/3</strong> • Minimums: Women 8 glasses, Men 10, Pregnant 2.5L, Breastfeeding 3L.",
      "<strong>Swimming Quick Numbers:</strong> 9000 BC carvings | 1828 St. George's Baths | 1837 Nat'l Swimming Society | 1862 London | 1880 Trudgen | 1896 Athens (Free/Breast) | 1904 Back | 1906 Daniels | 1908 FINA | 1912 Stockholm (Women) | 1940s Breaststroke rule | 1956 Melbourne (Fly) | Late 1980s Berkoff • <strong>1-Hr Calories:</strong> Butterfly <strong>800</strong>, Freestyle/Fast <strong>550</strong>, Backstroke/Slow <strong>450</strong>, Breaststroke <strong>360</strong> • 50m pool, <strong>17 events</strong> each (1500m Men / 800m Women).",
      "<strong>Outdoor Rec Quick Spine:</strong> 6 Organizing Steps (Goals/Objectives ➜ Resources ➜ Committees ➜ Date &amp; Venue ➜ Execute ➜ Evaluate) • Ignatian Value = <strong>Cura Personalis</strong> • Hierarchy of Control = <strong>1st ELIMINATE ➜ MINIMIZE</strong> • 5 LNT Principles • 8 Mountaineering Essentials."
    ]
  },
  {
    key: "pe_intro_fit",
    title: "💪 Unit 1 — Intro to Fitness & 5 HRF Components",
    badge: "18 SLIDES",
    color: "#0284c7",
    bullets: [
      "<strong>Fitness Definition (Human Kinetics, n.d.):</strong> \"The ability of your body systems to work together efficiently, enabling you to be healthy and perform activities of daily living.\"",
      "<strong>Health-Related Fitness (HRF) vs. Skill-Related Fitness (SRF):</strong> <strong>HRF</strong> (1) helps you function effectively in daily activities and (2) reduces the risk of chronic disease &amp; promotes good health/wellness. <strong>SRF</strong> helps you perform well in sports and activities requiring motor skills.",
      "<strong>1. Cardiorespiratory Endurance:</strong> Ability to exercise your <em>entire body</em> for a long time without stopping (<em>Fitness Detective:</em> jogging outdoors).",
      "<strong>2. Muscular Strength:</strong> Amount of <em>force</em> your muscles can produce; often measured by how much weight you can lift or resistance you can overcome (<em>Fitness Detective:</em> carrying heavy moving boxes).",
      "<strong>3. Muscular Endurance:</strong> Ability to use your muscles <em>many times</em> (or sustain contraction) without tiring (<em>Fitness Detective:</em> holding forearm planks).",
      "<strong>4. Flexibility:</strong> Ability to use your joints fully through a wide range of motion without injury (<em>Fitness Detective:</em> stretching arms overhead at an office desk).",
      "<strong>5. Body Composition:</strong> The different types of tissues that make up your body — specifically <strong>fat, muscle, bone, and organs</strong>."
    ]
  },
  {
    key: "pe_fit_tests",
    title: "📏 Unit 2 — Fitness Tests, Heart Rate, Karvonen & Score Interpretation",
    badge: "36 SLIDES",
    color: "#e11d48",
    bullets: [
      "<strong>Physical Fitness Test:</strong> A set of standardized activities used to evaluate different components of a person's physical fitness level.",
      "<strong>Body Composition (BMI):</strong> Relative percentage of body tissues (muscle, fat, bone, etc.). Formula: <code>BMI = Weight (kg) / Height (m²)</code>. Slide worked example: 50 kg / (1.20)² = 50 / 1.44 = <strong>34.72 (Obese Class I)</strong>.",
      "<strong>4 Heart Rate Types:</strong> (1) <strong>Maximum HR (MHR)</strong> = <code>220 − AGE</code>; (2) <strong>Resting HR (RHR)</strong> = complete rest (better conditioned = fewer bpm); (3) <strong>Average HR</strong> = average during exercise (slide notes peak HR usually at end); (4) <strong>Recovery HR (HRR, Slide 9)</strong> = <code>Training HR − HR 1 min after workout</code>.",
      "<strong>Target Heart Rate (THR) & Karvonen (Slide 12):</strong> <code>THR = ((MHR − RHR) × %Intensity) + RHR</code> (here <code>HRR = MHR − RHR</code> = Heart Rate Reserve). Worked example: Age 33, RHR 60, 50–60% ➜ MHR 187, HRR 127 ➜ <strong>124–136 bpm</strong>.",
      "<strong>Beep Test (VO2 max):</strong> Aliases = multi-stage fitness test, bleep test, pacer test, <strong>20-meter shuttle run</strong>. <strong>21 levels</strong>, <strong>20m apart</strong>, <strong>3 quick successive beeps</strong> start test &amp; each level. Must NOT start before the beep. 1 missed shuttle allowed if caught up; <strong>2 consecutive misses</strong> end test; official score = <strong>LAST successfully completed end</strong>.",
      "<strong>Push-Up (Upper Extremity Strength):</strong> Mat; palms shoulder-width, fingers forward, <strong>90° elbow angle</strong> (upper arms parallel to floor). Boys: straight back &amp; knees, toes support (max <strong>50</strong>). Girls: <strong>knees on floor</strong>, straight back (max <strong>25</strong>). Cadence: <strong>20/min (2s down, 1s up)</strong>.",
      "<strong>Basic Plank (Core Muscular Endurance):</strong> Mat + stopwatch. Forearms flat, elbows aligned with shoulders, <strong>ankles/knees/thighs touching</strong>, weight on forearms &amp; toes, head-neck-spine straight, abs contracted (no stomach drop or hip rise).",
      "<strong>Sit-and-Reach (Lower Extremities / Trunk Flexibility):</strong> Tape measure/meter stick. Back/head/shoulders flat on wall, <strong>feet 12 inches apart</strong>, interlock thumbs, straight elbows, partner sets <strong>0 point at top of middle fingers</strong>, slide forward with straight knees — <strong>no bouncing or jerking</strong>.",
      "<strong>Interpretation of Scores:</strong> <strong>Excellent to Average</strong> = Strengths; <strong>Below Average to Poor</strong> = Areas for Improvement; reflection = <strong>2–3 sentences</strong> per question."
    ]
  },
  {
    key: "pe_training",
    title: "🏋️ Unit 3 — 10 Training Principles, FITT & Circuit Training",
    badge: "3 PAGES",
    color: "#7c3aed",
    bullets: [
      "<strong>Why Principles Matter:</strong> Make exercise programs <strong>Safe, Effective, and Goal-oriented</strong> (improving fitness while reducing injury risk).",
      "<strong>All 10 Training Principles:</strong> (1) <strong>Individuality</strong> (age, fitness, health, genetics, goals), (2) <strong>Specificity</strong> (body adapts specifically to training done), (3) <strong>Overload</strong> (challenged beyond normal via weight, reps, intensity, duration, frequency), (4) <strong>Progression</strong> (gradual workload increase as body adapts), (5) <strong>Variety</strong> (prevents boredom, plateaus, overuse injuries), (6) <strong>Rest &amp; Recovery</strong> (repair &amp; grow stronger; sleep &amp; rest days essential), (7) <strong>Reversibility / Reversability</strong> (gains lost when training stops/drops), (8) <strong>Maintenance</strong> (regular ongoing training needed; occasional workouts won't last), (9) <strong>Ceiling</strong> (limit to improvement; smaller gains near peak despite more effort), (10) <strong>Interference</strong> (training one component reduces gains in another simultaneously — <strong>especially endurance &amp; strength</strong>).",
      "<strong>FITT Principle:</strong> <strong>F</strong>requency (how often/week cardio &amp; strength) • <strong>I</strong>ntensity (how hard — <strong>ONE OF THE MOST IMPORTANT components</strong>) • <strong>T</strong>ime (how long — varies by HRF target) • <strong>T</strong>ype (specific exercise — linked directly to <strong>Specificity</strong>).",
      "<strong>5 Benefits of Exercise:</strong> (1) Reduce heart disease risk, (2) Manage blood sugar &amp; insulin, (3) Keep thinking, learning &amp; judgment sharp, (4) Improve sleep, (5) Longer life.",
      "<strong>Circuit Training:</strong> Perform exercises back-to-back with little/no rest between stations; after finishing all exercises, rest <strong>1–3 minutes</strong> and repeat the circuit <strong>1–3 times</strong>."
    ]
  },
  {
    key: "pe_exercise",
    title: "⚡ Unit 4 — Types of Exercise & 3-Phase Workout Structure",
    badge: "8 PAGES",
    color: "#ea580c",
    bullets: [
      "<strong>Exercise vs. Physical Activity:</strong> <strong>Exercise</strong> = <em>planned, structured, repetitive</em> movement with a specific fitness goal. <strong>Physical Activity</strong> = any movement requiring energy in daily life without a fitness goal (walking to school, stairs, sweeping, groceries, gardening). <strong>Golden Rule:</strong> \"All exercise is physical activity, but not all physical activity is exercise.\"",
      "<strong>Phase I — Warm-Up:</strong> Low-intensity rhythmic aerobic (major muscles, esp. legs) raises HR, circulation, body temp &amp; flexibility. Uses <strong>Dynamic Stretching</strong> (arm circles, leg swings, high knees, walking lunges, hip rotations).",
      "<strong>Phase II — Exercise Proper (Conditioning):</strong> (A) <strong>Cardiovascular Training</strong> (heart/lungs/vessels; often guided by MHR) + (B) <strong>Muscular Training</strong> (anaerobic exercises for strength, endurance &amp; power).",
      "<strong>Phase III — Cool-Down:</strong> Gradual return to rest lowers HR, <strong>prevents dizziness</strong>, reduces soreness &amp; aids recovery. Uses <strong>Static Stretching held ~10 seconds or longer</strong> (hamstring, quad, shoulder, calf) to relax/realign fibers &amp; restore ROM.",
      "<strong>7 Types of Exercise:</strong> (1) <strong>Aerobic</strong> (<em>aero</em>=oxygen + <em>bios</em>=life; sustained rhythmic); (2) <strong>Anaerobic</strong> (short, intense, without relying primarily on oxygen; builds <strong>explosive power</strong> &amp; <strong>bone density</strong>); (3) <strong>Flexibility</strong> (joint ROM; <strong>6 factors:</strong> Age, Genetics, Muscle elasticity, Joint structure, Activity level, Previous injuries); (4) <strong>Calisthenics</strong> (bodyweight + <strong>gravity</strong>); (5) <strong>HIIT</strong> (vigorous bursts + brief recovery; <strong>10–30 min</strong>; boosts post-exercise metabolism); (6) <strong>Boot Camp</strong> (military-originated high-energy circuit: aerobic + resistance + functional); (7) <strong>Balance &amp; Stability</strong> (Balance = center of gravity over base of support; Stability = controlling movement; Tree Pose, Tai Chi, one-leg stand, balance board)."
    ]
  },
  {
    key: "pe_nutrition",
    title: "🥗 Unit 5 — Eating Habits, Pinggang Pinoy, 6 Nutrients & Water",
    badge: "11 PAGES",
    color: "#16a34a",
    bullets: [
      "<strong>Eating Habits &amp; 6 Factors (Herbert L. Meiselman &amp; Richard Bell, 2003):</strong> Regular patterns (what, how much, when, how often). 6 Factors: (1) Personal Taste, (2) Family/Religious Traditions, (3) Convenience, (4) Cost (summer: <strong>mangoes/cantaloupes/watermelon</strong>; Sept–Oct: <strong>lanzones</strong>; fish/veggies vs. ham/sausages), (5) Friends/Peers, (6) Local Availability.",
      "<strong>Core Rules:</strong> <strong>20% exercise, 80% proper nutrition</strong> • Improper lifestyle ➜ <strong>constipation (\"mother of all diseases\")</strong>.",
      "<strong>Pinggang Pinoy:</strong> Created by <strong>DOST-FNRI</strong> with <strong>DOH</strong> &amp; <strong>WHO</strong>. <strong>2013 8th NNS:</strong> <strong>1 in 10</strong> Filipino adults = Chronic Energy Deficiency (CED); <strong>3 in 10</strong> = obese. <strong>Complements/supplements</strong> (does NOT replace) Food Guide Pyramid. Proportions: <strong>1/2 GLOW</strong> (fruits/veggies), <strong>1/4 GO</strong> (rice/grains), <strong>1/4 GROW</strong> (protein), + <strong>8 glasses water/day</strong>.",
      "<strong>Macros:</strong> <strong>Proteins</strong> (tissue/muscle/organ/cell growth &amp; repair); <strong>Carbohydrates</strong> (main heat/energy + <strong>roughage</strong>; starches &amp; sugars); <strong>Fats</strong> (heat/energy + <strong>helps store vitamins</strong>).",
      "<strong>Vitamins (3–5 servings/day):</strong> <strong>A (beta carotene)</strong> eyesight/skin | <strong>D ('sunshine')</strong> teeth/bones | <strong>E (tocopherol)</strong> nerves/muscles | <strong>K</strong> clotting via <strong>prothrombin</strong> | <strong>B Complex (B1,2,3,5,6,9,12)</strong> healthy nerves | <strong>C (ascorbic acid)</strong> immunity.",
      "<strong>Minerals (3–5 servings/day):</strong> <strong>Calcium</strong> bones/nails/teeth | <strong>Iron</strong> RBC corpuscles oxygen, <strong>prevents anemia</strong> | <strong>Zinc</strong> maintains Vit E, aids Vit A absorption, immunity, <strong>heals wounds</strong> | <strong>Potassium</strong> blood pressure regulation &amp; nerves.",
      "<strong>Water Science (~60% body):</strong> Lungs <strong>83%</strong> | Muscles &amp; kidneys <strong>79%</strong> | Brain &amp; heart <strong>73%</strong> | Skin <strong>64%</strong> | Bones <strong>~1/3</strong>. Minimums: Women <strong>8 glasses</strong>, Men <strong>10 glasses</strong>, Pregnant <strong>2.5 L/day</strong>, Breastfeeding <strong>3 L/day</strong>. <strong>5 Water Types:</strong> Mineral (springs: Ca/Mg/K), Distilled (boiled➜steam➜condensed; little/no minerals), Purified (filtration, reverse osmosis, deionization), Tap (public, affordable), Alkaline (<strong>pH &gt; 7</strong>; evidence does NOT prove significantly healthier — <em>Monge-Rojas et al., 2020</em>)."
    ]
  },
  {
    key: "pe_eating_dis",
    title: "🧠 Unit 6 — 4 Types of Eating & 6 Eating Disorders",
    badge: "14 SLIDES",
    color: "#db2777",
    bullets: [
      "<strong>4 Types of Eating:</strong> (1) <strong>Emotional Eating</strong> (comfort foods for feelings, not hunger ➜ guilt); (2) <strong>Social Eating</strong> (fiestas/family; bonding vs. peer pressure/overeating); (3) <strong>Distracted Eating</strong> (TV/screens blunt hunger &amp; fullness cues); (4) <strong>Fueling Performance</strong> (timed nutrition: banana + whole-grain toast pre-PE; grilled chicken/rice/veggies or yogurt/fruit post).",
      "<strong>3 Workout Performance Tips:</strong> (1) Fuel before &amp; after vigorous workouts <strong>&gt;1 hour</strong>; (2) Water supports strength, speed, stamina, recovery, injury prevention &amp; <strong>cognition</strong>; (3) Sleep <strong>≥8 hours</strong> nightly.",
      "<strong>Eating Disorders Overview (NIMH / Mayo Clinic 2024):</strong> Serious <strong>medical conditions — NOT lifestyle choices</strong>; many suffer in silence due to stigma &amp; misunderstanding.",
      "<strong>1. Bulimia Nervosa (\"The Binge–Purge Cycle\"):</strong> Binge + compensatory behaviors (vomiting, laxatives/diuretics/diet pills, fasting, excessive exercise) ➜ <strong>swollen cheeks/jaw (enlarged salivary glands)</strong>, sore throat/acid reflux, <strong>worn tooth enamel</strong>.",
      "<strong>2. Binge Eating Disorder / BED (\"Loss of Control Around Food\"):</strong> Recurrent rapid/uncontrolled secret binges until uncomfortably full — <strong>NO regular compensatory behaviors</strong>.",
      "<strong>3. Anorexia Nervosa:</strong> Severe restriction from <strong>intense fear of gaining weight</strong> &amp; <strong>distorted body image</strong>; extreme weight loss, feeling cold, dry skin/brittle hair &amp; nails, <strong>missed/irregular menstrual periods</strong>.",
      "<strong>4. Muscle Dysmorphia (\"A Global Health Concern\"):</strong> Subtype of <strong>Body Dysmorphic Disorder</strong>; believes body is \"too small\" / not lean or muscular enough; excessive lifting, mirror checking/avoidance, unsafe supplements.",
      "<strong>5. Selective Eating / ARFID (Avoidant/Restrictive Food Intake Disorder):</strong> Extreme sensitivity to <strong>texture, smell, color, or taste</strong> — <strong>NO fear of weight gain or body-shape concerns</strong>.",
      "<strong>6. Pica Eating Disorder:</strong> Repeatedly eating non-food, non-nutritive items for <strong>≥1 month</strong> (dirt, clay, chalk, paper, soap, hair, paint chips, <strong>compulsive ice chewing linked to iron deficiency</strong>) ➜ constipation, dental damage, intestinal blockage, poisoning/infections."
    ]
  },
  {
    key: "pe_swim_hist",
    title: "🏊 Unit 7 — Swimming History, Olympics, Calories & Fundamentals",
    badge: "PE 4 • PT 1",
    color: "#0891b2",
    bullets: [
      "<strong>Ancient &amp; Early History:</strong> Imitated animals (<strong>dog paddle</strong>); <strong>9000 BC</strong> earliest wall carvings; Stone Age cave art (<em>Bíró, Révész, &amp; Hidvégi, 2015</em>: clinging to <strong>logs &amp; animal bladders</strong>); <strong>Pharaoh Rameses II (1290–1224 BC)</strong> soldiers crossing <strong>Orontes River</strong>; Greek/Roman warriors &amp; Anglo-Saxon/Scandinavian heroes; independent crawl strokes in South Pacific &amp; Native Americans.",
      "<strong>Modern &amp; Olympic Timeline:</strong> <strong>1828 St. George's Baths</strong> (1st public pool, England) ➜ <strong>1837 National Swimming Society</strong> ➜ <strong>1862 London</strong> (1st meet) ➜ <strong>1880 J. Arthur Trudgen</strong> (refined crawl) ➜ <strong>1896 Athens</strong> (men's Free &amp; Breast) ➜ <strong>1904</strong> (Backstroke) ➜ <strong>1906 Charles Daniels</strong> (American crawl from Australian crawl) ➜ <strong>1908 FINA</strong> ➜ <strong>1912 Stockholm</strong> (Women) ➜ <strong>1940s</strong> (over-head double-arm recovery forbidden in breaststroke) ➜ <strong>1956 Melbourne</strong> (Butterfly) ➜ <strong>Late 1980s David Berkoff</strong> (underwater dolphin kick).",
      "<strong>Present Olympics &amp; 1-Hr Calories:</strong> <strong>50m pool</strong>, <strong>17 events</strong> each (Men: <strong>1500m free</strong>; Women: <strong>800m free</strong>; + 10km marathon). Calories/hr: <strong>Butterfly 800</strong> | Freestyle/Fast <strong>550</strong> | Backstroke/Slow <strong>450</strong> | <strong>Breaststroke 360</strong>.",
      "<strong>12 Pre-Swim Warm-Up Stretches (Order):</strong> 1 Neck/Head, 2 Arm/Shoulders, 3 Chest, 4 Biceps, 5 Triceps, 6 Glutes, 7 Outer thigh, 8 Hamstring, 9 Quadriceps, 10 Calf, 11 Upper back, 12 Lower back.",
      "<strong>7 Fundamentals:</strong> Instinct fades within a few months after birth. (1) <strong>Bubbles/Bobbing</strong> = rhythmic breathing (most athletes use <strong>NOSE bubbles</strong> because mouth inhalation gives a larger windpipe); (2) <strong>Gliding</strong>; (3) <strong>Floating</strong> (first step in freestyle; muscle denser &amp; less buoyant than fat; <strong>5 Floats:</strong> Back/Horizontal survival, Deadman's/Prone, <strong>Starfish</strong> = most relaxing/doze off, <strong>Jellyfish</strong> = hold ankles ≥10s, Turtle/Tuck/Egg); (4) <strong>Treading</strong> (<strong>Eggbeater kick + Sculling stroke</strong>); (5) <strong>Doggy paddle</strong>; (6) <strong>Flutter kick</strong> (primary purpose = NOT propulsion, but keeping legs in upper-body shadow &amp; assisting rotation); (7) <strong>Coordination</strong>."
    ]
  },
  {
    key: "pe_swim_strokes",
    title: "🌊 Unit 8 — Competitive & Rescue Swimming Strokes",
    badge: "PE 4 • PT 2",
    color: "#2563eb",
    bullets: [
      "<strong>1. Freestyle:</strong> Easiest for beginners; hardest part = <strong>breathing</strong>; propulsion from <strong>down-kick</strong>; underwater <strong>'S' pull pattern</strong>; turn head only enough to breathe — <strong>do NOT lift head</strong> (slows you down).",
      "<strong>2. Backstroke:</strong> 2 keys = <strong>equal arm strength</strong> &amp; <strong>side-to-side body roll</strong>; propulsion from <strong>up-kick</strong>; <strong>thumb leaves water first</strong>; uses underwater <strong>'S' pattern</strong>.",
      "<strong>3. Breaststroke:</strong> NOT for beginners; requires exquisite timing (<strong>disqualified if you miss 1 stroke</strong>); exact sequence: <strong>Arms pull ➜ Breathe ➜ Frog kick ➜ Glide</strong>; breathe every arm stroke (inhale mouth, exhale nose/mouth).",
      "<strong>4. Butterfly:</strong> NOT for beginners; <strong>dolphin kick</strong> (mermaid), <strong>earthworm torso undulation</strong>, <strong>TWO kicks per arm stroke</strong>, palms face outward, arms recover <strong>above water</strong>, breathe at end of arm stroke &amp; <strong>head lays down BEFORE arm recovery reaches a 'T'</strong>.",
      "<strong>5. Elementary Backstroke:</strong> Builds beginner confidence; hands slide up sides to <strong>armpit height</strong>, push down + <strong>breaststroke kick</strong>.",
      "<strong>6. Sidestroke:</strong> Asymmetric stroke for <strong>lifesaving &amp; long-distance</strong>; uses <strong>scissors kick</strong>; <strong>real power comes from the LEGS</strong>."
    ]
  },
  {
    key: "pe_outdoor",
    title: "🏕️ Unit 9 — Outdoor Recreation: Organizing & Safety",
    badge: "18 PAGES",
    color: "#059669",
    bullets: [
      "<strong>6 Essential Organizing Steps (Exact Order):</strong> (1) <strong>Setting Goals &amp; Objectives</strong> (first &amp; most important; Goal = broad 'destination', Objectives = SMART checkpoints); (2) <strong>Finding Resources</strong> (4 types: Human, Financial incl. <strong>contingency funds</strong>, Material, Information); (3) <strong>Creating Committees</strong> (6: Program, Finance, Logistics, Registration, Safety &amp; Medical, Documentation); (4) <strong>Selecting Date &amp; Venue</strong> (<strong>Safety = HIGHEST priority</strong>, Accessibility incl. emergency vehicles, Facilities, Sustainability); (5) <strong>Executing Event</strong> (Before/During with <strong>flexibility</strong>/After clean-up); (6) <strong>Evaluating Activities</strong> (continues <strong>AFTER closing ceremony</strong>).",
      "<strong>Ignatian Value &amp; Risk Management:</strong> Anchored in <strong>Cura Personalis</strong> (care for the whole person). <strong>Risk</strong> = potential loss of value / intentional interaction with uncertainty; <strong>Uncertainty</strong> = unpredictable, unmeasurable, uncontrollable. <strong>4 Risk Steps:</strong> (1) Identification ➜ (2) Assessment (degree + probability) ➜ (3) Managing via <strong>Hierarchy of Control: 1st ELIMINATE, then MINIMIZE</strong> ➜ (4) Reduction.",
      "<strong>4 Common Outdoor Injuries:</strong> <strong>Falls/Trips/Slips</strong> (<strong>assess BEFORE moving victim</strong>, cold compress); <strong>Cuts/Wounds/Bruises</strong> (clean water, antiseptic, sterile dressing, monitor infection); <strong>Fractures</strong> (<strong>immobilize</strong>, avoid unnecessary movement, immediate medical help); <strong>Insect/Animal Bites</strong> (clean immediately, cold compress, medical help for severe allergic reactions/infections).",
      "<strong>Before / During / After Safety &amp; Hydration:</strong> Before (venue, weather, gear; avoid excess <strong>caffeine &amp; sugary drinks</strong>); During (<strong>buddy system</strong>, pacing, drink <strong>before feeling thirsty</strong>); After (<strong>head count</strong>, injury check, cool-down, evaluate).",
      "<strong>3 Thermal Conditions:</strong> <strong>Dehydration</strong> (dark urine, dizziness, dry mouth); <strong>Hyperthermia</strong> (elevated temp, muscle cramps, heat exhaustion/stroke ➜ avoid peak heat, cool compresses); <strong>Hypothermia</strong> (below-normal temp, <strong>shivering, slurred speech, loss of coordination</strong> ➜ remove wet clothing, layered dry clothing, warm beverages).",
      "<strong>Mountaineering (8 Essentials) &amp; Trekking:</strong> (1) Backpack, (2) Water/hydration packs, (3) First aid kit, (4) Headlamp/flashlight, (5) Appropriate clothing &amp; rain protection, (6) Trekking poles, (7) Emergency whistle, (8) Navigation tools (maps/GPS). <em>Trekking:</em> Before = <strong>inform responsible persons of travel plans</strong>; During = manageable pace, trail markers, stay with group; After = gear check &amp; cool-down.",
      "<strong>5 Leave No Trace (LNT) Principles:</strong> (1) Plan ahead &amp; prepare, (2) Dispose of waste responsibly, (3) Respect wildlife &amp; natural habitats, (4) Leave natural objects undisturbed, (5) Minimize environmental impact."
    ]
  }
];
