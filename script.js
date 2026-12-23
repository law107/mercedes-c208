/* Mercedes-Benz CLK-Class (C208) Bilingual Data & Interactive Logic */

const C208_ENGINES = [
  {
    id: "clk200",
    name: "CLK 200",
    family: "i4",
    years: "1997–2000",
    code: "M111.945 · 1,998 cc I4 16V",
    ps: 136,
    kw: 100,
    nm: 190,
    accel: 11.0,
    accelNoteAr: "11.0 ث (يدوي) / 11.5 ث (أوتو)",
    accelNoteEn: "11.0 s (MT) / 11.5 s (AT)",
    topSpeed: 208,
    fuel: "9.4 L/100km",
    weight: 1375,
    transAr: "يدوي 5 سرعات / أوتو 5G-Tronic",
    transEn: "5-speed manual / 5G-Tronic auto",
    volume: 45872,
    volumeApprox: true,
    noteAr: "الفئة الأساسية الاقتصادية ذات التنفس الطبيعي، مثالية للاستخدام اليومي الهادئ.",
    noteEn: "Naturally aspirated entry-level model tuned for calm everyday efficiency."
  },
  {
    id: "clk200k_pre",
    name: "CLK 200 Kompressor",
    family: "i4",
    years: "1997–2000",
    code: "M111.944 · 1,998 cc Supercharged I4",
    ps: 192,
    kw: 141,
    nm: 270,
    accel: 8.4,
    accelNoteAr: "8.4 ث (يدوي) / 9.1 ث (أوتو)",
    accelNoteEn: "8.4 s (MT) / 9.1 s (AT)",
    topSpeed: 233,
    fuel: "9.5 L/100km",
    weight: 1410,
    transAr: "يدوي 5 سرعات / أوتو 5G-Tronic",
    transEn: "5-speed manual / 5G-Tronic auto",
    volume: 40642,
    volumeApprox: false,
    noteAr: "نسخة تصدير خاصة (إيطاليا، اليونان، البرتغال) بقوة تقارب 230K مع سعة 2.0 لتر لتفادي الضرائب.",
    noteEn: "Tax-friendly export variant (Italy, Greece, Portugal) delivering near-230K output under 2.0 L."
  },
  {
    id: "clk200k_fl",
    name: "CLK 200 Kompressor (EVO)",
    family: "i4",
    years: "2000–2002",
    code: "M111.956 · 1,998 cc Supercharged I4",
    ps: 163,
    kw: 120,
    nm: 230,
    accel: 9.1,
    accelNoteAr: "9.1 ث (يدوي 6) / 9.5 ث (أوتو)",
    accelNoteEn: "9.1 s (6MT) / 9.5 s (AT)",
    topSpeed: 223,
    fuel: "9.4 L/100km",
    weight: 1425,
    transAr: "يدوي 6 سرعات / أوتو 5G-Tronic / Sequentronic",
    transEn: "6-speed MT / 5G-Tronic / Sequentronic",
    volume: 40642,
    volumeApprox: false,
    noteAr: "المحرك المحدّث بعد الفيس ليفت مع شاحن توربيني/سوبرتشارجر أكثر كفاءة وناقل حركة يدوي من 6 سرعات.",
    noteEn: "Updated post-facelift EVO engine with cleaner calibration and standard 6-speed manual from mid-2000."
  },
  {
    id: "clk230k",
    name: "CLK 230 Kompressor",
    family: "i4",
    years: "1997–2002",
    code: "M111.975 / .982 · 2,295 cc Supercharged I4",
    ps: 197,
    kw: 145,
    nm: 280,
    accel: 7.9,
    accelNoteAr: "7.9–8.4 ث حسب الجيل وناقل الحركة",
    accelNoteEn: "7.9–8.4 s (193 PS pre / 197 PS EVO)",
    topSpeed: 236,
    fuel: "9.9 L/100km",
    weight: 1450,
    transAr: "يدوي 5/6 سرعات / أوتو 5G-Tronic",
    transEn: "5/6-speed MT / 5G-Tronic auto",
    volume: 52034,
    volumeApprox: false,
    noteAr: "التوازن المثالي بين الأداء الرياضي واقتصادية الصيانة، حقق مبيعات ضخمة في أوروبا.",
    noteEn: "The enthusiast sweet spot: punchy supercharged torque with simpler four-cylinder upkeep."
  },
  {
    id: "clk320",
    name: "CLK 320",
    family: "v6",
    years: "1997–2002",
    code: "M112.940 · 3,199 cc 90° V6 18V",
    ps: 218,
    kw: 160,
    nm: 310,
    accel: 7.4,
    accelNoteAr: "7.4 ث (أوتو 5G-Tronic قياسي)",
    accelNoteEn: "7.4 s (5G-Tronic standard)",
    topSpeed: 240,
    fuel: "10.1 L/100km",
    weight: 1495,
    transAr: "أوتو 5G-Tronic قياسي",
    transEn: "5-speed 5G-Tronic auto standard",
    volume: 68778,
    volumeApprox: false,
    noteAr: "الأكثر مبيعًا في تاريخ الكوبيه C208. سلاسة فائقة واعتمادية عالية بنظام إشعال مزدوج (12 شمعة).",
    noteEn: "The best-selling C208 coupé overall. Effortless refinement with twin-spark 3-valve V6 engineering."
  },
  {
    id: "clk430",
    name: "CLK 430",
    family: "v8",
    years: "1998–2002",
    code: "M113.943 · 4,266 cc 90° V8 24V",
    ps: 279,
    kw: 205,
    nm: 400,
    accel: 6.4,
    accelNoteAr: "6.4 ث (أوتو 5G-Tronic)",
    accelNoteEn: "6.4 s (5G-Tronic auto)",
    topSpeed: 250,
    fuel: "11.4 L/100km",
    weight: 1555,
    transAr: "أوتو 5G-Tronic قياسي",
    transEn: "5-speed 5G-Tronic auto standard",
    volume: 22660,
    volumeApprox: false,
    noteAr: "دخول عالم الثماني أسطوانات بعزم هائل 400 نيوتن·متر وسرعة محددة إلكترونيًا عند 250 كم/س.",
    noteEn: "Effortless Autobahn V8 cruiser offering 400 Nm of torque and an electronically governed 250 km/h."
  },
  {
    id: "clk55",
    name: "CLK 55 AMG",
    family: "v8",
    years: "1999–2002",
    code: "M113.984 · 5,439 cc Hand-Built V8",
    ps: 347,
    kw: 255,
    nm: 510,
    accel: 5.4,
    accelNoteAr: "5.4 ث (أوتو 5G-Tronic معدّل AMG)",
    accelNoteEn: "5.4 s (AMG-calibrated 5G-Tronic)",
    topSpeed: 250,
    fuel: "11.7 L/100km",
    weight: 1620,
    transAr: "أوتو 5G-Tronic مع Touchshift",
    transEn: "5G-Tronic w/ Touchshift (AMG)",
    volume: 3381,
    volumeApprox: false,
    featured: true,
    noteAr: "قمة سلسلة C208. محرك مجمّع يدويًا بعمود مرفق ومكابس مطروقة ونظام تعليق ومكابح AMG خاصة.",
    noteEn: "The flagship C208. Hand-assembled 5.4 L V8 with forged internals and full AMG chassis hardware."
  }
];

