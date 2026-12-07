// MPPGCL JE (Mechanical + Non-Tech) Complete Bilingual Syllabus & Character Dialogue Database
// Auto-loaded by index.html for 1000+ Infinite HD Animated Video Reels

window.MPPGCL_SYLLABUS = [
  // ================= UNIT 1: POWER PLANT ENGINEERING =================
  {
    cat: "Power Plant",
    scene: "rankine",
    title: "रैंकिन चक्र, रीहीटिंग और रीजेनरेशन (Rankine Cycle, Reheating & Regeneration)",
    dialogues: [
      { sp: "F", text: "Aarav, thermal power plant mein sirf paani ubalna kaafi nahi—Rankine cycle ke 4 process samjho!" },
      { sp: "M", text: "Haan Ananya, 1-2 Pump, 2-3 Boiler, 3-4 Turbine aur 4-1 Condenser! Reheating se turbine blades erosion se bachte hain." },
      { sp: "F", text: "Bilkul! Regeneration mein bleed steam se feedwater garam karte hain taaki mean temperature of heat addition badhe." },
      { sp: "M", text: "Aur condenser mein bhaap thandi hokar wapas paani ban jati hai—bilkul exam hall se nikalte hi hamare overconfidence ki tarah!" }
    ],
    hi: "Rankine Cycle में 4 मुख्य प्रक्रियाएं हैं: (1-2) Pump में Isentropic Compression, (2-3) Boiler में Constant Pressure Heat Addition, (3-4) Turbine में Isentropic Expansion, तथा (4-1) Condenser में Heat Rejection। Reheating से टरबाइन के अंतिम चरण में भाप का Dryness Fraction (x) बढ़ता है जिससे ब्लेड का क्षरण (Erosion) रुकता है। Regeneration में टरबाइन से थोड़ी भाप निकालकर (Bleeding) Feedwater को पहले ही गर्म किया जाता है जिससे तापीय दक्षता बढ़ती है।",
    en: "Rankine cycle comprises two isentropic and two isobaric processes. Reheating improves exhaust steam quality (dryness fraction), while regeneration raises the mean temperature of heat addition to boost thermal efficiency.",
    formula: "η_thermal = (Wt - Wp) / Qin | Work Ratio = Wnet / Wt (~0.99 in Steam Turbine) | Carnot η = 1 - (T2/T1)",
    dark: "कड़वा सच (Dark Humour): Condenser में भाप ठंडी होकर वापस पानी बन जाती है—बिल्कुल वैसे ही जैसे एग्जाम सेंटर से बाहर निकलते ही हमारा '90+ आएंगे' वाला जोश ठंडा पड़ जाता है।",
    q: "MPPGCL PYQ: क्या Reheating करने से Rankine Cycle की thermal efficiency हमेशा बढ़ती है?",
    a: "उत्तर: नहीं! Efficiency तभी बढ़ती है जब reheat pressure optimum (boiler pressure का 20-25%) हो। बहुत कम दबाव पर reheat करने से efficiency घट सकती है।"
  },
  {
    cat: "Power Plant",
    scene: "boiler",
    title: "बॉयलर प्रकार, माउंटिंग्स और एक्सेसरीज (Boilers, Mountings & Accessories)",
    dialogues: [
      { sp: "M", text: "Ananya, Fire-tube aur Water-tube boiler mein exam ka sabse bada confusion kya hai?" },
      { sp: "F", text: "Simple Aarav! Cochran aur Lancashire Fire-tube hain; Babcock-Wilcox, LaMont aur Benson Water-tube hain." },
      { sp: "M", text: "Aur Benson boiler mein toh Steam Drum hi nahi hota—seedha 221.2 bar supercritical pressure par steam banta hai!" },
      { sp: "F", text: "Benson boiler bina drum ke bhi supercritical pressure jhel leta hai, aur log yahan ek mock test ke pressure mein phat jate hain!" }
    ],
    hi: "Fire-tube Boilers (Cochran, Lancashire, Locomotive) में गर्म गैसें ट्यूब के अंदर और पानी बाहर होता है (कम प्रेशर)। Water-tube Boilers (Babcock-Wilcox, Stirling, LaMont, Benson) में पानी ट्यूब के अंदर बहता है (हाई प्रेशर)। Boiler Mountings (Safety valve, Water level indicator, Fusible plug, Pressure gauge) सुरक्षा के लिए अनिवार्य हैं, जबकि Accessories (Economiser, Air preheater, Superheater) दक्षता बढ़ाती हैं।",
    en: "Benson boiler is a drumless supercritical once-through boiler operating above 221.2 bar. Economiser recovers flue gas waste heat to preheat feedwater.",
    formula: "Critical Point of Water: Pc = 221.2 bar, Tc = 374.15°C | Chimney Draught: H = hw(ρw/ρg)",
    dark: "कड़वा सच: Benson Boiler बिना ड्रम के भी 221 bar का प्रेशर झेल लेता है, और हम बिना रिवीजन किए ही घर वालों के एक ताने से ब्लास्ट हो जाते हैं।",
    q: "Exam Trap: बॉयलर में पानी का स्तर अचानक खतरनाक रूप से कम होने पर कौन-सा डिवाइस भट्ठी की आग बुझाता है?",
    a: "उत्तर: Fusible Plug (यह तांबे और कम गलनांक वाली धातु से बना होता है जो पिघलकर भाप/पानी से आग बुझा देता है)।"
  },
  {
    cat: "Power Plant",
    scene: "turbine",
    title: "स्टीम नोजल और टरबाइन (Steam Nozzles, Impulse vs Reaction Turbine)",
    dialogues: [
      { sp: "F", text: "Aarav, Convergent-Divergent nozzle ke throat par steam ki speed kitni hoti hai?" },
      { sp: "M", text: "Throat par exact sonic velocity (Mach = 1) hoti hai Ananya, aur divergent section mein supersonic ho jati hai!" },
      { sp: "F", text: "Sahi! Aur Impulse turbine mein pressure drop sirf nozzle mein hota hai, jabki Parsons Reaction turbine mein 50-50% hota hai." },
      { sp: "M", text: "Impulse turbine ek hi jhatke mein saara pressure khatam kar deti hai—bilkul padosi ke 'result kab aa raha hai' wale sawaal ki tarah!" }
    ],
    hi: "Impulse Turbine (De-Laval, Curtis) में भाप का पूरा प्रेशर केवल नोजल में गिरता है और moving blades में प्रेशर स्थिर रहता है। Reaction Turbine (Parsons) में fixed और moving दोनों ब्लेड्स में प्रेशर और एन्थैल्पी गिरती है (Degree of Reaction R = 0.5)। रोटर की अत्यधिक गति कम करने के लिए Velocity Compounding (Curtis) या Pressure Compounding (Rateau) की जाती है।",
    en: "In Parsons 50% reaction turbine, enthalpy drop in moving blades equals that in fixed blades (R = 0.5), making fixed and moving blade profiles identical.",
    formula: "Critical Pressure Ratio (Superheated Steam): P2/P1 = 0.546 | Optimum Blade Speed Ratio ρ = cosα / 2",
    dark: "कड़वा सच: Impulse Turbine एक ही झटके में सारा प्रेशर खत्म कर देती है—बिल्कुल रिश्तेदारों के 'बेटा सरकारी नौकरी कब लगेगी?' वाले एक सवाल की तरह।",
    q: "MPPGCL PYQ: Parsons Reaction Turbine में fixed और moving blades का आकार कैसा होता है?",
    a: "उत्तर: बिल्कुल एक जैसा (Identical / Symmetrical), क्योंकि दोनों में बराबर (50-50%) एन्थैल्पी ड्रॉप होता है।"
  },
  {
    cat: "Power Plant",
    scene: "rankine",
    title: "कंडेंसर, कूलिंग टावर और न्यूक्लियर प्लांट (Condensers, Cooling Towers & Nuclear)",
    dialogues: [
      { sp: "M", text: "Ananya, turbine ke exhaust par condenser lagane se power plant ko kya fayda hota hai?" },
      { sp: "F", text: "Condenser vacuum create karta hai Aarav, jisse back pressure girta hai aur turbine ka work output badh jata hai!" },
      { sp: "M", text: "Aur Nuclear plant mein Moderator (Heavy Water ya Graphite) fast neutrons ko slow karta hai." },
      { sp: "F", text: "Control rods (Cadmium/Boron) chain reaction rok leti hain—kaash raat 2 baje Reels rokne ke liye bhi koi control rod hoti!" }
    ],
    hi: "Condenser भाप को संघनित कर वैक्यूम बनाता है जिससे टरबाइन का कार्य बढ़ता है और शुद्ध पानी पुनः बॉयलर में जाता है। Surface Condenser बड़े प्लांट्स में प्रयुक्त होता है। Nuclear Reactor में U-235 ईंधन, D2O/Graphite मॉडरेटर, Cadmium/Boron कंट्रोल रॉड्स और Liquid Sodium (FBR में) कूलेंट होता है।",
    en: "Surface condensers prevent mixing of cooling water and condensate. Control rods absorb excess neutrons to regulate nuclear fission rate.",
    formula: "Vacuum Efficiency = Actual Vacuum / (Barometric Pressure - Abs. Saturation Pressure)",
    dark: "कड़वा सच: Nuclear Reactor में Control Rods चेन रिएक्शन रोक लेती हैं, काश हमारे दिमाग में भी रात 2 बजे Reels स्क्रॉल करने से रोकने वाली कोई Control Rod होती।",
    q: "Direct PYQ: न्यूक्लियर पावर प्लांट में 'Moderator' का मुख्य काम क्या होता है?",
    a: "उत्तर: तेज गति वाले न्यूट्रॉन (Fast Neutrons) की गति को धीमा (Thermal Neutrons में बदलना) करना ताकि विखंडन जारी रहे।"
  },
  {
    cat: "Power Plant",
    scene: "boiler",
    title: "पावर प्लांट इकोनॉमिक्स और लोड फैक्टर (Power Plant Economics & Load Factors)",
    dialogues: [
      { sp: "F", text: "Aarav, MPPGCL ke paper mein Load Factor aur Diversity Factor par har baar numerical aata hai!" },
      { sp: "M", text: "Bilkul! Load Factor = Average Load / Maximum Demand (hamesha 1 se kam hota hai)." },
      { sp: "F", text: "Aur Diversity Factor = Sum of individual max demands / Max demand on station (hamesha 1 se zyada hota hai)!" },
      { sp: "M", text: "Diversity factor jitna zyada hoga, bijli banane ki cost utni sasti padegi—bas syllabus ki diversity zyada ho toh dimag mehenga padta hai!" }
    ],
    hi: "Load Factor = Average Load / Maximum Demand (< 1)। Plant Capacity Factor = Average Load / Rated Plant Capacity। Diversity Factor = विभिन्न उपभोक्ताओं की अधिकतम मांगों का योग / पावर स्टेशन पर एक साथ अधिकतम मांग (> 1)। उच्च Load Factor और उच्च Diversity Factor होने पर प्रति यूनिट बिजली उत्पादन लागत कम आती है।",
    en: "Load factor is always less than unity, whereas Diversity factor is always greater than unity. Higher diversity factor reduces capital cost per kW.",
    formula: "Load Factor = (Units Generated in T hrs) / (Max Demand × T) | Diversity Factor > 1",
    dark: "कड़वा सच: Power Plant ka Load Factor 1 ke paas ho toh paisa bachta hai, aur student ka stress factor 1 ke paas ho toh neend ud jati hai।",
    q: "MPPGCL PYQ: इनमें से किस कारक (Factor) का मान हमेशा इकाई (1) से अधिक होता है?",
    a: "उत्तर: Diversity Factor (क्योंकि सभी उपभोक्ता एक ही समय पर अपनी अधिकतम बिजली खपत नहीं करते)।"
  },

  // ================= UNIT 2: THERMODYNAMICS, IC ENGINES, RAC & HEAT TRANSFER =================
  {
    cat: "Thermo & RAC",
    scene: "piston",
    title: "ऊष्मागतिकी के नियम और एन्ट्रॉपी (Laws of Thermodynamics & Entropy)",
    dialogues: [
      { sp: "M", text: "Ananya, First Law energy conservation batata hai, par kya koi heat engine 100% heat ko work mein badal sakta hai?" },
      { sp: "F", text: "Kabhi nahi Aarav! Kelvin-Planck statement kehta hai ki sink mein kuch heat reject karni hi padegi." },
      { sp: "M", text: "Aur Second Law se humein Entropy milti hai—reversible adiabatic (isentropic) process mein dS = 0 rehta hai." },
      { sp: "F", text: "Brahmand ki entropy aur hamare room ka kachra dono naturally sirf badhte hain—kabhi khud se kam nahi hote!" }
    ],
    hi: "Zeroth Law तापमान मापन का आधार है। First Law (δQ = dU + δW) ऊर्जा संरक्षण बताता है; Steady Flow Energy Equation (SFEE) खुले तंत्रों पर लागू होती है। Second Law से Entropy (S) की अवधारणा आती है जो अव्यवस्था (Randomness) का माप है। ब्रह्मांड की एन्ट्रॉपी सदैव बढ़ती है (dS_universe ≥ 0)।",
    en: "Entropy is a point function and extensive property. For any reversible adiabatic process, entropy remains constant (Isentropic).",
    formula: "δQ = dU + δW | dS ≥ δQ/T | Clapeyron Eq: dP/dT = h_fg / (T · v_fg)",
    dark: "कड़वा सच: ब्रह्मांड की Entropy और हमारे कमरे में फैली किताबों का कचरा—दोनों प्राकृतिक रूप से सिर्फ बढ़ते हैं, कभी खुद से व्यवस्थित नहीं होते।",
    q: "Tricky PYQ: यदि किसी बंद सिस्टम की एन्ट्रॉपी घट रही है (जैसे पानी से बर्फ बनना), तो क्या Second Law गलत साबित हुआ?",
    a: "उत्तर: नहीं! सिस्टम की एन्ट्रॉपी घट सकती है, बशर्ते परिवेश (Surrounding) की एन्ट्रॉपी इतनी बढ़ जाए कि कुल (System + Surrounding) ≥ 0 रहे।"
  },
  {
    cat: "Thermo & RAC",
    scene: "piston",
    title: "ऑटो, डीजल, ड्यूल और ब्रेटन चक्र (Otto, Diesel, Dual & Brayton Cycles)",
    dialogues: [
      { sp: "F", text: "Aarav, Otto, Diesel aur Dual cycle mein sabse zyada efficiency kiski hoti hai?" },
      { sp: "M", text: "Wait Ananya! Agar Compression Ratio (r) same hai toh η_Otto > η_Dual > η_Diesel." },
      { sp: "F", text: "Lekin agar Peak Pressure aur Heat Input same ho toh ulta ho jata hai: η_Diesel > η_Dual > η_Otto!" },
      { sp: "M", text: "Yeh ek line na padhne ki galti har saal 10,000 ladkon ko merit list se bahar phenkti hai!" }
    ],
    hi: "समान Compression Ratio (r) और समान Heat Input के लिए: η_Otto > η_Dual > η_Diesel। समान अधिकतम दबाव (Peak Pressure) और समान Heat Input के लिए: η_Diesel > η_Dual > η_Otto। Petrol इंजन (SI) में Compression Ratio 6–10 तथा Diesel इंजन (CI) में 14–22 होता है। Gas Turbine Brayton Cycle पर कार्य करता है।",
    en: "For identical compression ratio and heat input, Otto cycle achieves highest thermal efficiency. Diesel cycle adds heat at constant pressure.",
    formula: "η_Otto = 1 - 1/r^(γ-1) | η_Brayton = 1 - 1/(rp)^((γ-1)/γ)",
    dark: "कड़वा सच: एग्जाम में 'Same Compression Ratio' लिखा है या 'Same Peak Pressure'—यह दो शब्द न पढ़ने की जल्दबाजी हर साल हजारों aspirants को बाहर करती है।",
    q: "MPPGCL Question: Petrol Engine में Octane Number और Diesel Engine में Cetane Number क्या दर्शाते हैं?",
    a: "उत्तर: Octane Number पेट्रोल की Anti-knocking क्षमता बताता है, जबकि Cetane Number डीजल की तेज Ignition गुणवत्ता बताता है।"
  },
  {
    cat: "Thermo & RAC",
    scene: "rac",
    title: "रेफ्रिजरेशन, COP और साइक्रोमेट्री (VCRS, COP & Psychrometry)",
    dialogues: [
      { sp: "M", text: "Ananya, Heat Pump aur Refrigerator ke COP mein kya seedha rishta hota hai?" },
      { sp: "F", text: "COP_HeatPump = COP_Refrigerator + 1! Matlab Heat pump ka COP hamesha 1 zyada hota hai." },
      { sp: "M", text: "Aur VCRS mein Expansion Valve (Capillary tube) mein throttling hoti hai jahan Enthalpy constant rehti hai (h1 = h2)!" },
      { sp: "F", text: "AC kamre ki garmi bahar phenk kar thandak rakhta hai, kaash zindagi ki tension bahar phenkne wala bhi koi expansion valve hota!" }
    ],
    hi: "Vapour Compression Refrigeration System (VCRS) में 4 भाग हैं: Compressor (Isentropic), Condenser (Isobaric), Expansion Valve (Isenthalpic Throttling, h1 = h2) और Evaporator। 1 Ton of Refrigeration (TR) = 3.517 kW (210 kJ/min)। 100% सापेक्ष आर्द्रता (RH) पर DBT = WBT = Dew Point Temperature बराबर होते हैं।",
    en: "COP_HP = COP_Ref + 1. Throttling in expansion valve is an irreversible constant enthalpy process where entropy increases.",
    formula: "1 TR = 3.517 kW = 210 kJ/min | COP_Carnot = TL / (TH - TL)",
    dark: "कड़वा सच: AC कमरे की गर्मी बाहर फेंक कर अंदर ठंडक रखता है, और हमारी जिंदगी की टेंशन बाहर फेंकने के लिए कोई Expansion Valve बना ही नहीं।",
    q: "Direct PYQ: VCRS साइकिल में थ्रॉटलिंग (Expansion Valve) के दौरान कौन-सी प्रॉपर्टी स्थिर (Constant) रहती है?",
    a: "उत्तर: Enthalpy (h = Constant), जबकि Entropy बढ़ती है और Pressure/Temperature तेजी से गिरता है।"
  },
  {
    cat: "Thermo & RAC",
    scene: "boiler",
    title: "ऊष्मा स्थानांतरण (Heat Transfer: Conduction, Convection & Radiation)",
    dialogues: [
      { sp: "F", text: "Aarav, agar kisi patle taar par insulation ki motai badhate jayein toh heat loss ghatega ya badhega?" },
      { sp: "M", text: "Critical radius (rc = k/h) tak insulation badhane par heat loss ulta badh jata hai Ananya!" },
      { sp: "F", text: "Bilkul! Aur Radiation mein emissive power absolute temperature ki fourth power (T⁴) ke proportional hoti hai." },
      { sp: "M", text: "Patle taar par zyada insulation chadhao toh heat loss badhta hai, aur exam se 1 raat pehle 10 nayi kitab kholo toh dimag hang hota hai!" }
    ],
    hi: "Conduction ठोसों में Fourier's Law (Q = -kA dT/dx) से होता है। Cylinder के लिए Critical Radius of Insulation rc = k/h और Sphere के लिए rc = 2k/h होती है। Counter-flow Heat Exchanger की दक्षता Parallel-flow से अधिक होती है। Black Body के लिए Emissivity ε = 1 और Absorptivity α = 1 होती है।",
    en: "Adding insulation below critical radius (rc = k/h for cylinder) increases heat transfer due to larger convective surface area.",
    formula: "Conduction: Q = -kA(dT/dx) | Radiation: E = σ·A·T⁴ (σ = 5.67 × 10⁻⁸ W/m²K⁴)",
    dark: "कड़वा सच: पतले तार पर ज्यादा मोटा इंसुलेशन चढ़ाने पर भी हीट लॉस बढ़ जाता है—बिल्कुल वैसे ही जैसे एग्जाम से एक रात पहले 10 नई किताबें खोलने पर दिमाग हैंग हो जाता है।",
    q: "Exam Favorite: एक गोले (Sphere) के लिए Critical Radius of Insulation का सूत्र क्या होता है?",
    a: "उत्तर: rc = 2k / h (जबकि बेलन/Cylinder के लिए rc = k / h होता है)।"
  },

  // ================= UNIT 3: FLUID MECHANICS & HYDRAULIC MACHINES =================
  {
    cat: "Fluid & Hydro",
    scene: "fluid",
    title: "द्रव गुणधर्म और पास्कल नियम (Viscosity, Surface Tension & Buoyancy)",
    dialogues: [
      { sp: "M", text: "Ananya, temperature badhane par paani (liquid) aur hawa (gas) ki viscosity par kya asar padta hai?" },
      { sp: "F", text: "Liquid ki viscosity ghatti hai cohesive force kam hone se, jabki Gas ki viscosity badhti hai molecular collision se!" },
      { sp: "M", text: "Aur floating body stable tabhi rehti hai jab Metacentre (M) Centre of Gravity (G) ke upar ho!" },
      { sp: "F", text: "Yeh liquid vs gas viscosity ka ek line yaad na rakhne wale har saal 1 number muft mein daan karke aate hain!" }
    ],
    hi: "Newton's Law of Viscosity: τ = μ(du/dy)। तापमान बढ़ने पर द्रव की श्यानता घटती है और गैस की बढ़ती है। पानी की बूंद Surface Tension (σ) के कारण गोल होती है। किसी तैरती हुई वस्तु (Floating Body) के स्थिर संतुलन के लिए Metacentre (M), Centre of Gravity (G) के ऊपर होना चाहिए (GM > 0)।",
    en: "Kinematic viscosity ν = μ/ρ (1 Stoke = 10⁻⁴ m²/s). For stable equilibrium of a floating body, metacentric height GM must be positive.",
    formula: "τ = μ(du/dy) | 1 Poise = 0.1 N·s/m² | Capillary Rise h = 4σ·cosθ / (ρ·g·d)",
    dark: "कड़वा सच: तापमान बढ़ने पर Liquid की viscosity कम हो जाती है और Gas की बढ़ जाती है—यह एक लाइन याद न रखने वाले हर साल 1 नंबर फ्री में दान करके आते हैं।",
    q: "MPPGCL PYQ: क्लीन ग्लास ट्यूब में पारे (Mercury) का स्तर नीचे क्यों झुक जाता है (Capillary Depression)?",
    a: "उत्तर: क्योंकि पारे के अणुओं के बीच Cohesion बल, कांच और पारे के बीच Adhesion बल से अधिक होता है (Contact angle θ ≈ 128°)।"
  },
  {
    cat: "Fluid & Hydro",
    scene: "fluid",
    title: "बर्नौली प्रमेय, वेंचुरीमीटर और पाइप प्रवाह (Bernoulli, Venturimeter & Pipe Flow)",
    dialogues: [
      { sp: "F", text: "Aarav, Venturimeter ke throat mein jab area kam hota hai toh velocity aur pressure par kya asar padta hai?" },
      { sp: "M", text: "Velocity badh jati hai aur pressure tezi se gir jata hai Ananya—yahi Bernoulli theorem hai!" },
      { sp: "F", text: "Aur Venturimeter ka Cd 0.95 se 0.98 hota hai, jabki Orificemeter ka sirf 0.62 se 0.65!" },
      { sp: "M", text: "Exam ke aakhiri 7 din mein hamare syllabus revision ki speed bhi venturimeter ke throat jaisi 5x ho jati hai!" }
    ],
    hi: "Bernoulli's Equation ऊर्जा संरक्षण पर आधारित है (Inviscid, Incompressible, Steady, Irrotational flow के लिए)। Venturimeter का Divergent Cone लंबा बनाया जाता है ताकि Flow Separation न हो। पाइप में Re < 2000 होने पर Laminar Flow (f = 64/Re) और Re > 4000 होने पर Turbulent Flow होता है।",
    en: "Bernoulli's Eq: P/ρg + V²/2g + Z = Constant. In laminar pipe flow, maximum velocity at centerline equals twice the average velocity.",
    formula: "Re = ρVD/μ | Head Loss hf = (4·f·L·V²) / (2·g·d) | V_max = 2 · V_avg (Laminar)",
    dark: "कड़वा सच: पाइप का क्षेत्रफल कम होते ही वेग बढ़ जाता है, और परीक्षा के आखिरी 7 दिनों में हमारे सिलेबस रिवीजन की रफ्तार भी वेंचुरीमीटर के गले जैसी हो जाती है।",
    q: "Direct PYQ: Pitot Tube का उपयोग किस राशि को मापने के लिए किया जाता है?",
    a: "उत्तर: किसी बिंदु पर द्रव का प्रवाह वेग (Local Velocity of Flow) मापने के लिए (Stagnation pressure सिद्धांत पर)।"
  },
  {
    cat: "Fluid & Hydro",
    scene: "hydro",
    title: "हाइड्रोलिक टरबाइन और सेंट्रीफ्यूगल पंप (Pelton, Francis, Kaplan & Pumps)",
    dialogues: [
      { sp: "M", text: "Ananya, High Head (>250m) aur Low Discharge ke liye kaunsi turbine best hai?" },
      { sp: "F", text: "Pelton Wheel! Medium head ke liye Francis (Mixed flow), aur Low head (<30m) ke liye Kaplan (Axial flow)!" },
      { sp: "M", text: "Aur Centrifugal pump mein Cavitation rokne ke liye NPSH_available > NPSH_required hona chahiye." },
      { sp: "F", text: "Bina Priming kiye pump chalana waise hi hai jaise bina revision ke exam dena—sirf hawa chalti hai, output zero!" }
    ],
    hi: "Pelton एक Tangential Flow Impulse Turbine है; Francis और Kaplan Reaction Turbines हैं जिनमें निकास पर Draft Tube लगती है। Specific Speed Ns = N√P / H^(5/4) (Pelton: 10–35, Francis: 60–300, Kaplan: 300–1000)। Centrifugal Pump स्टार्ट करते समय Delivery Valve बंद रखा जाता है।",
    en: "Draft tube is used only in reaction turbines (Francis & Kaplan) to recover kinetic energy into pressure head.",
    formula: "Turbine Ns = N√P / H^(5/4) | Pump Ns = N√Q / H^(3/4) | Cavitation: NPSH_avail > NPSH_req",
    dark: "कड़वा सच: बिना Priming किए Centrifugal Pump चलाना बिल्कुल वैसा ही है जैसे बिना रिवीजन किए एग्जाम हॉल में बैठना—आवाज खूब होगी पर आउटपुट जीरो निकलेगा।",
    q: "MPPGCL Question: किस टरबाइन के रनर ब्लेड्स को लोड के अनुसार घुमाया (Adjustable Blades) जा सकता है?",
    a: "उत्तर: Kaplan Turbine (इसीलिए यह पार्ट-लोड पर भी बहुत अच्छी दक्षता देता है)।"
  },

  // ================= UNIT 4: STRENGTH OF MATERIALS (SOM) =================
  {
    cat: "SOM",
    scene: "som",
    title: "प्रतिबल-विकृति और प्रत्यास्थता गुणांक (Stress-Strain & Elastic Constants)",
    dialogues: [
      { sp: "F", text: "Aarav, Mild steel ke tensile test mein kaunsa fracture banta hai?" },
      { sp: "M", text: "Cup-and-Cone fracture Ananya! Kyunki ductile material shear mein fail hota hai." },
      { sp: "F", text: "Aur E, G, K aur μ mein se sirf 2 elastic constants independent hote hain—formulas yaad hain na?" },
      { sp: "M", text: "Mild steel bhi ek limit ke baad yield hokar toot jata hai, aur ghar wale sochte hain pressure badhane se ladka heera banega!" }
    ],
    hi: "Hooke's Law Proportionality Limit तक मान्य है। Ductile धातुओं (Mild Steel) में स्पष्ट Yield Point और Cup-and-Cone फ्रैक्चर दिखता है। Poisson's Ratio (μ) धातुओं के लिए 0.25–0.33, कॉर्क के लिए 0 और रबर के लिए 0.5 होता है। चार Elastic Constants (E, G, K, μ) में केवल 2 स्वतंत्र होते हैं।",
    en: "For an isotropic material, E = 2G(1 + μ) = 3K(1 - 2μ). Thermal stress develops only when thermal expansion is constrained.",
    formula: "E = 2G(1 + μ) = 3K(1 - 2μ) | Thermal Stress σ_th = E · α · ΔT",
    dark: "कड़वा सच: Mild Steel भी एक हद के बाद Yield करके टूट जाता है, और घर वाले सोचते हैं कि इंजीनियरिंग छात्र के ऊपर प्रेशर बढ़ाने से वह हीरा बन जाएगा।",
    q: "Direct PYQ: यदि किसी रॉड को दोनों सिरों से स्वतंत्र (Free to expand) रखकर गर्म किया जाए, तो उसमें कितना Thermal Stress उत्पन्न होगा?",
    a: "उत्तर: शून्य (Zero)! Thermal Stress तभी पैदा होता है जब विस्तार (Expansion) को रोका जाए।"
  },
  {
    cat: "SOM",
    scene: "som",
    title: "SFD-BMD, टॉर्शन और कॉलम बकलिंग (SFD, BMD, Torsion & Euler Columns)",
    dialogues: [
      { sp: "M", text: "Ananya, beam mein jahan Shear Force sign badalta hai wahan Bending Moment kaisa hota hai?" },
      { sp: "F", text: "Wahan Bending Moment Maximum hota hai Aarav! Aur jahan BM zero hota hai use Point of Contraflexure kehte hain." },
      { sp: "M", text: "Aur Euler buckling mein ek end Fixed aur doosra Free ho toh Effective Length Le = 2L ho jati hai!" },
      { sp: "F", text: "Matlab column ki taqat 1/4th reh jati hai—bilkul bina backup plan ke sirf ek exam ke bharose baithne jaisa!" }
    ],
    hi: "dM/dx = V (Shear Force) और dV/dx = -w (Load intensity)। Simply Supported Beam के केंद्र पर बिंदु भार W होने पर अधिकतम BMD = WL/4 तथा UDL होने पर wL²/8 होता है। Hollow Shaft समान वजन के Solid Shaft से अधिक मजबूत होता है। Euler Buckling Load Pe = π²EI / Le²।",
    en: "Point of contraflexure occurs in overhanging beams where bending moment changes sign. For fixed-free column, effective length Le = 2L.",
    formula: "M/I = σ/y = E/R | Cantilever Point Load δ = PL³/3EI | Euler Load Pe = π²EI / Le²",
    dark: "कड़वा सच: एक सिरा Fixed और दूसरा हवा में लटका (Free) हो तो कॉलम की ताकत 1/4th रह जाती है—बिल्कुल बिना बैकअप प्लान के सिर्फ एक एग्जाम के भरोसे बैठने जैसा।",
    q: "MPPGCL PYQ: Simply Supported Beam पर पूरे स्पैन में UDL (w प्रति इकाई लंबाई) लगा है, तो अधिकतम Bending Moment कितना होगा?",
    a: "उत्तर: wL² / 8 (केंद्र पर)।"
  },

  // ================= UNIT 5: THEORY OF MACHINES (TOM) & MACHINE DESIGN (DOM) =================
  {
    cat: "TOM & DOM",
    scene: "tom",
    title: "फ्लाईव्हील बनाम गवर्नर और मैकेनिज्म (Flywheel vs Governor & Inversions)",
    dialogues: [
      { sp: "F", text: "Aarav, Flywheel aur Governor dono speed control karte hain, toh dono mein farq kya hai?" },
      { sp: "M", text: "Flywheel ek cycle ke andar energy store/release karta hai—fuel se koi matlab nahi! Governor load badalne par fuel control karta hai." },
      { sp: "F", text: "Shabaash! Aur Shaper machine mein Crank & Slotted Lever Quick Return Mechanism use hota hai." },
      { sp: "M", text: "Flywheel ek din ke mood swings sambhal leta hai, par zindagi ka load badhe toh sirf Governor hi bachata hai!" }
    ],
    hi: "Flywheel (TOM Unit 3) एक ही चक्र के अंदर ऊर्जा के उतार-चढ़ाव को नियंत्रित करता है। Governor लोड परिवर्तन के अनुसार ईंधन आपूर्ति नियंत्रित कर औसत गति बनाए रखता है। Kutzbach समीकरण F = 3(n-1) - 2j - h से डिग्री ऑफ फ्रीडम निकालते हैं। Isochronous Governor की Sensitiveness अनंत (∞) होती है।",
    en: "Flywheel regulates cyclic speed fluctuations; Governor regulates mean speed over a period by controlling fuel supply.",
    formula: "ΔE = I · ω² · Cs | Watt Governor Height h = 895 / N² (meters) | F = 3(n-1) - 2j - h",
    dark: "कड़वा सच: Flywheel एक दिन के मूड स्विंग्स संभाल लेता है, लेकिन जब जिंदगी का लोड अचानक बढ़ता है तब सिर्फ Governor (सही रणनीति) ही बचा सकता है।",
    q: "Exam Trap: यदि इंजन पर लोड बिल्कुल स्थिर (Constant) रहे, तो क्या Governor काम करेगा?",
    a: "उत्तर: नहीं! स्थिर लोड पर गवर्नर की स्लीव नहीं हिलती, लेकिन Flywheel हर चक्र में फिर भी ऊर्जा संतुलन करता रहेगा।"
  },
  {
    cat: "TOM & DOM",
    scene: "tom",
    title: "गियर्स, बेयरिंग, क्लच और पावर स्क्रू (Gears, Bearings, Clutches & DOM)",
    dialogues: [
      { sp: "M", text: "Ananya, do gears ke smoothly mesh karne ke liye kaunsi cheez 100% same honi chahiye?" },
      { sp: "F", text: "Module (m = D/T) aur Pressure Angle (20°)! Aur pinion ke teeth 18 se kam hon toh Interference hota hai." },
      { sp: "M", text: "Aur Friction Clutch design karte waqt Uniform Wear Theory use karte hain kyunki woh safe (conservative) torque deti hai." },
      { sp: "F", text: "Do gears tabhi saath chalte hain jab unka Module match kare—bilkul do doston ki tarah jinka syllabus aur tension same ho!" }
    ],
    hi: "Involute Gears में केंद्र दूरी थोड़ा बदलने पर भी वेग अनुपात नहीं बदलता। Ball Bearing (Point contact) हल्के लोड/तेज गति के लिए और Roller Bearing (Line contact) भारी लोड के लिए है। Power Screw में Self-locking के लिए घर्षण कोण (φ) हेलिक्स कोण (α) से बड़ा होना चाहिए (φ ≥ α)।",
    en: "Involute gear profile maintains constant pressure angle. Uniform wear theory is preferred for designing worn-out friction clutches.",
    formula: "Module m = D/T | Bearing Life L10 = (C/P)^p × 10⁶ rev (p=3 Ball, 10/3 Roller) | Self-locking: φ ≥ α",
    dark: "कड़वा सच: दो गियर्स तभी साथ चलते हैं जब उनका Module मैच करे—बिल्कुल दो दोस्तों की तरह जिनका सिलेबस और टेंशन लेवल एक जैसा हो।",
    q: "MPPGCL PYQ: घर्षण क्लच (Friction Clutch) की डिजाइनिंग में कौन-सी थ्योरी ज्यादा सुरक्षित (Conservative) मानी जाती है?",
    a: "उत्तर: Uniform Wear Theory (क्योंकि इससे गणना किया गया टॉर्क कम आता है, इसलिए क्लच फिसलने का खतरा नहीं रहता)।"
  },

  // ================= UNIT 6: PRODUCTION ENGINEERING & METROLOGY =================
  {
    cat: "Production",
    scene: "production",
    title: "कास्टिंग, वेल्डिंग और मेटल फॉर्मिंग (Casting, Welding & Metal Forming)",
    dialogues: [
      { sp: "F", text: "Aarav, Casting mein molten metal thanda hokar sikudta hai toh cavity kaun bharta hai?" },
      { sp: "M", text: "Riser Ananya! Aur Chvorinov's rule ke hisaab se solidification time (V/A)² ke proportional hota hai." },
      { sp: "F", text: "Aur TIG welding mein non-consumable Tungsten electrode aur Argon inert gas use hoti hai." },
      { sp: "M", text: "Kaash hamari marksheet ke khali number bharne ke liye bhi kahin ek Riser laga hota!" }
    ],
    hi: "Pattern पर Shrinkage, Draft (Taper) और Machining Allowance दिए जाते हैं। Riser तरल धातु का भंडार है जो ठोस होने पर सिकुड़न की पूर्ति करता है। Gas Welding में Neutral Flame (1:1) स्टील के लिए, Carburizing हाई-कार्बन स्टील के लिए, और Oxidizing पीतल के लिए है। Recrystallization तापमान से ऊपर कार्य करना Hot Working है।",
    en: "Chvorinov's rule: ts = k(V/A)². Brazing uses filler melting above 450°C; Soldering uses filler melting below 450°C.",
    formula: "Solidification Time ts = k·(V/A)² | Resistance Welding Heat H = I² · R · t",
    dark: "कड़वा सच: Riser का काम कास्टिंग में खाली जगह (Shrinkage Cavity) भरना होता है, काश हमारी मार्कशीट के खाली नंबर भरने के लिए भी कोई Riser लगा होता।",
    q: "Direct PYQ: ढलाई (Casting) में 'Chaplets' का उपयोग किसलिए किया जाता है?",
    a: "उत्तर: मोल्ड कैविटी के अंदर Core को सहारा देने (Support करने) के लिए।"
  },
  {
    cat: "Production",
    scene: "metrology",
    title: "मशीनिंग, टूल लाइफ, मेट्रोलॉजी और Fe-C आरेख (Machining, Metrology & Fe-C)",
    dialogues: [
      { sp: "M", text: "Ananya, Taylor's tool life equation V·T^n = C mein agar cutting speed dugni kar dein toh tool life kitni bachegi?" },
      { sp: "F", text: "Bahut tezi se ghat kar lagbhag 1/8th reh jati hai Aarav! Aur Crater wear tool ke rake face par hota hai." },
      { sp: "M", text: "Metrology mein Micrometer ka least count 0.01 mm aur Vernier caliper ka 0.02 mm hota hai." },
      { sp: "F", text: "Raat 3 baje tak Reels dekhne par agle din ki padhai bhi Taylor's tool life ki tarah 1/8th hi bachti hai!" }
    ],
    hi: "Ductile धातुओं की तेज मशीनिंग में Continuous Chips और Cast Iron में Discontinuous Chips बनते हैं। Hole-basis प्रणाली ('H') मानक है। Iron-Carbon आरेख में 0.8% कार्बन पर Eutectoid Steel (Pearlite, 727°C) और 4.3% कार्बन पर Eutectic Cast Iron (Ledeburite, 1147°C) बनता है।",
    en: "Clearance fit: Hole > Shaft. Interference fit: Shaft > Hole. Sine bar measures angles accurately up to 45°.",
    formula: "Taylor Tool Life: V · T^n = C | Least Count = 1 MSD - 1 VSD | Eutectoid Steel = 0.8% C",
    dark: "कड़वा सच: कटिंग स्पीड दोगुनी करने पर टूल की उम्र 1/8 रह जाती है—बिल्कुल रात 3 बजे तक Reels देखने पर अगले दिन की पढ़ाई की क्षमता की तरह।",
    q: "MPPGCL PYQ: Sine Bar किस सिद्धांत पर काम करता है और कितने कोण (Angle) तक सटीक रीडिंग देता है?",
    a: "उत्तर: त्रिकोणमिति (sinθ = h/L) पर काम करता है और 45° तक ही सटीक रहता है।"
  },

  // ================= UNIT 7: NON-TECH (MP GK, POWER STATIONS, SCIENCE & APTITUDE) =================
  {
    cat: "Non-Tech",
    scene: "mpgk",
    title: "MPPGCL पावर प्लांट्स और मध्य प्रदेश ऊर्जा जीके (MP Power Stations & GK)",
    dialogues: [
      { sp: "F", text: "Aarav, MPPGCL ka exam hai toh batao Shri Singaji aur Satpura thermal plant kis jile mein hain?" },
      { sp: "M", text: "Shri Singaji Khandwa mein (2520 MW) aur Satpura Sarni, Betul mein! Amarkantak Chachai (Anuppur) aur Sanjay Gandhi Birsinghpur (Umaria) mein!" },
      { sp: "F", text: "Aur Vindhyachal (Singrauli) NTPC ka hai, MPPGCL ka nahi—yeh trap exam mein zaroor aata hai!" },
      { sp: "M", text: "MPPGCL ka paper dene ja rahe ho aur Singaji-Sarni ka zila bhool gaye toh examiner bhi hasega!" }
    ],
    hi: "MPPGCL प्रमुख थर्मल प्लांट्स: (1) Satpura TPS — Sarni (Betul), (2) Shri Singaji TPS — Dongalia, Khandwa (2520 MW), (3) Amarkantak TPS — Chachai (Anuppur), (4) Sanjay Gandhi TPS — Birsinghpur (Umaria)। MP का पहला थर्मल प्लांट चांदनी (नेपानगर, 1953) था। Rewa Ultra Mega Solar (750 MW, गुढ़) एशिया के विशालतम सोलर पार्कों में है।",
    en: "MPPGCL HQ is at Shakti Bhawan, Rampur, Jabalpur. Indira Sagar Dam (1000 MW) is on Narmada; Bansagar Dam is on Sone river.",
    formula: "MP Urja Vikas Nigam: 1982 | Rewa Solar Park: 750 MW | Singaji TPS: 2520 MW",
    dark: "कड़वा सच: MPPGCL का पेपर देने जा रहे हो और अगर सिंगाजी (खंडवा) और सारनी (बैतूल) के जिले गलत करके आए, तो पेपर बनाने वाला भी हंसेगा।",
    q: "MP GK Trap: मध्य प्रदेश का सबसे बड़ा थर्मल पावर स्टेशन विंध्याचल (सिंगरौली) किस कंपनी के अधीन है?",
    a: "उत्तर: NTPC (National Thermal Power Corporation) के अधीन है—इसे MPPGCL के प्लांट्स से कन्फ्यूज मत करना!"
  },
  {
    cat: "Non-Tech",
    scene: "mpgk",
    title: "सामान्य विज्ञान, गणित और रीजनिंग ट्रिक्स (General Science & Aptitude Traps)",
    dialogues: [
      { sp: "M", text: "Ananya, ek coolie 50 kilo bojh sir par rakh kar platform par chalta hai—physics ke hisaab se kitna work hua?" },
      { sp: "F", text: "Zero Work Aarav! Kyunki bal (gravity) aur visthapan ke beech 90° ka kon (cos90° = 0) banta hai." },
      { sp: "M", text: "Aur ghadi ki suiyan 12 ghante mein 11 baar aur 24 ghante mein 22 baar aapas mein milti hain!" },
      { sp: "F", text: "Coolie ka work zero nikla—bilkul hamare bina syllabus poora kiye 10 ghante library baithne jaisa!" }
    ],
    hi: "Science Traps: (1) Light Year दूरी का मात्रक है। (2) Myopia (निकट दृष्टि दोष) के लिए अवतल (Concave) लेंस और Hypermetropia के लिए उत्तल (Convex) लेंस। (3) ध्वनि निर्वात में नहीं चल सकती। Aptitude: यदि A किसी काम को x दिन में और B y दिन में करे तो दोनों मिलकर xy/(x+y) दिन में करेंगे।",
    en: "Lens Power P = 1/f (in meters, unit Dioptre). Clock hands coincide 11 times in 12 hours and 22 times in 24 hours.",
    formula: "Work W = F·d·cosθ | Clock Angle θ = |30H - 5.5M| | Combined Time = xy/(x+y)",
    dark: "कड़वा सच: कुली सिर पर 50 किलो वजन रखकर प्लेटफॉर्म पर चलता है फिर भी फिजिक्स कहती है Work = 0 है—बिल्कुल हमारे बिना सिलेबस पूरा किए 10 घंटे लाइब्रेरी बैठने जैसा।",
    q: "Non-Tech PYQ: एक घड़ी में 4 बजकर 20 मिनट पर घंटे और मिनट की सुई के बीच कितने डिग्री का कोण बनेगा?",
    a: "उत्तर: θ = |30(4) - 5.5(20)| = |120 - 110| = 10°।"
  }
];
