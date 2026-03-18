// ============================================================
// IGCSE REVIEW SYSTEM - app.js
// ============================================================

const SUBJECTS = {
  math: {
    id: 'math', code: '0580', name: '数学', colorClass: 'subject-math',
    topics: {
      algebra: { name: 'Algebra', questions: [] },
      geometry: { name: 'Geometry', questions: [] },
      statistics: { name: 'Statistics & Probability', questions: [] },
      number: { name: 'Number & Calculation', questions: [] },
    }
  },
  addmath: {
    id: 'addmath', code: '0606', name: '附加数学', colorClass: 'subject-addmath',
    topics: {
      functions: { name: 'Functions', questions: [] },
      trigonometry: { name: 'Trigonometry', questions: [] },
      calculus: { name: 'Calculus', questions: [] },
      binomial: { name: 'Binomial Theorem', questions: [] },
    }
  },
  physics: {
    id: 'physics', code: '0625', name: '物理', colorClass: 'subject-physics',
    topics: {
      mechanics: { name: 'Mechanics', questions: [] },
      waves: { name: 'Waves', questions: [] },
      electricity: { name: 'Electricity', questions: [] },
      thermal: { name: 'Thermal Physics', questions: [] },
    }
  },
  chemistry: {
    id: 'chemistry', code: '0620', name: '化学', colorClass: 'subject-chemistry',
    topics: {
      atomic: { name: 'Atomic Structure & Periodic Table', questions: [] },
      bonding: { name: 'Chemical Bonding & Structure', questions: [] },
      reactions: { name: 'Chemical Reactions & Energetics', questions: [] },
      organic: { name: 'Organic Chemistry', questions: [] },
      stoichiometry: { name: 'Stoichiometry & Moles', questions: [] },
      electrochemistry: { name: 'Electrochemistry & Metals', questions: [] },
    }
  },
  english: {
    id: 'english', code: '0511', name: '英语', colorClass: 'subject-english',
    topics: {
      reading: { name: 'Reading Comprehension', questions: [] },
      vocabulary: { name: 'Vocabulary', questions: [] },
      grammar: { name: 'Grammar', questions: [] },
    }
  },
  economics: {
    id: 'economics', code: '0455', name: '经济', colorClass: 'subject-economics',
    topics: {
      microeconomics: { name: 'Microeconomics', questions: [] },
      macroeconomics: { name: 'Macroeconomics', questions: [] },
      international: { name: 'International Trade', questions: [] },
      development: { name: 'Development Economics', questions: [] },
    }
  },
};

// ============================================================
// QUESTION BANK - MATH 0580
// ============================================================
SUBJECTS.math.topics.algebra.questions = [
  { id:'m-alg-1', type:'mcq', difficulty:'Medium', marks:2,
    text:'Solve for x: 2x² - 5x - 3 = 0',
    options:['x = 3 or x = -½','x = -3 or x = ½','x = 3 or x = ½','x = -3 or x = -½'],
    answer:0, explanation:'Factor: (2x+1)(x-3)=0 → x=3 or x=-½' },
  { id:'m-alg-2', type:'mcq', difficulty:'Easy', marks:1,
    text:'Expand and simplify: (x + 3)(x - 5)',
    options:['x² - 2x - 15','x² + 2x - 15','x² - 2x + 15','x² - 8x - 15'],
    answer:0, explanation:'(x+3)(x-5) = x²-5x+3x-15 = x²-2x-15' },
  { id:'m-alg-3', type:'mcq', difficulty:'Hard', marks:3,
    text:'The nth term of a sequence is 3n² - 2n + 1. What is the 5th term?',
    options:['66','76','56','86'],
    answer:0, explanation:'3(25)-2(5)+1 = 75-10+1 = 66' },
  { id:'m-alg-4', type:'short', difficulty:'Medium', marks:3,
    text:'Solve the simultaneous equations:\n3x + 2y = 12\n5x - y = 7',
    answer:'From equation 2: y = 5x - 7\nSubstitute: 3x + 2(5x-7) = 12\n13x = 26 → x = 2, y = 3',
    explanation:'Elimination or substitution both work.' },
  { id:'m-alg-5', type:'mcq', difficulty:'Medium', marks:2,
    text:'Factorise completely: 6x² + 11x - 10',
    options:['(2x+5)(3x-2)','(2x-5)(3x+2)','(6x-5)(x+2)','(3x+5)(2x-2)'],
    answer:0, explanation:'(2x+5)(3x-2) = 6x²+11x-10 ✓' },
  { id:'m-alg-6', type:'mcq', difficulty:'Easy', marks:1,
    text:'What is the gradient of the line 4x - 2y = 8?',
    options:['2','4','-2','½'],
    answer:0, explanation:'Rearrange: y = 2x - 4, gradient = 2' },
];

SUBJECTS.math.topics.geometry.questions = [
  { id:'m-geo-1', type:'mcq', difficulty:'Medium', marks:2,
    text:'A circle has radius 7 cm. What is its area? (in terms of π)',
    options:['49π cm²','14π cm²','7π cm²','98π cm²'],
    answer:0, explanation:'Area = πr² = 49π cm²' },
  { id:'m-geo-2', type:'mcq', difficulty:'Easy', marks:1,
    text:'Two angles of a triangle are 65° and 48°. What is the third angle?',
    options:['67°','57°','77°','47°'],
    answer:0, explanation:'180° - 65° - 48° = 67°' },
  { id:'m-geo-3', type:'mcq', difficulty:'Hard', marks:3,
    text:'In triangle ABC, AB = 8 cm, BC = 6 cm, angle B = 90°. What is tan(A)?',
    options:['¾','4/3','½','⅔'],
    answer:0, explanation:'tan(A) = opposite/adjacent = BC/AB = 6/8 = ¾' },
  { id:'m-geo-4', type:'short', difficulty:'Medium', marks:4,
    text:'A sector has radius 10 cm and angle 72°. Calculate:\n(a) arc length\n(b) area of sector',
    answer:'(a) (72/360)×2π×10 = 4π ≈ 12.6 cm\n(b) (72/360)×π×100 = 20π ≈ 62.8 cm²',
    explanation:'Use fraction of full circle.' },
  { id:'m-geo-5', type:'mcq', difficulty:'Easy', marks:1,
    text:'What is the sum of interior angles of a hexagon?',
    options:['720°','540°','900°','360°'],
    answer:0, explanation:'(6-2)×180° = 720°' },
  { id:'m-geo-6', type:'mcq', difficulty:'Medium', marks:2,
    text:'A rectangle has length (2x+3) cm and width (x-1) cm. Perimeter = 28 cm. Find x.',
    options:['4','3','5','2'],
    answer:0, explanation:'2(3x+2)=28 → x=4' },
];

SUBJECTS.math.topics.statistics.questions = [
  { id:'m-sta-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'Scores: 12, 15, 18, 15, 20. What is the median?',
    options:['15','16','18','15.5'],
    answer:0, explanation:'Ordered: 12,15,15,18,20. Middle = 15' },
  { id:'m-sta-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'Bag: 3 red, 5 blue, 2 green. P(not red) = ?',
    options:['7/10','3/10','1/2','4/5'],
    answer:0, explanation:'P(not red) = 7/10' },
  { id:'m-sta-3', type:'short', difficulty:'Medium', marks:3,
    text:'Mean of 6 numbers is 14. Five are 10,12,18,15,11. Find the sixth.',
    answer:'Sum = 84. Known sum = 66. Sixth = 18',
    explanation:'Mean × count = total sum.' },
  { id:'m-sta-4', type:'mcq', difficulty:'Hard', marks:3,
    text:'P(A)=0.4, P(B)=0.3, independent. P(A or B) = ?',
    options:['0.58','0.70','0.12','0.50'],
    answer:0, explanation:'P(A∪B)=0.4+0.3-0.12=0.58' },
  { id:'m-sta-5', type:'mcq', difficulty:'Easy', marks:1,
    text:'Range of data set is 18, smallest value is 7. Largest value?',
    options:['25','11','18','7'],
    answer:0, explanation:'Largest = 18+7 = 25' },
];

SUBJECTS.math.topics.number.questions = [
  { id:'m-num-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'Write 0.00456 in standard form.',
    options:['4.56 × 10⁻³','4.56 × 10³','45.6 × 10⁻⁴','0.456 × 10⁻²'],
    answer:0, explanation:'4.56 × 10⁻³' },
  { id:'m-num-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'Find the LCM of 12 and 18.',
    options:['36','6','72','24'],
    answer:0, explanation:'LCM = 2²×3² = 36' },
  { id:'m-num-3', type:'mcq', difficulty:'Medium', marks:2,
    text:'Price increases from $80 to $92. Percentage increase?',
    options:['15%','12%','13%','10%'],
    answer:0, explanation:'12/80 × 100 = 15%' },
  { id:'m-num-4', type:'mcq', difficulty:'Easy', marks:1,
    text:'Round 3.7462 to 2 decimal places.',
    options:['3.75','3.74','3.70','3.80'],
    answer:0, explanation:'3rd decimal is 6 ≥ 5, round up: 3.75' },
  { id:'m-num-5', type:'mcq', difficulty:'Medium', marks:2,
    text:'Express 360 as a product of prime factors.',
    options:['2³ × 3² × 5','2² × 3² × 5','2³ × 3 × 5²','2⁴ × 3 × 5'],
    answer:0, explanation:'360 = 2³×3²×5' },
];