const I18N = {
  ar: {
    pageTitle: "مرسيدس-بنز C208 | موسوعة الفئة CLK الكوبيه (1997–2002)",
    brandName: "مرسيدس-بنز",
    navOverview: "نظرة عامة",
    navEngines: "المحركات",
    navCompare: "المقارنة",
    navDimensions: "الأبعاد",
    navFacelift: "الفيس ليفت",
    navAmg: "AMG 55",
    navGallery: "المعرض",
    navGuide: "دليل الشراء",
    heroEyebrow: "الأرشيف الكلاسيكي · بريمن، ألمانيا · 1997–2002",
    heroTitle: "مرسيدس-بنز C208",
    heroSubtitle: "الجيل الأول من فئة CLK كوبيه — تحفة أواخر التسعينيات التي جمعت رشاقة منصة الفئة C (W202) بهيبة المصابيح الرباعية لفئة E (W210)، وتوّجها محرك AMG V8 المجمّع يدويًا.",
    heroCtaPrimary: "استكشف جميع المحركات",
    heroCtaSecondary: "قارن بين الفئات",
    metric1Label: "سنوات إنتاج الكوبيه",
    metric2Label: "نسخة كوبيه مُنتجة في بريمن",
    metric3Label: "قوة CLK 55 AMG القصوى",
    metric4Label: "معامل السحب الهوائي",
    storyEyebrow: "01 · القصة والهندسة",
    storyTitle: "سيارة صنعت فئة جديدة بالكامل",
    storyP1: "بعد عرض النموذج الاختباري <strong>Coupé Concept</strong> في معرض جنيف 1993، أطلقت مرسيدس-بنز السيارة الرسمية <strong>CLK (C208)</strong> في معرض ديترويت الدولي في يناير 1997 لتخلف كوبيه الفئة W124.",
    storyP2: "يكمن سر نجاحها العبقري في الهندسة الذكية: فقد استعارت هيكل وميكانيكا <strong>الفئة C (W202)</strong> خفيفة الوزن والميسورة التكلفة، لكنها ارتدت لغة التصميم الفاخرة ذات المصابيح البيضاوية الرباعية الخاصة بـ <strong>الفئة E (W210)</strong> مع مقصورة تتفوق على الأخيرة في الفخامة.",
    storyP3: "حقق مصنع <strong>بريمن</strong> الألماني نجاحًا استثنائيًا بإنتاج <strong>233,367 نسخة كوبيه</strong> خلال خمس سنوات فقط حتى مايو 2002 — أي بزيادة <strong>65%</strong> عن مبيعات سابقتها W124 رغم أن الأخيرة استمر إنتاجها تسع سنوات.",
    fact1K: "رمز الهيكل",
    fact1V: "C208 كوبيه (A208 مكشوفة)",
    fact2K: "المصنع",
    fact2V: "بريمن، ألمانيا",
    fact3K: "المنصة الميكانيكية",
    fact3V: "W202 C-Class (دفع خلفي)",
    fact4K: "التصميم الخارجي",
    fact4V: "فريق برونو ساكو / بيتر فايفر",
    fact5K: "نظام التعليق",
    fact5V: "مقصّات مزدوجة / 5 أذرع خلفية",
    fact6K: "سعة الصندوق / الوقود",
    fact6V: "420 لتر / 62 لتر",
    enginesEyebrow: "02 · منظومة المحركات",
    enginesTitle: "سبع نسخ من الاقتصادية حتى الوحش V8",
    enginesLead: "استُخدمت ثلاث عائلات محركات بنزين موثوقة: M111 (أربع أسطوانات/كومبريسور)، M112 (ست أسطوانات V6)، وM113 (ثماني أسطوانات V8).",
    filterAll: "الكل",
    filterI4: "4 سلندر / كومبريسور",
    filterV6: "V6",
    filterV8: "V8 & AMG",
    lblPower: "القوة القصوى",
    lblTorque: "العزم الأقصى",
    lblAccel: "0–100 كم/س",
    lblTopSpeed: "السرعة القصوى",
    lblTrans: "ناقل الحركة",
    lblProduction: "الإنتاج",
    approxNote: "تقريبي (بقية الإنتاج)",
    compareEyebrow: "03 · مقارنة تفاعلية",
    compareTitle: "قارن أي فئتين جنبًا إلى جنب",
    compareLead: "اختر نسختين من طراز C208 لمقارنة الأداء الفعلي والعزم والتسارع ووزن السيارة وحجم الإنتاج فورًا.",
    selectA: "الفئة الأولى",
    selectB: "الفئة الثانية",
    cmpPower: "القوة (PS / حصان)",
    cmpTorque: "العزم (Nm)",
    cmpAccel: "0–100 كم/س (الأقل أسرع)",
    cmpSpeed: "السرعة القصوى (كم/س)",
    cmpWeight: "الوزن الفارغ (كجم)",
    cmpVolume: "نسخ الكوبيه المنتجة",
    chartTitle: "تدرّج القوة الحصانية عبر عائلة C208 بالكامل (PS)",
    dimEyebrow: "04 · الأبعاد والانسيابية",
    dimTitle: "نِسب كوبيه كلاسيكية متوازنة",
    dimLead: "خط سقف انسيابي يمتد حتى عمود C العريض بدون خطوط صاخبة، مع معامل سحب هوائي يبلغ 0.31 Cd فقط.",
    dLen: "الطول الكلي",
    dWid: "العرض",
    dHei: "الارتفاع",
    dWb: "قاعدة العجلات",
    dTrack: "المسافة بين العجلات (أ/خ)",
    dCd: "معامل السحب الهوائي",
    dTank: "سعة خزان الوقود",
    dTrunk: "سعة صندوق الأمتعة",
    faceEyebrow: "05 · التحديث الكبير (Mopf 1999)",
    faceTitle: "قبل الفيس ليفت vs بعد الفيس ليفت",
    faceLead: "في أغسطس 1999 (موديل 2000)، أجرت مرسيدس تحديثًا شاملًا طال التصميم الخارجي، التكنولوجيا الداخلية، نواقل الحركة والمحركات.",
    btnBothEras: "عرض المرحلتين",
    btnPreEra: "ما قبل التحديث (1997–1999)",
    btnPostEra: "ما بعد التحديث (1999–2002)",
    preTitle: "ما قبل التحديث (1997–1999)",
    preItems: [
      "إشارات الانعطاف الجانبية مثبتة على الرفارف الأمامية.",
      "مصدّات أمامية وخلفية ومرايا جانبية بتصميم أنحف وأبسط.",
      "عجلة قيادة تقليدية بدون أزرار تحكم متعددة الوظائف.",
      "لوحة عدادات بشاشة صغيرة أسفل عداد السرعة.",
      "فئات التجهيز: Sport و Elegance (بالإضافة إلى النسخة القياسية).",
      "محرك CLK 230 Kompressor بقوة 193 PS وناقل يدوي من 5 سرعات."
    ],
    postTitle: "ما بعد التحديث · Mopf (1999–2002)",
    postItems: [
      "دمج إشارات الانعطاف في المرايا الجانبية ومقابض أبواب بلون الهيكل.",
      "مصدّات أمامية وخلفية محدّثة وحواف جانبية (Side Skirts) أكثر رياضية.",
      "عجلة قيادة متعددة الوظائف وشاشة معلومات أكبر وسط العدادات.",
      "ناقل أوتوماتيكي 5G-Tronic مزوّد بخاصية Touchshift، وناقل يدوي 6 سرعات من يونيو 2000.",
      "استبدال فئة Sport بفئة Avantgarde ذات الزجاج الأزرق وتطعيمات خشب القيقب.",
      "نظام الثبات الإلكتروني ESP قياسي، مع توفر نظام COMAND للملاحة اختياريًا."
    ],
    trim1T: "Elegance",
    trim1P: "طابع كلاسيكي فاخر مع خشب الجوز اللامع، لمسات كروم على المقابض والمصدات، ونظام تعليق مريح.",
    trim2T: "Sport (1997–1999)",
    trim2P: "تطعيمات كربون/تيتانيوم داخلية، عدادات بيضاء الخلفية، تعليق منخفض وأكثر تماسكًا مع جنوط رياضية.",
    trim3T: "Avantgarde (1999–2002)",
    trim3P: "خلفت فئة Sport بعد التحديث مع زجاج ملوّن بالأزرق، خشب عين الطائر الداكن، مصابيح زينون اختيارية وتصميم عصري.",
    amgEyebrow: "06 · درة التاج وإرث السباقات",
    amgTitle: "CLK 55 AMG وأسطورة CLK-GTR",
    amgCap: "محرك M113 E55 بسعة 5,439 سم³ — مجمّع يدويًا بقوة 347 PS و510 نيوتن·متر",
    amgP1: "طُرحت <strong>CLK 55 AMG</strong> في أوروبا في أكتوبر 1999، ومثّلت قمة الأداء في الجيل C208. بُني محركها ذو الثماني أسطوانات سعة <strong>5.4 لتر</strong> يدويًا داخل قسم AMG باستخدام عمود مرفق من الفولاذ المطروق، ومكابس وأذرع توصيل مطروقة وموزونة بدقة، وأعمدة كامات خفيفة الوزن، مع <strong>16 شمعة إشعال و8 ملفات</strong> (شمعتان لكل أسطوانة).",
    amgP2: "لترويض العزم الهائل، جُهزت بعمود دوران أكبر بقطر 4 إنش، ودفرنس خلفي معزز، ونوابض أقسى، ومكابح أكبر مهوّاة في الخلف، وجنوط <strong>AMG Monoblock</strong> بعرض متدرج (7.5\" أمام / 8.5\" خلف) وإطارات Michelin Pilot Sport. أُنتج منها <strong>3,381 نسخة كوبيه فقط</strong>.",
    amgP3: "على حلبات السباق، استلهمت مرسيدس المصابيح الأمامية والشبك والعدادات من C208 لسيارتها الأسطورية <strong>CLK-GTR</strong> ذات المحرك الوسطي V12 لبطولة FIA GT 1997 (صُنعت 25 نسخة طرق فقط بين 1998 و1999)، كما أصدرت عام 2001 نسخة <strong>Master Edition</strong> احتفاءً بلقبي DTM لعامي 2000 و2001 مع بيرند شنايدر.",
    tlEyebrow: "07 · الخط الزمني وحجم الإنتاج",
    tlTitle: "رحلة C208 من جنيف إلى بريمن",
    prodChartTitle: "توزيع إنتاج نسخ الكوبيه (الإجمالي الرسمي: 233,367)",
    timeline: [
      { y: "1993", t: "النموذج الاختباري في جنيف", d: "كشفت مرسيدس عن Coupé Concept بأربع مصابيح أمامية ومحرك V8 سعة 5.0 لتر." },
      { y: "يناير 1997", t: "العرض العالمي الأول في ديترويت", d: "انطلاق الجيل C208 بفئات CLK 200 وCLK 200K وCLK 230K وCLK 320 V6." },
      { y: "1998", t: "دخول CLK 430 والنسخة المكشوفة A208", d: "إضافة محرك V8 سعة 4.3 لتر بقوة 279 PS، وبداية تصنيع الكابريوليه لدى Karmann." },
      { y: "أغسطس 1999", t: "الفيس ليفت الشامل (Mopf)", d: "إشارات بالمرايا، عجلة قيادة متعددة الوظائف، Touchshift، وفئة Avantgarde." },
      { y: "أكتوبر 1999", t: "إطلاق الوحش CLK 55 AMG", d: "محرك 5.4 لتر مجمّع يدويًا بقوة 347 PS وتسارع 0–100 كم/س خلال 5.4 ثانية." },
      { y: "2001", t: "إصدار CLK Master Edition", d: "نسخة محدودة مستوحاة من تتويج مرسيدس ببطولة DTM مع طقم AMG كامل." },
      { y: "مايو 2002", t: "نهاية إنتاج C208 كوبيه", d: "اكتمال 233,367 نسخة كوبيه في بريمن وتسليم الراية للجيل الثاني C209." }
    ],
    galEyebrow: "08 · المعرض البصري",
    galTitle: "تفاصيل التصميم والمقصورة والميكانيك",
    galLead: "انقر على أي صورة لفتحها بالحجم الكامل والتنقل بين الصور.",
    gallery: [
      { key: "hero", span: "span-7", title: "CLK 55 AMG · 2000", sub: "اللون الفضي اللامع 744 مع جنوط AMG Monoblock" },
      { key: "interior", span: "span-5", title: "مقصورة الفيس ليفت", sub: "عجلة قيادة متعددة الوظائف وخشب الجوز وناقل 5G-Tronic" },
      { key: "profile", span: "span-4", title: "الخط الجانبي الكلاسيكي", sub: "طول 4,567 مم وقاعدة عجلات 2,690 مم" },
      { key: "engine", span: "span-4", title: "محرك M113 V8 · 5.4L", sub: "مجمّع يدويًا بـ 16 شمعة إشعال و8 ملفات" },
      { key: "rear", span: "span-4", title: "الزاوية الخلفية عند الغروب", sub: "المصابيح المثلثة وعادم AMG المزدوج" }
    ],
    guideEyebrow: "09 · دليل المقتني والفحص",
    guideTitle: "قائمة فحص قبل شراء C208 مستعملة",
    guideLead: "تحقق من النقاط الهندسية المعروفة في الجيل C208 — يمكنك وضع علامة على كل بند أثناء معاينة السيارة.",
    guideProgressLbl: "تم فحص",
    guideItems: [
      { t: "فحص الصدأ في الهيكل", d: "راجع أقواس العجلات، محيط قفل الصندوق، أسفل الأبواب، وقواعد النوابض الأمامية." },
      { t: "مغناطيس الكامات (محركات M111)", d: "تأكد من عدم تسرب الزيت من حساس الكامات إلى ضفيرة المحرك ووحدة التحكم ECU." },
      { t: "بكرة الكرنك وحشيات غطاء البلوف (V6/V8)", d: "تأكد من سلامة مطاط بكرة الكرنك (Harmonic Balancer) وعدم وجود تعريق زيت علوي." },
      { t: "ناقل الحركة 722.6 (5G-Tronic)", d: "افحص قير الأوتوماتيك وتأكد من استبدال فيشة القير (Pilot Bushing) وزيت الناقل بانتظام." },
      { t: "شاشة عدادات الكيلومتر", d: "تحقق من وضوح بكسلات الشاشات الرقمية الصغيرة للساعة ودرجة الحرارة ومؤشر القير." },
      { t: "نظام التكييف والتبريد", d: "تأكد من كفاءة المروحة الكهربائية الأمامية، ثرموستات المحرك، ومفتاح التحكم بالتكييف." },
      { t: "سير الكومبريسور وزيته (200K / 230K)", d: "استمع لأي أصوات غير طبيعية من بكرة السوبرتشارجر وراجع نظافة بوابة الهواء." },
      { t: "بطانة السقف ونظام النوافذ الكهربائية", d: "افحص تثبيت النوافذ الخالية من الإطار العلوي وتماسك بطانة السقف." }
    ],
    footerText: "موقع أرشيفي وتثقيفي يحتفي بسيارة مرسيدس-بنز CLK-Class (C208) · الأرقام مستندة إلى أرشيف مرسيدس-بنز العام والمراجع التقنية الرسمية.",
    footerNote: "تصميم ثنائي اللغة · عربي / English"
  },
  en: {
    pageTitle: "Mercedes-Benz C208 | The Complete CLK-Class Coupé Monograph (1997–2002)",
    brandName: "Mercedes-Benz",
    navOverview: "Overview",
    navEngines: "Engines",
    navCompare: "Compare",
    navDimensions: "Dimensions",
    navFacelift: "Facelift",
    navAmg: "AMG 55",
    navGallery: "Gallery",
    navGuide: "Buyer's Guide",
    heroEyebrow: "Classic Archive · Bremen, Germany · 1997–2002",
    heroTitle: "Mercedes-Benz C208",
    heroSubtitle: "The first-generation CLK-Class Coupé — a late-1990s icon uniting the W202 C-Class agility beneath the W210 E-Class four-headlamp face, crowned by a hand-assembled 5.4-litre AMG V8.",
    heroCtaPrimary: "Explore Every Engine",
    heroCtaSecondary: "Compare Models",
    metric1Label: "Coupé Production Years",
    metric2Label: "Coupés Built in Bremen",
    metric3Label: "CLK 55 AMG Peak Output",
    metric4Label: "Aerodynamic Drag",
    storyEyebrow: "01 · Heritage & Engineering",
    storyTitle: "A Coupé That Invented Its Own Niche",
    storyP1: "Following the <strong>Coupé Concept</strong> shown at the 1993 Geneva Motor Show, Mercedes-Benz unveiled the production <strong>CLK (C208)</strong> at the Detroit Auto Show in January 1997 to succeed the W124 Coupé.",
    storyP2: "Its genius lay in smart platform architecture: beneath its E-Class (<strong>W210</strong>) quad-oval headlamp face and upscale interior trim sat the lighter, sharper <strong>C-Class (W202)</strong> mechanical platform.",
    storyP3: "Manufactured at the <strong>Bremen</strong> plant through May 2002, Mercedes built <strong>233,367 coupés</strong> in just five years — roughly <strong>65% more</strong> than the C124 coupés achieved over a nine-year run.",
    fact1K: "Chassis Code",
    fact1V: "C208 Coupé (A208 Cabriolet)",
    fact2K: "Assembly Plant",
    fact2V: "Bremen, Germany",
    fact3K: "Platform",
    fact3V: "W202 C-Class (RWD)",
    fact4K: "Exterior Design",
    fact4V: "Bruno Sacco / Peter Pfeiffer Team",
    fact5K: "Suspension",
    fact5V: "Double Wishbone / 5-Link Rear",
    fact6K: "Luggage / Fuel Tank",
    fact6V: "420 L / 62 L",
    enginesEyebrow: "02 · Powertrain Lineup",
    enginesTitle: "Seven Variants From Efficient I4 to Hand-Built V8",
    enginesLead: "Powered by three rock-solid petrol engine families: M111 (inline-4 / Kompressor), M112 (90° V6), and M113 (90° V8).",
    filterAll: "All",
    filterI4: "I4 / Kompressor",
    filterV6: "V6",
    filterV8: "V8 & AMG",
    lblPower: "Peak Output",
    lblTorque: "Peak Torque",
    lblAccel: "0–100 km/h",
    lblTopSpeed: "Top Speed",
    lblTrans: "Transmission",
    lblProduction: "Production",
    approxNote: "est. (remainder of total)",
    compareEyebrow: "03 · Interactive Comparison",
    compareTitle: "Compare Any Two Trims Side by Side",
    compareLead: "Select any two C208 models to compare horsepower, torque, 0–100 km/h sprint, top speed, curb weight, and production rarity.",
    selectA: "Model A",
    selectB: "Model B",
    cmpPower: "Power (PS)",
    cmpTorque: "Torque (Nm)",
    cmpAccel: "0–100 km/h (lower wins)",
    cmpSpeed: "Top Speed (km/h)",
    cmpWeight: "Curb Weight (kg)",
    cmpVolume: "Coupé Production",
    chartTitle: "Horsepower Progression Across the C208 Lineup (PS)",
    dimEyebrow: "04 · Proportions & Aero",
    dimTitle: "Timeless Grand-Touring Silhouette",
    dimLead: "Clean late-90s surfacing flowing seamlessly into a wide C-pillar, yielding an impressive 0.31 Cd drag coefficient.",
    dLen: "Overall Length",
    dWid: "Width",
    dHei: "Height",
    dWb: "Wheelbase",
    dTrack: "Track (Front / Rear)",
    dCd: "Drag Coefficient",
    dTank: "Fuel Tank Capacity",
    dTrunk: "Boot Capacity",
    faceEyebrow: "05 · The 1999 Facelift (Mopf)",
    faceTitle: "Pre-Facelift vs Post-Facelift",
    faceLead: "In August 1999 (2000 model year), Mercedes-Benz comprehensively revised the C208’s styling, cabin tech, gearboxes, and engines.",
    btnBothEras: "Show Both Eras",
    btnPreEra: "Pre-Facelift (1997–1999)",
    btnPostEra: "Facelift / Mopf (1999–2002)",
    preTitle: "Pre-Facelift (1997–1999)",
    preItems: [
      "Side turn-signal repeaters mounted on the front fenders.",
      "Cleaner, slimmer bumpers and standard rocker sills.",
      "Traditional steering wheel without multifunction controls.",
      "Instrument cluster featuring a smaller display beneath the speedometer.",
      "Trim structure: Sport and Elegance (plus base specification).",
      "CLK 230 Kompressor rated at 193 PS; 5-speed manual offered on I4 models."
    ],
    postTitle: "Post-Facelift · Mopf (1999–2002)",
    postItems: [
      "Mirror-integrated turn signals and body-color door handles.",
      "Revised front/rear bumpers and sculpted sportier side skirts.",
      "Multifunction steering wheel paired with an enlarged central cluster display.",
      "5G-Tronic automatic gained Touchshift; new 6-speed manual arrived June 2000.",
      "Avantgarde replaced Sport with blue-tinted glass and dark birdseye maple trim.",
      "ESP became standard equipment; optional COMAND navigation added."
    ],
    trim1T: "Elegance",
    trim1P: "Classic Mercedes serenity with high-gloss walnut wood trim, subtle chrome exterior highlights, and comfort-tuned springs.",
    trim2T: "Sport (1997–1999)",
    trim2P: "Carbon-effect interior trim, white-faced instrument dials, firmer lowered suspension, and sport alloy wheels.",
    trim3T: "Avantgarde (1999–2002)",
    trim3P: "Replaced Sport post-facelift with blue-tinted glass, dark birdseye maple wood, optional xenon lamps, and sleek modern accents.",
    amgEyebrow: "06 · Flagship & Motorsport Lineage",
    amgTitle: "CLK 55 AMG & The CLK-GTR Legend",
    amgCap: "Hand-built M113 E55 5,439 cc V8 — 347 PS and 510 Nm of torque",
    amgP1: "Introduced to Europe in October 1999, the <strong>CLK 55 AMG</strong> crowned the C208 family. Its hand-assembled <strong>5.4-litre V8</strong> featured a forged steel crankshaft, forged weight-matched rods and pistons, AMG camshafts, and <strong>16 spark plugs across 8 coil packs</strong>.",
    amgP2: "Supporting hardware included a larger 4-inch driveshaft, reinforced rear differential, higher-rate springs, stiffer bushings, larger vented rear brake discs, and staggered <strong>AMG Monoblock</strong> wheels (7.5\" front / 8.5\" rear). Just <strong>3,381 coupés</strong> were ever built.",
    amgP3: "In motorsport, Mercedes adapted the C208’s quad-lamp face and grille onto the mid-engine V12 <strong>CLK-GTR</strong> for the 1997 FIA GT Championship (25 road homologation cars, 1998–1999). In 2001, the <strong>CLK Master Edition</strong> celebrated Bernd Schneider’s back-to-back DTM titles.",
    tlEyebrow: "07 · Timeline & Production",
    tlTitle: "The C208 Journey From Geneva to Bremen",
    prodChartTitle: "Coupé Production Breakdown (Official Total: 233,367)",
    timeline: [
      { y: "1993", t: "Geneva Coupé Concept", d: "Mercedes previews the quad-headlamp silhouette with a 5.0 L V8 concept." },
      { y: "Jan 1997", t: "Detroit World Premiere", d: "Launch of the C208 line with CLK 200, 200K, 230K, and 320 V6." },
      { y: "1998", t: "CLK 430 & A208 Cabriolet", d: "4.3 L V8 arrives with 279 PS; Karmann begins building the convertible." },
      { y: "Aug 1999", t: "Comprehensive Facelift (Mopf)", d: "Mirror indicators, multifunction wheel, Touchshift, and Avantgarde trim." },
      { y: "Oct 1999", t: "CLK 55 AMG Debuts", d: "Hand-built 5.4 L V8 with 347 PS and 5.4 s 0–100 km/h sprint." },
      { y: "2001", t: "CLK Master Edition", d: "Limited DTM championship edition equipped with full AMG styling kit." },
      { y: "May 2002", t: "End of C208 Coupé Run", d: "233,367 coupés completed at Bremen before handing over to the C209." }
    ],
    galEyebrow: "08 · Visual Monograph",
    galTitle: "Design, Cabin & Engineering Details",
    galLead: "Click any photograph to inspect it full-screen and navigate with arrow keys.",
    gallery: [
      { key: "hero", span: "span-7", title: "2000 CLK 55 AMG", sub: "Brilliant Silver Metallic (744) on AMG Monoblock wheels" },
      { key: "interior", span: "span-5", title: "Facelift Cockpit", sub: "Multifunction wheel, burled walnut wood, 5G-Tronic selector" },
      { key: "profile", span: "span-4", title: "Classic Side Profile", sub: "4,567 mm length and 2,690 mm wheelbase" },
      { key: "engine", span: "span-4", title: "M113 5.4L V8 Engine Bay", sub: "Hand-built twin-spark 24-valve V8" },
      { key: "rear", span: "span-4", title: "Dusk Rear Three-Quarter", sub: "Signature triangular tail lamps & dual AMG exhaust" }
    ],
    guideEyebrow: "09 · Owner & Buyer’s Guide",
    guideTitle: "Pre-Purchase Inspection Checklist",
    guideLead: "Known real-world C208 checkpoints — check off each item as you evaluate a car.",
    guideProgressLbl: "Checked",
    guideItems: [
      { t: "Chassis & Body Rust Inspection", d: "Inspect wheel arches, trunk lock surround, lower door seams, and front spring perches." },
      { t: "M111 Cam Magnet Oil Wicking", d: "Check the camshaft adjuster magnet for oil seepage into the engine wiring harness." },
      { t: "V6 / V8 Harmonic Balancer & Valve Covers", d: "Inspect crankshaft pulley rubber separation and look for valve cover gasket weeping." },
      { t: "722.6 5G-Tronic Transmission", d: "Verify fluid service history and check the electrical pilot bushing for leaks." },
      { t: "Instrument Cluster LCD Pixels", d: "Confirm clock, outside temp, and gear-indicator LCD ribbons are legible." },
      { t: "Cooling Fan & Climate Control", d: "Test auxiliary electric cooling fan engagement, thermostat health, and A/C regulator." },
      { t: "Kompressor Service (200K / 230K)", d: "Listen for supercharger bearing whine and inspect intake/MAF sensor cleanliness." },
      { t: "Headliner & Frameless Windows", d: "Check door window regulators, seal tightness, and sagging headliner fabric." }
    ],
    footerText: "Enthusiast archival tribute celebrating the Mercedes-Benz CLK-Class (C208) · Figures sourced from Mercedes-Benz Public Archive and official technical sheets.",
    footerNote: "Bilingual Edition · العربية / English"
  }
};