// ============================================================
// QUESTION BANK - ADD MATH 0606
// ============================================================
SUBJECTS.addmath.topics.functions.questions = [
  { id:'am-fn-1', type:'mcq', difficulty:'Medium', marks:2,
    text:'Given f(x) = 2x + 3 and g(x) = x², find fg(2).',
    options:['11','49','7','14'],
    answer:0, explanation:'fg(2) = f(4) = 11' },
  { id:'am-fn-2', type:'mcq', difficulty:'Easy', marks:1,
    text:'If f(x) = 3x - 1, find f⁻¹(x).',
    options:['(x+1)/3','(x-1)/3','3x+1','x/3 - 1'],
    answer:0, explanation:'f⁻¹(x)=(x+1)/3' },
  { id:'am-fn-3', type:'mcq', difficulty:'Hard', marks:3,
    text:'f(x) = x² - 4x + 7 for x ≥ 2. Range of f?',
    options:['f(x) ≥ 3','f(x) ≥ 7','f(x) ≥ 0','f(x) ≥ 4'],
    answer:0, explanation:'Complete square: (x-2)²+3. Min at x=2 → f≥3' },
  { id:'am-fn-4', type:'short', difficulty:'Medium', marks:3,
    text:'f(x)=2x+1, g(x)=x²-3. Find gf(x) and solve gf(x)=13.',
    answer:'gf(x)=4x²+4x-2\n4x²+4x-15=0 → x=-5/2 or x=3/2',
    explanation:'Substitute f into g, then solve.' },
  { id:'am-fn-5', type:'mcq', difficulty:'Medium', marks:2,
    text:'Which is a one-to-one function?',
    options:['f(x) = 2x + 1','f(x) = x²','f(x) = |x|','f(x) = sin x'],
    answer:0, explanation:'f(x)=2x+1 is strictly increasing → one-to-one.' },
];

SUBJECTS.addmath.topics.trigonometry.questions = [
  { id:'am-tri-1', type:'mcq', difficulty:'Medium', marks:2,
    text:'Solve sin x = 0.5 for 0° ≤ x ≤ 360°.',
    options:['30° and 150°','30° and 330°','60° and 120°','150° and 210°'],
    answer:0, explanation:'x=30° and x=150°' },
  { id:'am-tri-2', type:'mcq', difficulty:'Easy', marks:1,
    text:'Exact value of cos 60°?',
    options:['1/2','√3/2','1','√2/2'],
    answer:0, explanation:'cos 60° = 1/2' },
  { id:'am-tri-3', type:'mcq', difficulty:'Hard', marks:3,
    text:'Simplify (sin x + cos x)² - 1.',
    options:['2sin x cos x','sin²x + cos²x','2sin²x','cos 2x'],
    answer:0, explanation:'= 1+2sinxcosx-1 = 2sinxcosx' },
  { id:'am-tri-4', type:'short', difficulty:'Medium', marks:4,
    text:'Solve 2cos²x - cos x - 1 = 0 for 0° ≤ x ≤ 360°.',
    answer:'(2cosx+1)(cosx-1)=0\ncosx=-1/2 → 120°,240°\ncosx=1 → 0°,360°',
    explanation:'Treat as quadratic in cos x.' },
  { id:'am-tri-5', type:'mcq', difficulty:'Medium', marks:2,
    text:'Amplitude of y = 3sin(2x) + 1?',
    options:['3','1','2','6'],
    answer:0, explanation:'Amplitude = coefficient of sin = 3' },
  { id:'am-tri-6', type:'mcq', difficulty:'Easy', marks:1,
    text:'Period of y = cos(3x)?',
    options:['120°','360°','180°','90°'],
    answer:0, explanation:'Period = 360°/3 = 120°' },
];

SUBJECTS.addmath.topics.calculus.questions = [
  { id:'am-cal-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'Differentiate y = 4x³ - 2x + 5.',
    options:['12x² - 2','12x² - 2x','4x² - 2','12x³ - 2'],
    answer:0, explanation:'dy/dx = 12x² - 2' },
  { id:'am-cal-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'Gradient of y = x³ - 3x² + 2 at x = 2.',
    options:['0','2','-2','4'],
    answer:0, explanation:'dy/dx=3x²-6x. At x=2: 12-12=0' },
  { id:'am-cal-3', type:'short', difficulty:'Hard', marks:4,
    text:'y = x³ - 6x² + 9x + 2.\n(a) Find dy/dx\n(b) Stationary points\n(c) Nature of each',
    answer:'(a) 3x²-12x+9\n(b) (1,6) and (3,2)\n(c) x=1: max; x=3: min',
    explanation:'Set dy/dx=0, use second derivative.' },
  { id:'am-cal-4', type:'mcq', difficulty:'Medium', marks:2,
    text:'∫(3x² + 2x - 1)dx = ?',
    options:['x³ + x² - x + c','3x³ + x² - x + c','x³ + x² + c','3x + 2 + c'],
    answer:0, explanation:'x³+x²-x+c' },
  { id:'am-cal-5', type:'mcq', difficulty:'Hard', marks:3,
    text:'Evaluate ∫₁³ (2x + 1) dx.',
    options:['10','8','12','6'],
    answer:0, explanation:'[x²+x]₁³ = 12-2 = 10' },
];

SUBJECTS.addmath.topics.binomial.questions = [
  { id:'am-bin-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'Value of ⁵C₂?',
    options:['10','20','5','15'],
    answer:0, explanation:'5!/(2!3!) = 10' },
  { id:'am-bin-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'3rd term in expansion of (1 + x)⁶.',
    options:['15x²','6x²','20x³','15x³'],
    answer:0, explanation:'⁶C₂x² = 15x²' },
  { id:'am-bin-3', type:'mcq', difficulty:'Hard', marks:3,
    text:'Coefficient of x³ in (2 + x)⁵.',
    options:['40','80','160','10'],
    answer:0, explanation:'⁵C₃×2²=10×4=40' },
  { id:'am-bin-4', type:'short', difficulty:'Medium', marks:3,
    text:'First three terms of (1 - 2x)⁴ in ascending powers of x.',
    answer:'1 - 8x + 24x²',
    explanation:'Use binomial expansion.' },
];

// ============================================================
// QUESTION BANK - PHYSICS 0625
// ============================================================
SUBJECTS.physics.topics.mechanics.questions = [
  { id:'ph-mec-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'A car travels 120 m in 8 s. Speed?',
    options:['15 m/s','960 m/s','0.067 m/s','8 m/s'],
    answer:0, explanation:'speed = 120/8 = 15 m/s' },
  { id:'ph-mec-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'Ball dropped from rest, falls 3 s. Velocity just before hitting ground? (g=10 m/s²)',
    options:['30 m/s','15 m/s','45 m/s','90 m/s'],
    answer:0, explanation:'v = 0+10×3 = 30 m/s' },
  { id:'ph-mec-3', type:'mcq', difficulty:'Medium', marks:2,
    text:'Force 20 N acts on 4 kg mass. Acceleration?',
    options:['5 m/s²','80 m/s²','0.2 m/s²','16 m/s²'],
    answer:0, explanation:'a = F/m = 20/4 = 5 m/s²' },
  { id:'ph-mec-4', type:'short', difficulty:'Hard', marks:4,
    text:'Car 1200 kg accelerates from 10 m/s to 25 m/s in 6 s.\n(a) Acceleration\n(b) Resultant force',
    answer:'(a) a=(25-10)/6=2.5 m/s²\n(b) F=1200×2.5=3000 N',
    explanation:'v=u+at then F=ma' },
  { id:'ph-mec-5', type:'mcq', difficulty:'Easy', marks:1,
    text:'Unit of momentum?',
    options:['kg m/s','kg m/s²','N/m','J'],
    answer:0, explanation:'momentum = mass × velocity = kg m/s' },
  { id:'ph-mec-6', type:'mcq', difficulty:'Hard', marks:3,
    text:'2 kg at 6 m/s collides with stationary 4 kg, stick together. Combined velocity?',
    options:['2 m/s','3 m/s','4 m/s','1.5 m/s'],
    answer:0, explanation:'2×6=(2+4)v → v=2 m/s' },
];