const PROD_BREAKDOWN = [
  { label: "CLK 320", count: 68778, pct: 29.5 },
  { label: "CLK 230 Kompressor", count: 52034, pct: 22.3 },
  { label: "CLK 200*", count: 45872, pct: 19.7 },
  { label: "CLK 200 Kompressor", count: 40642, pct: 17.4 },
  { label: "CLK 430", count: 22660, pct: 9.7 },
  { label: "CLK 55 AMG", count: 3381, pct: 1.4 }
];

let currentLang = "ar";
let currentFilter = "all";
let currentEra = "both";
let lightboxIdx = 0;

function t(key) {
  return I18N[currentLang][key] ?? key;
}

function formatNum(n) {
  return n.toLocaleString("en-US");
}

function setLanguage(lang) {
  currentLang = lang;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (I18N[lang][k] !== undefined) {
      el.innerHTML = I18N[lang][k];
    }
  });

  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.textContent = lang === "ar" ? "EN" : "عربي";

  renderEngines();
  renderCompareSelectors(false);
  renderComparison();
  renderPowerChart();
  renderEras();
  renderTimeline();
  renderProdChart();
  renderGallery();
  renderGuide();
}

function renderEngines() {
  const grid = document.getElementById("engineGrid");
  if (!grid) return;
  const list = currentFilter === "all"
    ? C208_ENGINES
    : C208_ENGINES.filter((e) => e.family === currentFilter);

  grid.innerHTML = list.map((e) => `
    <article class="engine-card ${e.featured ? "featured" : ""}">
      <div>
        <div class="engine-header">
          <h3 class="engine-name">${e.name}</h3>
          <span class="engine-years tabular">${e.years}</span>
        </div>
        <p class="engine-code tabular">${e.code}</p>
        <div class="engine-specs">
          <div>
            <span class="spec-label">${t("lblPower")}</span>
            <span class="spec-val tabular">${e.ps} PS (${e.kw} kW)</span>
          </div>
          <div>
            <span class="spec-label">${t("lblTorque")}</span>
            <span class="spec-val tabular">${e.nm} Nm</span>
          </div>
          <div>
            <span class="spec-label">${t("lblAccel")}</span>
            <span class="spec-val tabular">${currentLang === "ar" ? e.accelNoteAr : e.accelNoteEn}</span>
          </div>
          <div>
            <span class="spec-label">${t("lblTopSpeed")}</span>
            <span class="spec-val tabular">${e.topSpeed} km/h</span>
          </div>
          <div style="grid-column: span 2;">
            <span class="spec-label">${t("lblTrans")}</span>
            <span class="spec-val">${currentLang === "ar" ? e.transAr : e.transEn}</span>
          </div>
          <div style="grid-column: span 2;">
            <span class="spec-label">${t("lblProduction")}</span>
            <span class="spec-val tabular">${e.volumeApprox ? "~" : ""}${formatNum(e.volume)}${e.volumeApprox ? " (" + t("approxNote") + ")" : ""}</span>
          </div>
        </div>
      </div>
      <p class="engine-note">${currentLang === "ar" ? e.noteAr : e.noteEn}</p>
    </article>
  `).join("");
}