SUBJECTS.physics.topics.waves.questions = [
  { id:'ph-wav-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'Wave speed, frequency and wavelength relationship?',
    options:['v = fλ','v = f/λ','v = λ/f','f = vλ'],
    answer:0, explanation:'v = fλ' },
  { id:'ph-wav-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'Wave: f=500 Hz, wavelength=0.68 m. Speed?',
    options:['340 m/s','735 m/s','0.00136 m/s','500 m/s'],
    answer:0, explanation:'v=500×0.68=340 m/s' },
  { id:'ph-wav-3', type:'mcq', difficulty:'Medium', marks:2,
    text:'Which wave requires a medium to travel?',
    options:['Mechanical wave','Electromagnetic wave','Light wave','Radio wave'],
    answer:0, explanation:'Mechanical waves need a medium.' },
  { id:'ph-wav-4', type:'mcq', difficulty:'Easy', marks:1,
    text:'Period = 0.02 s. Frequency?',
    options:['50 Hz','0.02 Hz','20 Hz','100 Hz'],
    answer:0, explanation:'f=1/T=50 Hz' },
];

SUBJECTS.physics.topics.electricity.questions = [
  { id:'ph-ele-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'Electrical power formula?',
    options:['P = IV','P = I/V','P = V/I','P = I²/V'],
    answer:0, explanation:'P = IV' },
  { id:'ph-ele-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'2Ω, 3Ω, 6Ω in parallel. Total resistance?',
    options:['1Ω','11Ω','0.5Ω','2Ω'],
    answer:0, explanation:'1/R=1/2+1/3+1/6=1 → R=1Ω' },
  { id:'ph-ele-3', type:'mcq', difficulty:'Medium', marks:2,
    text:'60W bulb on 240V. Current?',
    options:['0.25 A','14400 A','4 A','60 A'],
    answer:0, explanation:'I=P/V=0.25 A' },
  { id:'ph-ele-4', type:'short', difficulty:'Hard', marks:4,
    text:'12V battery, R₁=4Ω, R₂=8Ω in series.\n(a) Total R\n(b) Current\n(c) Voltage across R₂',
    answer:'(a) 12Ω\n(b) 1 A\n(c) 8 V',
    explanation:'Series: R adds, same current.' },
];

SUBJECTS.physics.topics.thermal.questions = [
  { id:'ph-the-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'SI unit of temperature?',
    options:['Kelvin (K)','Celsius (°C)','Fahrenheit (°F)','Joule (J)'],
    answer:0, explanation:'SI unit = Kelvin' },
  { id:'ph-the-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'Convert 27°C to Kelvin.',
    options:['300 K','246 K','27 K','373 K'],
    answer:0, explanation:'K = 27+273 = 300 K' },
  { id:'ph-the-3', type:'mcq', difficulty:'Medium', marks:2,
    text:'Heat transfer not requiring a medium?',
    options:['Radiation','Conduction','Convection','All require medium'],
    answer:0, explanation:'Radiation travels through vacuum.' },
  { id:'ph-the-4', type:'mcq', difficulty:'Medium', marks:2,
    text:'Energy to heat 2 kg water by 10°C? (c=4200 J/kg°C)',
    options:['84000 J','8400 J','42000 J','420 J'],
    answer:0, explanation:'E=mcΔT=2×4200×10=84000 J' },
];

// ============================================================
// QUESTION BANK - CHEMISTRY 0620 (扩充版，贴近真题)
// ============================================================

SUBJECTS.chemistry.topics.atomic.questions = [
  { id:'ch-ato-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'Carbon-12 has 6 protons. How many neutrons?',
    options:['6','12','0','18'],
    answer:0, explanation:'Neutrons = 12-6 = 6' },
  { id:'ch-ato-2', type:'mcq', difficulty:'Easy', marks:1,
    text:'Which subatomic particle has a negative charge?',
    options:['Electron','Proton','Neutron','Nucleus'],
    answer:0, explanation:'Electrons have charge -1.' },
  { id:'ch-ato-3', type:'mcq', difficulty:'Medium', marks:2,
    text:'Electron configuration of sodium (Z=11)?',
    options:['2,8,1','2,8,3','2,9','8,2,1'],
    answer:0, explanation:'2+8+1=11 → 2,8,1' },
  { id:'ch-ato-4', type:'mcq', difficulty:'Medium', marks:2,
    text:'Element X has atomic number 17. Group and period?',
    options:['Group VII, Period 3','Group III, Period 7','Group VII, Period 2','Group VI, Period 3'],
    answer:0, explanation:'Config 2,8,7: 3 shells=Period 3, 7 outer=Group VII' },
  { id:'ch-ato-5', type:'mcq', difficulty:'Medium', marks:2,
    text:'Which property is the same for all isotopes of an element?',
    options:['Number of protons','Number of neutrons','Mass number','Relative atomic mass'],
    answer:0, explanation:'Isotopes: same proton number, different neutron number.' },
  { id:'ch-ato-6', type:'mcq', difficulty:'Hard', marks:3,
    text:'Chlorine: ³⁵Cl (75%) and ³⁷Cl (25%). Relative atomic mass?',
    options:['35.5','36.0','35.0','36.5'],
    answer:0, explanation:'(35×75 + 37×25)/100 = 35.5' },
  { id:'ch-ato-7', type:'mcq', difficulty:'Medium', marks:2,
    text:'Going down Group I, reactivity of metals?',
    options:['Increases','Decreases','Stays the same','Varies'],
    answer:0, explanation:'Outer electron further from nucleus, lost more easily → more reactive.' },
  { id:'ch-ato-8', type:'mcq', difficulty:'Easy', marks:1,
    text:'Which is a noble gas?',
    options:['Argon (Ar)','Nitrogen (N₂)','Chlorine (Cl₂)','Hydrogen (H₂)'],
    answer:0, explanation:'Noble gases Group 0: He, Ne, Ar, Kr, Xe.' },
  { id:'ch-ato-9', type:'mcq', difficulty:'Hard', marks:3,
    text:'Ion X²⁺ has 18 electrons. Atomic number of X?',
    options:['20','18','16','22'],
    answer:0, explanation:'X²⁺ lost 2e⁻, so X has 18+2=20 protons. Z=20 (Calcium).' },
  { id:'ch-ato-10', type:'short', difficulty:'Medium', marks:3,
    text:'Explain what isotopes are and give one use of a radioactive isotope.',
    answer:'Isotopes: atoms of same element, same proton number, different neutron numbers.\nUse: Carbon-14 in radiocarbon dating to determine age of organic materials.',
    explanation:'Same Z, different A. Radioactive isotopes used in medicine, dating, industry.' },
  { id:'ch-ato-11', type:'mcq', difficulty:'Medium', marks:2,
    text:'Across Period 3 (Na to Cl), general trend in atomic radius?',
    options:['Decreases','Increases','Stays the same','First decreases then increases'],
    answer:0, explanation:'More protons pull electrons closer → radius decreases across period.' },
  { id:'ch-ato-12', type:'mcq', difficulty:'Hard', marks:3,
    text:'Which statement about transition metals is correct?',
    options:['They form coloured compounds','They have only one oxidation state','They are non-conductors','They are in Groups I and II'],
    answer:0, explanation:'Transition metals form coloured compounds and have variable oxidation states.' },
];