function renderCompareSelectors(resetDefaults = true) {
  const selA = document.getElementById("compareA");
  const selB = document.getElementById("compareB");
  if (!selA || !selB) return;

  const valA = resetDefaults ? "clk320" : (selA.value || "clk320");
  const valB = resetDefaults ? "clk55" : (selB.value || "clk55");

  const opts = C208_ENGINES.map((e) =>
    `<option value="${e.id}">${e.name} (${e.ps} PS · ${e.years})</option>`
  ).join("");
  selA.innerHTML = opts;
  selB.innerHTML = opts;
  selA.value = valA;
  selB.value = valB;
}

function renderComparison() {
  const panel = document.getElementById("comparePanel");
  const selA = document.getElementById("compareA");
  const selB = document.getElementById("compareB");
  if (!panel || !selA || !selB) return;

  const a = C208_ENGINES.find((e) => e.id === selA.value) || C208_ENGINES[4];
  const b = C208_ENGINES.find((e) => e.id === selB.value) || C208_ENGINES[6];

  const rows = [
    { label: t("cmpPower"), va: a.ps, vb: b.ps, fa: `${a.ps} PS`, fb: `${b.ps} PS`, max: 360, higherWins: true },
    { label: t("cmpTorque"), va: a.nm, vb: b.nm, fa: `${a.nm} Nm`, fb: `${b.nm} Nm`, max: 530, higherWins: true },
    { label: t("cmpAccel"), va: a.accel, vb: b.accel, fa: `${a.accel.toFixed(1)} s`, fb: `${b.accel.toFixed(1)} s`, max: 12, higherWins: false },
    { label: t("cmpSpeed"), va: a.topSpeed, vb: b.topSpeed, fa: `${a.topSpeed} km/h`, fb: `${b.topSpeed} km/h`, max: 260, higherWins: true },
    { label: t("cmpWeight"), va: a.weight, vb: b.weight, fa: `${formatNum(a.weight)} kg`, fb: `${formatNum(b.weight)} kg`, max: 1700, higherWins: false },
    { label: t("cmpVolume"), va: a.volume, vb: b.volume, fa: `${a.volumeApprox ? "~" : ""}${formatNum(a.volume)}`, fb: `${b.volumeApprox ? "~" : ""}${formatNum(b.volume)}`, max: 72000, higherWins: true }
  ];

  panel.innerHTML = rows.map((r) => {
    const pA = r.higherWins
      ? Math.max(8, (r.va / r.max) * 100)
      : Math.max(12, ((r.max - r.va) / (r.max * 0.65)) * 100);
    const pB = r.higherWins
      ? Math.max(8, (r.vb / r.max) * 100)
      : Math.max(12, ((r.max - r.vb) / (r.max * 0.65)) * 100);
    const aWin = r.higherWins ? r.va >= r.vb : r.va <= r.vb;
    const bWin = r.higherWins ? r.vb >= r.va : r.vb <= r.va;

    return `
      <div class="compare-row">
        <div class="compare-row-top">
          <div class="compare-val-a tabular">${r.fa}</div>
          <div class="compare-metric-name">${r.label}</div>
          <div class="compare-val-b tabular">${r.fb}</div>
        </div>
        <div class="compare-bars">
          <div class="bar-track left"><div class="bar-fill a ${aWin ? "win" : "lose"}" style="width:${Math.min(100, pA).toFixed(1)}%"></div></div>
          <div class="bar-track"><div class="bar-fill b ${bWin ? "win" : "lose"}" style="width:${Math.min(100, pB).toFixed(1)}%"></div></div>
        </div>
      </div>
    `;
  }).join("");
}