SUBJECTS.chemistry.topics.bonding.questions = [
  { id:'ch-bon-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'Bonding between metal and non-metal?',
    options:['Ionic bonding','Covalent bonding','Metallic bonding','Hydrogen bonding'],
    answer:0, explanation:'Metal + non-metal → ionic (electron transfer).' },
  { id:'ch-bon-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'Covalent bonds formed by nitrogen (5 outer electrons)?',
    options:['3','5','2','4'],
    answer:0, explanation:'Needs 3 more electrons → 3 bonds.' },
  { id:'ch-bon-3', type:'mcq', difficulty:'Hard', marks:3,
    text:'Why does diamond have a very high melting point?',
    options:['Giant covalent structure with strong C-C bonds throughout','It is ionic','It has metallic bonding','Weak intermolecular forces'],
    answer:0, explanation:'Every C forms 4 strong covalent bonds in a giant lattice.' },
  { id:'ch-bon-4', type:'mcq', difficulty:'Easy', marks:1,
    text:'Which conducts electricity when dissolved in water?',
    options:['NaCl','CH₄','CO₂','H₂'],
    answer:0, explanation:'NaCl → Na⁺ + Cl⁻ ions carry charge.' },
  { id:'ch-bon-5', type:'mcq', difficulty:'Medium', marks:2,
    text:'Shape of water molecule (H₂O)?',
    options:['Bent/V-shaped','Linear','Trigonal planar','Tetrahedral'],
    answer:0, explanation:'2 bonding pairs + 2 lone pairs → bent, ~104.5°' },
  { id:'ch-bon-6', type:'mcq', difficulty:'Medium', marks:2,
    text:'Which has a simple molecular structure?',
    options:['Iodine (I₂)','Diamond','Silicon dioxide','Sodium chloride'],
    answer:0, explanation:'I₂ is a simple molecule with weak van der Waals forces.' },
  { id:'ch-bon-7', type:'mcq', difficulty:'Hard', marks:3,
    text:'Why does graphite conduct electricity but diamond does not?',
    options:['Graphite has delocalised electrons between layers; diamond has none','Graphite is ionic','Graphite has metallic bonding','Diamond has no electrons'],
    answer:0, explanation:'Each C in graphite forms 3 bonds, leaving 1 delocalised electron per atom.' },
  { id:'ch-bon-8', type:'short', difficulty:'Medium', marks:3,
    text:'Describe the structure and bonding in sodium chloride (NaCl).',
    answer:'Giant ionic lattice. Na loses 1e⁻ → Na⁺; Cl gains 1e⁻ → Cl⁻. Strong electrostatic attraction between oppositely charged ions in regular 3D lattice. High melting point.',
    explanation:'Ionic lattice: strong electrostatic forces, high mp, conducts when molten/dissolved.' },
  { id:'ch-bon-9', type:'mcq', difficulty:'Medium', marks:2,
    text:'Bond angle in tetrahedral molecule like CH₄?',
    options:['109.5°','120°','180°','90°'],
    answer:0, explanation:'4 bonding pairs, no lone pairs → tetrahedral, 109.5°' },
  { id:'ch-bon-10', type:'mcq', difficulty:'Hard', marks:3,
    text:'Which has the highest melting point?',
    options:['Silicon dioxide (SiO₂)','Iodine (I₂)','Sodium chloride (NaCl)','Sulfur (S₈)'],
    answer:0, explanation:'SiO₂ is giant covalent with very strong Si-O bonds throughout.' },
  { id:'ch-bon-11', type:'mcq', difficulty:'Medium', marks:2,
    text:'In metallic bonding, what holds metal ions together?',
    options:['A sea of delocalised electrons','Shared electron pairs','Transfer of electrons','Van der Waals forces'],
    answer:0, explanation:'Metal ions in lattice held by attraction to delocalised electrons.' },
  { id:'ch-bon-12', type:'mcq', difficulty:'Easy', marks:1,
    text:'Electrons shared in a double covalent bond?',
    options:['4','2','6','1'],
    answer:0, explanation:'Double bond = 2 shared pairs = 4 electrons.' },
];

SUBJECTS.chemistry.topics.reactions.questions = [
  { id:'ch-rea-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'pH of a neutral solution?',
    options:['7','0','14','1'],
    answer:0, explanation:'pH 7 = neutral. Below 7 = acidic, above 7 = alkaline.' },
  { id:'ch-rea-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'Which is an exothermic reaction?',
    options:['Combustion of methane','Thermal decomposition of CaCO₃','Dissolving NH₄NO₃ in water','Photosynthesis'],
    answer:0, explanation:'Combustion releases heat → exothermic.' },
  { id:'ch-rea-3', type:'mcq', difficulty:'Hard', marks:3,
    text:'Balance: Fe + O₂ → Fe₂O₃',
    options:['4Fe + 3O₂ → 2Fe₂O₃','2Fe + O₂ → Fe₂O₃','Fe + O₂ → Fe₂O₃','2Fe + 3O₂ → 2Fe₂O₃'],
    answer:0, explanation:'4Fe + 3O₂ → 2Fe₂O₃. Check: 4Fe, 6O each side.' },
  { id:'ch-rea-4', type:'mcq', difficulty:'Easy', marks:1,
    text:'Acid + base produces?',
    options:['Salt and water','Salt and hydrogen','Oxide and water','Salt and CO₂'],
    answer:0, explanation:'Neutralisation: acid + base → salt + water.' },
  { id:'ch-rea-5', type:'mcq', difficulty:'Medium', marks:2,
    text:'Test for hydrogen gas?',
    options:['Burns with a squeaky pop','Relights a glowing splint','Turns limewater milky','Bleaches damp litmus'],
    answer:0, explanation:'Hydrogen burns with a squeaky pop.' },
  { id:'ch-rea-6', type:'short', difficulty:'Medium', marks:3,
    text:'State three factors that increase the rate of a chemical reaction.',
    answer:'1. Increasing temperature - more kinetic energy, more frequent/energetic collisions\n2. Increasing concentration/pressure - more particles per volume, more collisions\n3. Adding a catalyst - lowers activation energy',
    explanation:'Rate increases when collision frequency or energy increases, or Ea decreases.' },
  { id:'ch-rea-7', type:'mcq', difficulty:'Hard', marks:3,
    text:'Which statement about a catalyst is correct?',
    options:['It provides an alternative pathway with lower activation energy','It increases the activation energy','It is used up in the reaction','It changes the products formed'],
    answer:0, explanation:'Catalyst lowers Ea, speeds up reaction, not consumed.' },
  { id:'ch-rea-8', type:'mcq', difficulty:'Medium', marks:2,
    text:'What is the test for carbon dioxide gas?',
    options:['Turns limewater milky','Burns with squeaky pop','Relights glowing splint','Bleaches damp litmus'],
    answer:0, explanation:'CO₂ + Ca(OH)₂ → CaCO₃ (white precipitate) + H₂O' },
  { id:'ch-rea-9', type:'mcq', difficulty:'Medium', marks:2,
    text:'In an endothermic reaction, the energy of products compared to reactants is:',
    options:['Higher','Lower','The same','Cannot be determined'],
    answer:0, explanation:'Endothermic: energy absorbed from surroundings, products have higher energy.' },
  { id:'ch-rea-10', type:'mcq', difficulty:'Hard', marks:3,
    text:'Zinc reacts with dilute sulfuric acid. Which observation is correct?',
    options:['Bubbles of gas produced, zinc dissolves, solution warms up','No reaction occurs','Blue precipitate forms','Brown gas is produced'],
    answer:0, explanation:'Zn + H₂SO₄ → ZnSO₄ + H₂. Gas = hydrogen, exothermic reaction.' },
  { id:'ch-rea-11', type:'mcq', difficulty:'Medium', marks:2,
    text:'Which type of reaction involves a substance gaining oxygen?',
    options:['Oxidation','Reduction','Neutralisation','Precipitation'],
    answer:0, explanation:'Oxidation = gain of oxygen (or loss of electrons).' },
  { id:'ch-rea-12', type:'short', difficulty:'Hard', marks:4,
    text:'Explain how increasing temperature increases the rate of reaction using collision theory.',
    answer:'At higher temperature, particles have more kinetic energy and move faster. This means:\n1. Collisions occur more frequently\n2. A greater proportion of collisions have energy equal to or greater than the activation energy\nTherefore more successful collisions per second → faster rate of reaction.',
    explanation:'Both frequency AND energy of collisions increase with temperature.' },
  { id:'ch-rea-13', type:'mcq', difficulty:'Easy', marks:1,
    text:'What colour does universal indicator turn in a strongly acidic solution?',
    options:['Red','Blue','Green','Yellow'],
    answer:0, explanation:'Strong acid (pH 1-2) → red with universal indicator.' },
  { id:'ch-rea-14', type:'mcq', difficulty:'Medium', marks:2,
    text:'Which of the following is a redox reaction?',
    options:['Zn + CuSO₄ → ZnSO₄ + Cu','NaOH + HCl → NaCl + H₂O','CaCO₃ → CaO + CO₂','AgNO₃ + NaCl → AgCl + NaNO₃'],
    answer:0, explanation:'Zn is oxidised (loses e⁻), Cu²⁺ is reduced (gains e⁻) → redox.' },
];

SUBJECTS.chemistry.topics.organic.questions = [
  { id:'ch-org-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'General formula for alkanes?',
    options:['CₙH₂ₙ₊₂','CₙH₂ₙ','CₙH₂ₙ₋₂','CₙHₙ'],
    answer:0, explanation:'Alkanes: saturated, CₙH₂ₙ₊₂.' },
  { id:'ch-org-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'Name of CH₃CH₂CH₂CH₃?',
    options:['Butane','Propane','Pentane','Ethane'],
    answer:0, explanation:'4 carbons = but- → butane.' },
  { id:'ch-org-3', type:'mcq', difficulty:'Medium', marks:2,
    text:'Functional group in alcohols?',
    options:['-OH','-COOH','-CHO','-NH₂'],
    answer:0, explanation:'Alcohols contain hydroxyl group -OH.' },
  { id:'ch-org-4', type:'mcq', difficulty:'Easy', marks:1,
    text:'Reaction when bromine water is added to an alkene?',
    options:['Addition reaction','Substitution reaction','Combustion','Polymerisation'],
    answer:0, explanation:'Alkenes undergo addition across C=C, decolourising bromine water.' },
  { id:'ch-org-5', type:'mcq', difficulty:'Medium', marks:2,
    text:'Products of complete combustion of a hydrocarbon?',
    options:['CO₂ and H₂O','CO and H₂O','C and H₂O','CO₂ and H₂'],
    answer:0, explanation:'Complete combustion: hydrocarbon + O₂ → CO₂ + H₂O' },
  { id:'ch-org-6', type:'short', difficulty:'Hard', marks:4,
    text:'Describe the difference between addition and condensation polymerisation.',
    answer:'Addition polymerisation:\n- Monomers have C=C double bonds\n- Double bonds open, monomers join\n- Only one product (the polymer)\n- Example: poly(ethene) from ethene\n\nCondensation polymerisation:\n- Monomers have two functional groups\n- Small molecules (e.g. H₂O) released as by-products\n- Example: nylon from diamine + dicarboxylic acid',
    explanation:'Key: addition has no by-product; condensation releases small molecules.' },
  { id:'ch-org-7', type:'mcq', difficulty:'Medium', marks:2,
    text:'Which is the correct structural formula for ethanol?',
    options:['CH₃CH₂OH','CH₃CHO','CH₃COOH','C₂H₄'],
    answer:0, explanation:'Ethanol = C₂H₅OH = CH₃CH₂OH' },
  { id:'ch-org-8', type:'mcq', difficulty:'Hard', marks:3,
    text:'Ethanol can be produced by fermentation. Which conditions are required?',
    options:['Glucose + yeast, 25-35°C, anaerobic','Glucose + acid, 100°C, aerobic','Ethene + steam, 300°C, catalyst','Ethene + water, room temperature'],
    answer:0, explanation:'Fermentation: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Needs yeast, warm temp, no oxygen.' },
  { id:'ch-org-9', type:'mcq', difficulty:'Medium', marks:2,
    text:'What is the functional group in carboxylic acids?',
    options:['-COOH','-OH','-CHO','-COO-'],
    answer:0, explanation:'Carboxylic acids contain -COOH (carboxyl group).' },
  { id:'ch-org-10', type:'mcq', difficulty:'Hard', marks:3,
    text:'Which statement about cracking of hydrocarbons is correct?',
    options:['It breaks long-chain alkanes into shorter alkanes and alkenes','It joins small molecules to form polymers','It adds hydrogen to alkenes','It removes hydrogen from alkanes'],
    answer:0, explanation:'Cracking: long alkane → shorter alkane + alkene. Uses high temp or catalyst.' },
  { id:'ch-org-11', type:'mcq', difficulty:'Medium', marks:2,
    text:'What type of reaction converts an alkene to an alkane?',
    options:['Hydrogenation (addition of H₂)','Cracking','Fermentation','Combustion'],
    answer:0, explanation:'Alkene + H₂ → alkane (hydrogenation, addition reaction).' },
  { id:'ch-org-12', type:'mcq', difficulty:'Easy', marks:1,
    text:'How many carbon atoms does propane have?',
    options:['3','2','4','1'],
    answer:0, explanation:'Prop- prefix = 3 carbons.' },
];

SUBJECTS.chemistry.topics.stoichiometry.questions = [
  { id:'ch-sto-1', type:'mcq', difficulty:'Medium', marks:2,
    text:'Molar mass of H₂SO₄? (H=1, S=32, O=16)',
    options:['98 g/mol','64 g/mol','80 g/mol','34 g/mol'],
    answer:0, explanation:'2(1)+32+4(16)=2+32+64=98 g/mol' },
  { id:'ch-sto-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'How many moles in 44 g of CO₂? (C=12, O=16)',
    options:['1 mol','2 mol','0.5 mol','44 mol'],
    answer:0, explanation:'Mr(CO₂)=44. Moles=44/44=1 mol' },
  { id:'ch-sto-3', type:'mcq', difficulty:'Hard', marks:3,
    text:'In the reaction N₂ + 3H₂ → 2NH₃, how many moles of NH₃ are produced from 2 mol N₂?',
    options:['4 mol','2 mol','6 mol','1 mol'],
    answer:0, explanation:'Ratio N₂:NH₃ = 1:2. So 2 mol N₂ → 4 mol NH₃.' },
  { id:'ch-sto-4', type:'mcq', difficulty:'Medium', marks:2,
    text:'Volume of 1 mol of any gas at RTP (room temperature and pressure)?',
    options:['24 dm³','22.4 dm³','1 dm³','100 dm³'],
    answer:0, explanation:'At RTP (25°C, 1 atm), molar volume = 24 dm³/mol.' },
  { id:'ch-sto-5', type:'short', difficulty:'Hard', marks:4,
    text:'Calculate the mass of CaCO₃ needed to produce 4.4 g of CO₂.\nCaCO₃ → CaO + CO₂\n(Ca=40, C=12, O=16)',
    answer:'Mr(CO₂)=44, Mr(CaCO₃)=100\nMoles CO₂ = 4.4/44 = 0.1 mol\nRatio CaCO₃:CO₂ = 1:1\nMoles CaCO₃ = 0.1 mol\nMass CaCO₃ = 0.1×100 = 10 g',
    explanation:'Use molar ratios from balanced equation.' },
  { id:'ch-sto-6', type:'mcq', difficulty:'Medium', marks:2,
    text:'Concentration of solution with 4 g NaOH in 500 cm³? (Mr NaOH=40)',
    options:['0.2 mol/dm³','0.1 mol/dm³','8 mol/dm³','2 mol/dm³'],
    answer:0, explanation:'Moles=4/40=0.1. Volume=0.5 dm³. Conc=0.1/0.5=0.2 mol/dm³' },
  { id:'ch-sto-7', type:'mcq', difficulty:'Hard', marks:3,
    text:'Empirical formula of compound: 40% C, 6.7% H, 53.3% O by mass.',
    options:['CH₂O','C₂H₄O','CHO','CH₄O'],
    answer:0, explanation:'C:40/12=3.33, H:6.7/1=6.7, O:53.3/16=3.33. Ratio=1:2:1 → CH₂O' },
  { id:'ch-sto-8', type:'mcq', difficulty:'Medium', marks:2,
    text:'What does the symbol equation 2H₂ + O₂ → 2H₂O tell us about moles?',
    options:['2 mol H₂ reacts with 1 mol O₂ to give 2 mol H₂O','2 g H₂ reacts with 1 g O₂','2 atoms react with 1 atom','The reaction is reversible'],
    answer:0, explanation:'Coefficients represent molar ratios.' },
];

SUBJECTS.chemistry.topics.electrochemistry.questions = [
  { id:'ch-ele-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'At which electrode does reduction occur during electrolysis?',
    options:['Cathode (negative)','Anode (positive)','Both electrodes','Neither electrode'],
    answer:0, explanation:'Cathode = negative electrode. Cations attracted here, gain electrons (reduction).' },
  { id:'ch-ele-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'During electrolysis of dilute H₂SO₄, what is produced at the cathode?',
    options:['Hydrogen gas','Oxygen gas','Sulfur dioxide','Water'],
    answer:0, explanation:'H⁺ ions gain electrons at cathode: 2H⁺ + 2e⁻ → H₂' },
  { id:'ch-ele-3', type:'mcq', difficulty:'Medium', marks:2,
    text:'Which metal is most reactive in the reactivity series?',
    options:['Potassium (K)','Iron (Fe)','Copper (Cu)','Gold (Au)'],
    answer:0, explanation:'Reactivity series (top to bottom): K, Na, Ca, Mg, Al, Zn, Fe, Cu, Ag, Au' },
  { id:'ch-ele-4', type:'mcq', difficulty:'Hard', marks:3,
    text:'Iron rusts in the presence of water and oxygen. Which method prevents rusting by sacrificial protection?',
    options:['Attaching zinc blocks to iron','Painting the iron surface','Electroplating with chromium','Keeping iron dry'],
    answer:0, explanation:'Zinc is more reactive than iron. Zinc oxidises preferentially, protecting the iron.' },
  { id:'ch-ele-5', type:'short', difficulty:'Hard', marks:4,
    text:'Describe what happens at each electrode when copper(II) sulfate solution is electrolysed using copper electrodes.',
    answer:'Cathode (negative): Cu²⁺ ions gain 2 electrons → Cu deposited. Cu²⁺ + 2e⁻ → Cu\nAnode (positive): Cu atoms lose 2 electrons → Cu²⁺ ions enter solution. Cu → Cu²⁺ + 2e⁻\nOverall: copper transfers from anode to cathode. Concentration of CuSO₄ stays constant.',
    explanation:'Copper anode dissolves; copper deposits on cathode. Used in electroplating and copper purification.' },
  { id:'ch-ele-6', type:'mcq', difficulty:'Medium', marks:2,
    text:'Which metal can be extracted by reduction with carbon?',
    options:['Iron (Fe)','Aluminium (Al)','Sodium (Na)','Potassium (K)'],
    answer:0, explanation:'Metals below carbon in reactivity series can be extracted by carbon reduction. Al, Na, K are too reactive.' },
  { id:'ch-ele-7', type:'mcq', difficulty:'Medium', marks:2,
    text:'In the blast furnace, what is the role of coke (carbon)?',
    options:['It reduces iron oxide to iron','It oxidises iron','It acts as a flux','It provides heat only'],
    answer:0, explanation:'C + O₂ → CO₂; CO₂ + C → 2CO; CO reduces Fe₂O₃ → Fe' },
  { id:'ch-ele-8', type:'mcq', difficulty:'Hard', marks:3,
    text:'Why is aluminium extracted by electrolysis rather than carbon reduction?',
    options:['Aluminium is more reactive than carbon, so carbon cannot reduce it','Aluminium is cheaper to extract by electrolysis','Carbon reacts with aluminium to form carbides','Electrolysis is always used for metals'],
    answer:0, explanation:'Al is above C in reactivity series. Carbon cannot displace Al from its ore.' },
  { id:'ch-ele-9', type:'mcq', difficulty:'Easy', marks:1,
    text:'What is the charge on the anode in electrolysis?',
    options:['Positive','Negative','Neutral','Alternating'],
    answer:0, explanation:'Anode = positive electrode. Anions (negative ions) are attracted to it.' },
  { id:'ch-ele-10', type:'mcq', difficulty:'Medium', marks:2,
    text:'Copper is purified by electrolysis. The impure copper is used as the:',
    options:['Anode','Cathode','Electrolyte','Both electrodes'],
    answer:0, explanation:'Impure copper anode dissolves; pure copper deposits on cathode.' },
];