function renderPowerChart() {
  const wrap = document.getElementById("powerChart");
  if (!wrap) return;
  const maxPs = 360;
  wrap.innerHTML = `
    <h3 class="chart-title">${t("chartTitle")}</h3>
    ${C208_ENGINES.map((e) => `
      <div class="chart-row">
        <span>${e.name.replace(" (EVO)", " EVO")}</span>
        <div class="chart-track"><div class="chart-fill" style="width:${((e.ps / maxPs) * 100).toFixed(1)}%"></div></div>
        <span class="chart-val tabular">${e.ps} PS</span>
      </div>
    `).join("")}
  `;
}

function renderEras() {
  const panel = document.getElementById("eraPanel");
  if (!panel) return;
  const showPre = currentEra === "both" || currentEra === "pre";
  const showPost = currentEra === "both" || currentEra === "post";
  panel.style.gridTemplateColumns = currentEra === "both" ? "" : "1fr";

  let html = "";
  if (showPre) {
    html += `
      <div class="era-card">
        <h3>${t("preTitle")}</h3>
        <ul class="check-list">
          ${t("preItems").map((item) => `<li><span class="check-dot"></span><span>${item}</span></li>`).join("")}
        </ul>
      </div>
    `;
  }
  if (showPost) {
    html += `
      <div class="era-card">
        <h3>${t("postTitle")}</h3>
        <ul class="check-list">
          ${t("postItems").map((item) => `<li><span class="check-dot"></span><span>${item}</span></li>`).join("")}
        </ul>
      </div>
    `;
  }
  panel.innerHTML = html;
}

function renderTimeline() {
  const el = document.getElementById("timeline");
  if (!el) return;
  el.innerHTML = t("timeline").map((m) => `
    <div class="tl-item">
      <div class="tl-year tabular">${m.y}</div>
      <div class="tl-title">${m.t}</div>
      <p class="tl-desc">${m.d}</p>
    </div>
  `).join("");
}

function renderProdChart() {
  const el = document.getElementById("prodChart");
  if (!el) return;
  el.innerHTML = `
    <h3 class="chart-title">${t("prodChartTitle")}</h3>
    ${PROD_BREAKDOWN.map((item) => `
      <div class="chart-row">
        <span>${item.label}</span>
        <div class="chart-track"><div class="chart-fill" style="width:${(item.pct / 32 * 100).toFixed(1)}%"></div></div>
        <span class="chart-val tabular">${formatNum(item.count)}</span>
      </div>
    `).join("")}
  `;
}

function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;
  const srcMap = window.C208_IMG_MAP || {
    hero: "assets/hero.jpg",
    profile: "assets/profile.jpg",
    interior: "assets/interior.jpg",
    engine: "assets/engine.jpg",
    rear: "assets/rear.jpg"
  };

  grid.innerHTML = t("gallery").map((g, i) => `
    <button type="button" class="gallery-item ${g.span}" data-idx="${i}" aria-label="${g.title}">
      <img src="${srcMap[g.key]}" alt="${g.title}" loading="lazy" />
      <div class="gallery-overlay">
        <strong>${g.title}</strong>
        <span>${g.sub}</span>
      </div>
    </button>
  `).join("");

  grid.querySelectorAll(".gallery-item").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(Number(btn.dataset.idx)));
  });
}