// ============================================================
// QUESTION BANK - ENGLISH 0511
// ============================================================
SUBJECTS.english.topics.reading.questions = [
  { id:'en-rea-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'Which reading strategy helps you find specific information quickly?',
    options:['Scanning','Skimming','Close reading','Inferring'],
    answer:0, explanation:'Scanning = moving eyes quickly to find specific words/facts.' },
  { id:'en-rea-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'What is the purpose of a topic sentence?',
    options:['To introduce the main idea of the paragraph','To provide evidence','To conclude the essay','To give a counter-argument'],
    answer:0, explanation:'Topic sentence states the main idea, usually at the start of a paragraph.' },
  { id:'en-rea-3', type:'mcq', difficulty:'Easy', marks:1,
    text:'What does "implicit" meaning refer to?',
    options:['Meaning suggested but not directly stated','Meaning clearly stated','Dictionary definition','Tone of a passage'],
    answer:0, explanation:'Implicit = implied. Explicit = clearly stated.' },
  { id:'en-rea-4', type:'short', difficulty:'Medium', marks:3,
    text:'Identify and explain one language technique:\n"The wind howled like a hungry wolf through the empty streets."',
    answer:'Simile: "like a hungry wolf". Compares wind to a wolf, creating a vivid image of fierce, threatening, relentless wind. "Hungry" adds danger and desperation.',
    explanation:'Name technique, quote it, explain its effect on the reader.' },
  { id:'en-rea-5', type:'short', difficulty:'Hard', marks:4,
    text:'"Despite the torrential rain, the hikers pressed on, their determination unwavering."\nWhat does this suggest about the hikers? Use evidence.',
    answer:'"Despite" shows they continued despite difficulty. "Pressed on" = kept moving forward. "Unwavering determination" = resolve did not weaken. They were highly motivated and resilient.',
    explanation:'PEE: Point, Evidence (quote), Explanation.' },
];

SUBJECTS.english.topics.vocabulary.questions = [
  { id:'en-voc-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'Synonym for "benevolent"?',
    options:['Kind','Cruel','Angry','Sad'],
    answer:0, explanation:'Benevolent = well-meaning and kindly.' },
  { id:'en-voc-2', type:'mcq', difficulty:'Medium', marks:1,
    text:'"The scientist made a _____ discovery." (momentous / momentary)',
    options:['momentous','momentary','both correct','neither correct'],
    answer:0, explanation:'Momentous = of great importance. Momentary = lasting a moment.' },
  { id:'en-voc-3', type:'mcq', difficulty:'Easy', marks:1,
    text:'Antonym for "transparent"?',
    options:['Opaque','Clear','Obvious','Visible'],
    answer:0, explanation:'Transparent = see-through. Antonym = opaque.' },
  { id:'en-voc-4', type:'short', difficulty:'Hard', marks:2,
    text:'Explain the difference between "affect" and "effect" with examples.',
    answer:'"Affect" (verb) = to influence. "The cold affected the crops."\n"Effect" (noun) = the result. "The effect was a poor harvest."',
    explanation:'Affect = verb, effect = noun. Common exam confusion.' },
];

SUBJECTS.english.topics.grammar.questions = [
  { id:'en-gra-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'Which is grammatically correct?',
    options:['She and I went to the market.','Her and me went.','She and me went.','Her and I went.'],
    answer:0, explanation:'Use subject pronouns (I, she) as subject.' },
  { id:'en-gra-2', type:'mcq', difficulty:'Medium', marks:1,
    text:'"Although it was raining, we went for a walk." Identify the clauses.',
    options:['Subordinate + main clause','Two main clauses','Two subordinate clauses','Main + relative clause'],
    answer:0, explanation:'"Although it was raining" = subordinate; "we went" = main.' },
  { id:'en-gra-3', type:'mcq', difficulty:'Easy', marks:1,
    text:'Punctuation to join two independent clauses?',
    options:['Semicolon (;)','Comma (,)','Colon (:)','Hyphen (-)'],
    answer:0, explanation:'Semicolon joins two related independent clauses.' },
  { id:'en-gra-4', type:'short', difficulty:'Medium', marks:2,
    text:'Rewrite in passive voice: "The chef cooked a delicious meal."',
    answer:'A delicious meal was cooked by the chef.',
    explanation:'Passive: object + to be + past participle + by agent.' },
];

// ============================================================
// QUESTION BANK - ECONOMICS 0455
// ============================================================
SUBJECTS.economics.topics.microeconomics.questions = [
  { id:'ec-mic-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'Price increases → quantity demanded?',
    options:['Decreases','Increases','Stays the same','Doubles'],
    answer:0, explanation:'Law of demand: price up → quantity demanded down.' },
  { id:'ec-mic-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'Price of coffee rises, demand for tea increases. They are:',
    options:['Substitutes','Complements','Inferior goods','Normal goods'],
    answer:0, explanation:'Substitutes: when price of one rises, demand for other increases.' },
  { id:'ec-mic-3', type:'mcq', difficulty:'Medium', marks:2,
    text:'PED = -2.5. Demand is:',
    options:['Price elastic','Price inelastic','Unit elastic','Perfectly inelastic'],
    answer:0, explanation:'|PED| > 1 = elastic.' },
  { id:'ec-mic-4', type:'short', difficulty:'Hard', marks:4,
    text:'Explain the difference between a shift in the demand curve and a movement along it.',
    answer:'Movement along: price of good changes → change in quantity demanded.\nShift: non-price factor changes (income, tastes, prices of related goods) → change in demand (whole curve moves).',
    explanation:'Price → movement. Non-price → shift.' },
  { id:'ec-mic-5', type:'mcq', difficulty:'Medium', marks:2,
    text:'Supply increases, demand unchanged. Equilibrium price?',
    options:['Falls','Rises','Stays the same','Becomes zero'],
    answer:0, explanation:'More supply → surplus → price falls to new equilibrium.' },
];

SUBJECTS.economics.topics.macroeconomics.questions = [
  { id:'ec-mac-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'GDP stands for?',
    options:['Gross Domestic Product','General Domestic Price','Gross Demand Product','Government Domestic Policy'],
    answer:0, explanation:'GDP = total value of goods/services produced in a country per year.' },
  { id:'ec-mac-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'Which is a fiscal policy tool?',
    options:['Government spending','Interest rates','Money supply','Exchange rates'],
    answer:0, explanation:'Fiscal = government spending and taxation.' },
  { id:'ec-mac-3', type:'mcq', difficulty:'Medium', marks:2,
    text:'What is inflation?',
    options:['A sustained rise in the general price level','A fall in price of one good','An increase in GDP','A rise in unemployment'],
    answer:0, explanation:'Inflation = sustained increase in general price level.' },
  { id:'ec-mac-4', type:'short', difficulty:'Hard', marks:4,
    text:'Explain two causes of unemployment and one policy to reduce each.',
    answer:'1. Cyclical: fall in aggregate demand during recession. Policy: expansionary fiscal policy (increase spending/cut taxes).\n2. Structural: skills mismatch due to technology. Policy: retraining programmes.',
    explanation:'Match unemployment type with appropriate policy.' },
];

SUBJECTS.economics.topics.international.questions = [
  { id:'ec-int-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'Comparative advantage means?',
    options:['Producing at lower opportunity cost than another country','Producing more than any other country','Having best technology','Exporting more than importing'],
    answer:0, explanation:'Comparative advantage = lower opportunity cost.' },
  { id:'ec-int-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'A tariff is?',
    options:['A tax on imported goods','A limit on quantity of imports','A subsidy to exporters','A trade agreement'],
    answer:0, explanation:'Tariff = tax on imports, makes them more expensive.' },
  { id:'ec-int-3', type:'mcq', difficulty:'Medium', marks:2,
    text:'Exports > Imports = ?',
    options:['Trade surplus','Trade deficit','Current account deficit','Balance of payments deficit'],
    answer:0, explanation:'Exports > Imports = trade surplus (favourable balance).' },
];