function openLightbox(idx) {
  const items = t("gallery");
  lightboxIdx = (idx + items.length) % items.length;
  const g = items[lightboxIdx];
  const srcMap = window.C208_IMG_MAP || {
    hero: "assets/hero.jpg",
    profile: "assets/profile.jpg",
    interior: "assets/interior.jpg",
    engine: "assets/engine.jpg",
    rear: "assets/rear.jpg"
  };
  document.getElementById("lightboxImg").src = srcMap[g.key];
  document.getElementById("lightboxCaption").textContent = `${g.title} — ${g.sub}`;
  document.getElementById("lightbox").classList.add("open");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}

const checkedSet = new Set();

function renderGuide() {
  const grid = document.getElementById("guideGrid");
  if (!grid) return;
  const items = t("guideItems");
  grid.innerHTML = items.map((item, i) => `
    <label class="check-card ${checkedSet.has(i) ? "done" : ""}">
      <input type="checkbox" data-i="${i}" ${checkedSet.has(i) ? "checked" : ""} />
      <div>
        <strong>${item.t}</strong>
        <span>${item.d}</span>
      </div>
    </label>
  `).join("");

  grid.querySelectorAll("input[type=checkbox]").forEach((cb) => {
    cb.addEventListener("change", (ev) => {
      const idx = Number(ev.target.dataset.i);
      if (ev.target.checked) checkedSet.add(idx);
      else checkedSet.delete(idx);
      ev.target.closest(".check-card").classList.toggle("done", ev.target.checked);
      updateGuideProgress();
    });
  });
  updateGuideProgress();
}