SUBJECTS.economics.topics.development.questions = [
  { id:'ec-dev-1', type:'mcq', difficulty:'Easy', marks:1,
    text:'Which measures economic development (not just growth)?',
    options:['Human Development Index (HDI)','GDP','GNP','National income'],
    answer:0, explanation:'HDI measures health, education and income.' },
  { id:'ec-dev-2', type:'mcq', difficulty:'Medium', marks:2,
    text:'Difference between economic growth and development?',
    options:['Growth = increase in GDP; development includes improvements in living standards','Growth = more exports; development = more imports','They mean the same','Growth is short-term'],
    answer:0, explanation:'Growth = more output. Development = broader wellbeing improvement.' },
  { id:'ec-dev-3', type:'short', difficulty:'Hard', marks:4,
    text:'Explain two barriers to economic development in low-income countries.',
    answer:'1. Lack of capital: low incomes → low savings → insufficient investment in infrastructure/education.\n2. Poor infrastructure: inadequate roads/electricity increase costs, deter investment, limit trade.',
    explanation:'Common barriers: poverty cycle, poor infrastructure, corruption, debt.' },
];

// ============================================================
// PROGRESS MANAGEMENT
// ============================================================
const STORAGE_KEY = 'igcse_progress';

const Progress = {
  data: { sessions: [], topicStats: {} },

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) this.data = JSON.parse(raw);
    } catch(e) { this.data = { sessions: [], topicStats: {} }; }
  },

  save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
  },

  recordSession(subjectId, topicId, results) {
    const totalMarks = results.reduce((s, r) => s + r.marks, 0);
    const earnedMarks = results.reduce((s, r) => s + (r.correct ? r.marks : 0), 0);
    const pct = totalMarks > 0 ? Math.round(earnedMarks / totalMarks * 100) : 0;

    this.data.sessions.push({ subjectId, topicId, pct, date: Date.now() });

    const key = subjectId + '.' + topicId;
    if (!this.data.topicStats[key]) this.data.topicStats[key] = { attempts: 0, recentScores: [], wrongIds: [] };
    const stat = this.data.topicStats[key];
    stat.attempts++;
    stat.recentScores.push(pct);
    if (stat.recentScores.length > 10) stat.recentScores.shift();

    results.forEach(r => {
      if (!r.correct) {
        if (!stat.wrongIds.includes(r.id)) stat.wrongIds.push(r.id);
      } else {
        stat.wrongIds = stat.wrongIds.filter(id => id !== r.id);
      }
    });
    if (stat.wrongIds.length > 20) stat.wrongIds = stat.wrongIds.slice(-20);

    this.save();

    // Sync to Firebase
    if (window.Auth && Auth.currentUser && window.FireDB) {
      FireDB.saveScore(Auth.currentUser.username, subjectId, topicId, pct, results.filter(r=>r.correct).length, results.length);
    }
    return pct;
  },

  getWeightedScore(subjectId, topicId) {
    const key = subjectId + '.' + topicId;
    const stat = this.data.topicStats[key];
    if (!stat || stat.recentScores.length === 0) return null;
    const scores = stat.recentScores;
    let weightSum = 0, total = 0;
    scores.forEach((s, i) => { const w = i+1; total += s*w; weightSum += w; });
    return Math.round(total / weightSum);
  },

  isWeak(subjectId, topicId) {
    const score = this.getWeightedScore(subjectId, topicId);
    return score !== null && score < 65;
  },

  getTopicStat(subjectId, topicId) {
    return this.data.topicStats[subjectId + '.' + topicId] || null;
  },

  buildWeakSet(subjectId) {
    const subject = SUBJECTS[subjectId];
    const pool = [];
    Object.entries(subject.topics).forEach(([topicId, topic]) => {
      if (!this.isWeak(subjectId, topicId)) return;
      const stat = this.getTopicStat(subjectId, topicId);
      const wrongIds = stat ? stat.wrongIds : [];
      const wrongQs = topic.questions.filter(q => wrongIds.includes(q.id));
      const otherQs = topic.questions.filter(q => !wrongIds.includes(q.id));
      [...wrongQs, ...otherQs].slice(0, 3).forEach(q => pool.push({ ...q, _topicId: topicId }));
    });
    for (let i = pool.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [pool[i],pool[j]]=[pool[j],pool[i]]; }
    return pool.slice(0, 10);
  },

  buildGlobalWeakSet() {
    const pool = [];
    Object.keys(SUBJECTS).forEach(subjectId => {
      Object.entries(SUBJECTS[subjectId].topics).forEach(([topicId, topic]) => {
        if (!this.isWeak(subjectId, topicId)) return;
        const stat = this.getTopicStat(subjectId, topicId);
        const wrongIds = stat ? stat.wrongIds : [];
        const wrongQs = topic.questions.filter(q => wrongIds.includes(q.id));
        const otherQs = topic.questions.filter(q => !wrongIds.includes(q.id));
        [...wrongQs, ...otherQs].slice(0, 2).forEach(q => pool.push({ ...q, _topicId: topicId, _subjectId: subjectId }));
      });
    });
    for (let i = pool.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [pool[i],pool[j]]=[pool[j],pool[i]]; }
    return pool.slice(0, 10);
  },

  clear() {
    this.data = { sessions: [], topicStats: {} };
    localStorage.removeItem(STORAGE_KEY);
  }
};