function updateGuideProgress() {
  const total = t("guideItems").length;
  const done = checkedSet.size;
  const pct = (done / total) * 100;
  const fill = document.getElementById("guideProgressFill");
  const txt = document.getElementById("guideProgressText");
  if (fill) fill.style.width = `${pct}%`;
  if (txt) txt.textContent = `${t("guideProgressLbl")}: ${done} / ${total}`;
}

document.addEventListener("DOMContentLoaded", () => {
  // Language switcher
  document.getElementById("langToggle")?.addEventListener("click", () => {
    setLanguage(currentLang === "ar" ? "en" : "ar");
  });

  // Theme switcher
  document.getElementById("themeToggle")?.addEventListener("click", () => {
    document.documentElement.classList.toggle("theme-light");
  });

  // Mobile nav
  document.getElementById("menuToggle")?.addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });
  document.querySelectorAll("#navLinks a").forEach((a) => {
    a.addEventListener("click", () => document.getElementById("navLinks").classList.remove("open"));
  });

  // Engine filter buttons
  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderEngines();
    });
  });

  // Era buttons
  document.querySelectorAll("[data-era]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-era]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentEra = btn.dataset.era;
      renderEras();
    });
  });

  // Comparison selectors
  document.getElementById("compareA")?.addEventListener("change", renderComparison);
  document.getElementById("compareB")?.addEventListener("change", renderComparison);

  // Lightbox controls
  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev")?.addEventListener("click", () => openLightbox(lightboxIdx - 1));
  document.getElementById("lightboxNext")?.addEventListener("click", () => openLightbox(lightboxIdx + 1));
  document.getElementById("lightbox")?.addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    const lb = document.getElementById("lightbox");
    if (!lb?.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(lightboxIdx - 1);
    if (e.key === "ArrowRight") openLightbox(lightboxIdx + 1);
  });

  renderCompareSelectors(true);
  setLanguage("ar");
});