// ============================================================
// APP - Navigation & Quiz Engine
// ============================================================
const App = {
  currentSubjectId: null,
  currentTopicId: null,
  currentQuestions: [],
  currentIndex: 0,
  sessionResults: [],
  isWeakMode: false,

  init() {
    Progress.load();
    this.renderHome();
    this.showView('home');
  },

  showView(name) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('view-' + name).classList.add('active');
  },

  // ---- HOME ----
  renderHome() {
    const grid = document.getElementById('subject-grid');
    grid.innerHTML = '';
    const user = window.Auth && Auth.currentUser;
    if (user) {
      document.querySelector('#view-home .subtitle').textContent = '欢迎回来，' + user.username + ' 👋';
    }
    Object.values(SUBJECTS).forEach(subj => {
      const weakCount = Object.keys(subj.topics).filter(tid => Progress.isWeak(subj.id, tid)).length;
      const card = document.createElement('div');
      card.className = 'subject-card ' + subj.colorClass;
      card.onclick = () => this.goSubjectById(subj.id);
      card.innerHTML = `
        <div class="subject-code">${subj.code}</div>
        <div class="subject-name">${subj.name}</div>
        ${weakCount > 0 ? `<div class="weak-badge">⚠️ ${weakCount} 薄弱</div>` : ''}
        <div class="subject-stats">${Object.keys(subj.topics).length} 个章节</div>
      `;
      grid.appendChild(card);
    });
  },

  goHome() { this.renderHome(); this.showView('home'); },

  // ---- SUBJECT ----
  goSubjectById(subjectId) {
    this.currentSubjectId = subjectId;
    this.renderSubject();
    this.showView('subject');
  },

  goSubject() { this.renderSubject(); this.showView('subject'); },

  renderSubject() {
    const subj = SUBJECTS[this.currentSubjectId];
    document.getElementById('subject-title').textContent = subj.code + ' ' + subj.name;
    const list = document.getElementById('topic-list');
    list.innerHTML = '';
    const weakTopics = [];

    Object.entries(subj.topics).forEach(([topicId, topic]) => {
      const score = Progress.getWeightedScore(this.currentSubjectId, topicId);
      const stat = Progress.getTopicStat(this.currentSubjectId, topicId);
      const isWeak = Progress.isWeak(this.currentSubjectId, topicId);
      if (isWeak) weakTopics.push({ topicId, topic });

      const item = document.createElement('div');
      item.className = 'topic-item' + (isWeak ? ' weak' : '');
      item.onclick = () => this.startTopic(topicId);
      let scoreHtml = score !== null ? `<div class="topic-score ${score >= 65 ? 'good' : 'weak'}">${score}%</div>` : '';
      item.innerHTML = `
        <div>
          <div class="topic-name">${topic.name}</div>
          <div class="topic-meta">${topic.questions.length} 题${stat ? ' · 已练 ' + stat.attempts + ' 次' : ''}</div>
        </div>${scoreHtml}`;
      list.appendChild(item);
    });

    const weakSection = document.getElementById('weak-section');
    if (weakTopics.length > 0) {
      weakSection.style.display = 'block';
      document.getElementById('weak-list').innerHTML = weakTopics.map(({ topic }) =>
        `<div class="topic-item weak"><div class="topic-name">⚠️ ${topic.name}</div></div>`).join('');
    } else {
      weakSection.style.display = 'none';
    }
  },

  // ---- QUIZ ----
  startTopic(topicId) {
    this.currentTopicId = topicId;
    this.isWeakMode = false;
    const topic = SUBJECTS[this.currentSubjectId].topics[topicId];
    const qs = [...topic.questions];
    for (let i = qs.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [qs[i],qs[j]]=[qs[j],qs[i]]; }
    this.startQuiz(qs, topic.name);
  },

  startWeakPractice() {
    this.isWeakMode = true;
    const qs = this.currentSubjectId ? Progress.buildWeakSet(this.currentSubjectId) : Progress.buildGlobalWeakSet();
    if (qs.length === 0) { alert('暂无薄弱知识点！继续练习后系统会自动识别。'); return; }
    this.startQuiz(qs, '薄弱点强化练习');
  },

  startQuiz(questions, title) {
    this.currentQuestions = questions;
    this.currentIndex = 0;
    this.sessionResults = [];
    document.getElementById('quiz-title').textContent = title;
    this.renderQuestion();
    this.showView('quiz');
  },

  renderQuestion() {
    const q = this.currentQuestions[this.currentIndex];
    const total = this.currentQuestions.length;
    document.getElementById('quiz-progress').textContent = `${this.currentIndex+1} / ${total}`;
    document.getElementById('progress-bar').style.width = ((this.currentIndex / total) * 100) + '%';
    document.getElementById('q-difficulty').textContent = q.difficulty;
    document.getElementById('q-marks').textContent = q.marks + ' 分';
    document.getElementById('question-text').textContent = q.text;
    document.getElementById('explanation').style.display = 'none';
    document.getElementById('btn-next').style.display = 'none';

    const optionsArea = document.getElementById('options-area');
    const shortArea = document.getElementById('short-answer-area');

    if (q.type === 'mcq') {
      shortArea.style.display = 'none';
      optionsArea.innerHTML = '';
      q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'option';
        btn.textContent = String.fromCharCode(65+i) + '. ' + opt;
        btn.onclick = () => this.selectOption(i, btn);
        optionsArea.appendChild(btn);
      });
    } else {
      optionsArea.innerHTML = '';
      shortArea.style.display = 'block';
      document.getElementById('ref-answer').textContent = '参考答案：\n' + q.answer;
      document.querySelectorAll('.self-eval .btn').forEach(b => b.disabled = false);
    }
  },

  selectOption(idx, btn) {
    const q = this.currentQuestions[this.currentIndex];
    document.querySelectorAll('.option').forEach(b => { b.classList.add('disabled'); b.onclick = null; });
    const correct = idx === q.answer;
    btn.classList.add(correct ? 'correct' : 'wrong');
    if (!correct) document.querySelectorAll('.option')[q.answer].classList.add('correct');
    this.recordResult(q, correct);
    this.showExplanation(q.explanation);
    document.getElementById('btn-next').style.display = 'block';
  },

  selfEval(correct) {
    const q = this.currentQuestions[this.currentIndex];
    document.querySelectorAll('.self-eval .btn').forEach(b => b.disabled = true);
    this.recordResult(q, correct);
    this.showExplanation(q.explanation);
    document.getElementById('btn-next').style.display = 'block';
  },

  showExplanation(text) {
    const el = document.getElementById('explanation');
    el.textContent = '解析：' + text;
    el.style.display = 'block';
  },

  recordResult(q, correct) {
    this.sessionResults.push({ id: q.id, text: q.text, correct, marks: q.marks, type: q.type, topicId: q._topicId || this.currentTopicId });
  },

  nextQuestion() {
    this.currentIndex++;
    if (this.currentIndex >= this.currentQuestions.length) this.finishQuiz();
    else this.renderQuestion();
  },

  confirmQuit() {
    if (confirm('确定要退出练习吗？当前进度不会保存。')) {
      if (this.currentSubjectId) this.goSubject(); else this.goHome();
    }
  },

  finishQuiz() {
    if (!this.isWeakMode && this.currentSubjectId && this.currentTopicId) {
      Progress.recordSession(this.currentSubjectId, this.currentTopicId, this.sessionResults);
    } else if (this.isWeakMode) {
      const byTopic = {};
      this.sessionResults.forEach(r => {
        const tid = r.topicId || this.currentTopicId;
        const sid = r._subjectId || this.currentSubjectId;
        const key = sid + '|' + tid;
        if (!byTopic[key]) byTopic[key] = { sid, tid, results: [] };
        byTopic[key].results.push(r);
      });
      Object.values(byTopic).forEach(({ sid, tid, results }) => {
        if (sid && tid) Progress.recordSession(sid, tid, results);
      });
    }
    this.renderResult();
    this.showView('result');
  },

  renderResult() {
    const results = this.sessionResults;
    const totalMarks = results.reduce((s, r) => s + r.marks, 0);
    const earned = results.reduce((s, r) => s + (r.correct ? r.marks : 0), 0);
    const pct = totalMarks > 0 ? Math.round(earned / totalMarks * 100) : 0;
    const correct = results.filter(r => r.correct).length;

    const circle = document.getElementById('score-circle');
    circle.textContent = pct + '%';
    circle.className = 'score-circle ' + (pct >= 80 ? 'excellent' : pct >= 65 ? 'good' : 'weak');
    document.getElementById('score-detail').innerHTML =
      `答对 ${correct} / ${results.length} 题<br>得分 ${earned} / ${totalMarks} 分<br>` +
      (pct >= 80 ? '优秀！继续保持 🎉' : pct >= 65 ? '良好，还有提升空间' : '需要加强练习 💪');

    document.getElementById('result-breakdown').innerHTML = results.map(r =>
      `<div class="result-item">
        <span class="ri-status">${r.correct ? '✓' : '✗'}</span>
        <span class="ri-text">${r.text.substring(0,60)}${r.text.length>60?'…':''}</span>
        <span class="ri-marks">${r.marks}分</span>
      </div>`).join('');
  },

  retryTopic() {
    if (this.isWeakMode) this.startWeakPractice();
    else this.startTopic(this.currentTopicId);
  },

  // ---- WEAK OVERVIEW ----
  goWeakOverview() {
    const container = document.getElementById('weak-overview-content');
    container.innerHTML = '';
    let hasAny = false;
    Object.values(SUBJECTS).forEach(subj => {
      const weakTopics = Object.entries(subj.topics).filter(([tid]) => Progress.isWeak(subj.id, tid));
      if (weakTopics.length === 0) return;
      hasAny = true;
      const block = document.createElement('div');
      block.className = 'weak-subject-block';
      block.innerHTML = `<div class="weak-subject-title ${subj.colorClass}">${subj.code} ${subj.name}</div>`;
      weakTopics.forEach(([tid, topic]) => {
        const score = Progress.getWeightedScore(subj.id, tid);
        const item = document.createElement('div');
        item.className = 'topic-item weak';
        item.onclick = () => { this.currentSubjectId = subj.id; this.startTopic(tid); };
        item.innerHTML = `<div><div class="topic-name">⚠️ ${topic.name}</div><div class="topic-meta">点击开始练习</div></div><div class="topic-score weak">${score}%</div>`;
        block.appendChild(item);
      });
      container.appendChild(block);
    });
    if (!hasAny) container.innerHTML = '<div class="no-weak">暂无薄弱知识点<br>完成更多练习后系统会自动识别</div>';
    this.showView('weak-overview');
  },

  // ---- LEADERBOARD ----
  async goLeaderboard() {
    this.showView('leaderboard');
    this.switchLeaderboard('total');
  },

  async switchLeaderboard(type) {
    document.querySelectorAll('.lb-tab').forEach(t => t.classList.remove('active'));
    const tabs = ['total','chemistry','math','physics'];
    const idx = tabs.indexOf(type);
    document.querySelectorAll('.lb-tab')[idx]?.classList.add('active');

    const container = document.getElementById('leaderboard-content');
    container.innerHTML = '<div class="lb-loading">加载中...</div>';

    if (!window.FireDB) {
      container.innerHTML = '<div class="no-weak">排行榜需要 Firebase 连接</div>';
      return;
    }

    const data = await FireDB.getLeaderboard(type, 20);
    if (data.length === 0) {
      container.innerHTML = '<div class="no-weak">暂无数据，快去练习吧！</div>';
      return;
    }

    const currentUser = window.Auth && Auth.currentUser ? Auth.currentUser.username : '';
    const medals = ['🥇','🥈','🥉'];
    container.innerHTML = data.map((user, i) => {
      const score = type === 'total' ? user.totalScore : (user.subjectScores?.[type]?.bestPct || 0);
      const isMe = user.username === currentUser;
      return `<div class="lb-item ${isMe ? 'lb-me' : ''}">
        <span class="lb-rank">${medals[i] || (i+1)}</span>
        <span class="lb-name">${user.username}${isMe ? ' (你)' : ''}</span>
        <span class="lb-score">${score}%</span>
      </div>`;
    }).join('');
  },

  clearProgress() {
    if (confirm('确定要重置所有学习进度吗？此操作不可撤销。')) {
      Progress.clear();
      this.renderHome();
      alert('进度已重置');
    }
  }
};

// ============================================================
// INIT (called by firebase-app.js after auth check)
// ============================================================
window.App = App;
window.Progress = Progress;
