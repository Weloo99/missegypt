// All page text, in Arabic and English. Facts come from missegypttravel.com and the company's own 2025 flyers.
const WA = "201065541000";

// Prices: [quad, triple, double] in EGP, as printed on the company's August / September 2025 flyers.
const PRICES = {
  8:  { month: { ar: "سبتمبر 2025", en: "September 2025" }, air: false, rows: [
    { lvl: { ar: "خمس نجوم", en: "Five-star" }, mak: { ar: "برستيج المشاعر", en: "Prestige Al Mashaer" }, makN: 4, makB: 1, med: { ar: "ليدر المنى كريم", en: "Leader Al Muna Kareem" }, medN: 3, medB: 1, p: [35550, 39050, 46050] },
    { lvl: { ar: "أربع نجوم مميز", en: "Four-star premium" }, mak: { ar: "برستيج المشاعر", en: "Prestige Al Mashaer" }, makN: 4, makB: 1, med: { ar: "المختارة العالمي أو أركان المنار", en: "Al Mukhtara Al Alami or Arkan Al Manar" }, medN: 3, p: [32250, 35650, 42450] },
    { lvl: { ar: "أربع نجوم", en: "Four-star" }, mak: { ar: "الماسة جراند", en: "Al Massa Grand" }, makN: 4, med: { ar: "المختارة العالمي أو أركان المنار", en: "Al Mukhtara Al Alami or Arkan Al Manar" }, medN: 3, p: [25600, 28800, 34900] }
  ]},
  10: { month: { ar: "أغسطس 2025", en: "August 2025" }, air: true, lunch: true, rows: [
    { lvl: { ar: "خمس نجوم", en: "Five-star" }, mak: { ar: "أجياد مكة مكارم أو برستيج المشاعر", en: "Ajyad Makkah Makarem or Prestige Al Mashaer" }, makN: 5, makB: 1, med: { ar: "فرونتال الحارثية أو العقيق", en: "Frontel Al Harithia or Al Aqeeq" }, medN: 4, medB: 1, p: [59300, 64000, 73500] },
    { lvl: { ar: "خمس نجوم", en: "Five-star" }, mak: { ar: "أجياد مكة مكارم أو برستيج المشاعر", en: "Ajyad Makkah Makarem or Prestige Al Mashaer" }, makN: 5, makB: 1, med: { ar: "ليدر المنى كريم", en: "Leader Al Muna Kareem" }, medN: 4, medB: 1, p: [57800, 62300, 71300] },
    { lvl: { ar: "أربع نجوم", en: "Four-star" }, mak: { ar: "الماسة جراند", en: "Al Massa Grand" }, makN: 5, med: { ar: "أركان المنار أو جولدن توليب", en: "Arkan Al Manar or Golden Tulip" }, medN: 4, p: [44500, 48500, 56500] },
    { lvl: { ar: "ثلاث نجوم", en: "Three-star" }, mak: { ar: "أمجاد البيت", en: "Amjad Al Bait" }, makN: 5, med: { ar: "المختارة الغربي أو مجموعة ديار", en: "Al Mukhtara Al Gharbi or Diyar group" }, medN: 4, p: [39500, 42000, 46900] },
    { lvl: { ar: "ثلاث نجوم سياحي", en: "Three-star economy" }, bus: 1, mak: null, makN: 5, med: { ar: "المختارة الغربي أو مجموعة ديار", en: "Al Mukhtara Al Gharbi or Diyar group" }, medN: 4, p: [37750, 39750, 43300] }
  ]},
  15: { month: { ar: "أغسطس 2025", en: "August 2025" }, air: false, rows: [
    { lvl: { ar: "ثلاث نجوم", en: "Three-star" }, mak: { ar: "أمجاد البيت", en: "Amjad Al Bait" }, makN: 10, med: { ar: "المختارة الغربي أو مجموعة ديار", en: "Al Mukhtara Al Gharbi or Diyar group" }, medN: 4, p: [26300, 29500, 36800] },
    { lvl: { ar: "ثلاث نجوم سياحي", en: "Three-star economy" }, bus: 1, mak: null, makN: 10, med: { ar: "المختارة الغربي أو مجموعة ديار", en: "Al Mukhtara Al Gharbi or Diyar group" }, medN: 4, p: [23000, 25500, 30500] }
  ]}
};

const T = {
ar: {
  dir: "rtl", other: "English",
  proposal: "تصميم مقترح للعرض فقط، وليس الموقع الفعلي",
  brand: "ميس إيجيبت للسياحة",
  nav: [["#prices", "الأسعار والفنادق"], ["#programs", "برامج العمرة والحج"], ["#haram", "دليل الطواف"], ["#faq", "أسئلة شائعة"], ["#contact", "فروعنا"]],
  book: "احجز على واتساب", menu: "القائمة",
  h1: ["رحلة تُروى…", "وذكرى تدوم"],
  sub: "حج وعمرة بإشراف ديني من الأزهر الشريف، ومشرف إداري مع كل مجموعة، وأسعار واضحة من غير مفاجآت.",
  cta: "شوف الأسعار والفنادق",
  heroNote: "مرخصة من وزارة السياحة برقم 683، فئة (أ)",
  hello: "السلام عليكم، عايز أستفسر عن رحلات الحج والعمرة.",
  whoQ: "من هي ميس إيجيبت للسياحة؟",
  whoA: "ميس إيجيبت للسياحة شركة مصرية مرخصة من وزارة السياحة برقم 683 فئة (أ)، تنظم رحلات الحج والعمرة منذ سنة 1987. للشركة فرع رئيسي في القاهرة وفرع في الإسماعيلية، ويرافق كل رحلة مشرف إداري ومشرف ديني من البداية حتى العودة.",
  prH: "اعرف الفندق والسعر قبل ما تكلمنا",
  prP: "اختار مدة الرحلة ونوع الغرفة، وهتشوف سعر الفرد واسم الفندق في مكة والمدينة.",
  daysL: "مدة العمرة", days: { 8: "8 أيام", 10: "10 أيام", 15: "15 يوم" },
  roomL: "نوع الغرفة", rooms: ["رباعية", "ثلاثية", "ثنائية"],
  cols: ["المستوى", "فندق مكة", "فندق المدينة", "سعر الفرد"],
  nights: n => n === 10 ? "10 ليالي" : n + " ليالي", bb: "بالإفطار", egp: "جنيه", ask: "اسأل عن المستوى ده",
  bus: "الانتقال للحرم بالمواصلات", confirmHotel: "اسم الفندق يُؤكَّد",
  airY: "السعر شامل تذاكر الطيران.", airN: "السعر لا يشمل تذاكر الطيران.", lunch: "وجبة غداء مجانًا طوال أيام الإقامة بمكة.",
  dated: m => `أسعار منشور ${m}، تُحدَّث قبل النشر`,
  askMsg: (d, r, l, p) => `السلام عليكم، عايز أستفسر عن عمرة ${d}، مستوى ${l}، غرفة ${r}. السعر المعروض ${p} جنيه للفرد. هل متاح؟`,
  pgH: "برامج على مدار السنة", pgTabs: ["العمرة", "الحج"],
  umrah: [
    { img: "madinah-gold", alt: "القبة الخضراء ومئذنة المسجد النبوي وقت الغروب", t: "عمرة المولد النبوي", s: "الأكثر طلبًا", d: "إقامة خمس نجوم بالإفطار والعشاء، وطيران مباشر، وزيارات دينية كاملة." },
    { img: "haram-day", alt: "الكعبة المشرفة وصحن المطاف نهارًا", t: "عمرة رجب وشعبان", d: "غرف ثنائية وثلاثية ورباعية في فندق قريب من الحرم، وانتقالات VIP." },
    { img: "kaaba-night", alt: "الكعبة المشرفة ليلًا", t: "عمرة رمضان", s: "أماكن محدودة جدًا", d: "أسبوع أو 10 أيام أو 15 يوم، في فنادق على بعد خطوات من الحرم، بإشراف كامل." }],
  hajj: [
    { img: "arafat", alt: "حجاج بملابس الإحرام على جبل الرحمة في عرفات", t: "الحج خمس نجوم", d: "حملات معتمدة بالكامل، ومخيمات مكيفة، وخدمات ضيافة راقية." },
    { img: "hajj", alt: "آلاف الحجاج يطوفون حول الكعبة المشرفة", t: "الحج السياحي", d: "حملات معتمدة بالكامل، ومخيمات مكيفة، وخدمات ضيافة راقية." },
    { img: "madinah-court", alt: "ساحة المسجد النبوي ومظلاته", t: "الحج البري", d: "حملات معتمدة بالكامل، ومخيمات مكيفة، وخدمات ضيافة راقية." }],
  pgAsk: "اسأل عن البرنامج", pgMsg: t => `السلام عليكم، عايز أعرف تفاصيل ومواعيد وأسعار ${t}.`,
  hrH: "اعرف المكان قبل ما توصل",
  hrP: "الطواف سبعة أشواط حول الكعبة، يبدأ من الحجر الأسود وينتهي عنده، والكعبة على يسارك. اسحب المجسم لتدويره، أو اختار مكان من القائمة.",
  drag: "اسحب للتدوير", scene: "مجسم ثلاثي الأبعاد للكعبة المشرفة والمطاف",
  st: [
    { t: "الحجر الأسود", d: "نقطة بداية كل شوط ونهايته. لو المكان زحمة، تكفي الإشارة إليه من بعيد." },
    { t: "باب الكعبة", d: "أول ما تمر به بعد الحجر الأسود. والجزء الذي بينهما يُسمى الملتزم." },
    { t: "مقام إبراهيم", d: "بعد الشوط السابع تصلي ركعتين خلف المقام إن تيسر، أو في أي مكان بالحرم." },
    { t: "حِجر إسماعيل", d: "السور النصف دائري. هو جزء من الكعبة، لذلك يكون الطواف من خارجه." },
    { t: "الركن اليماني", d: "الركن الذي يسبق الحجر الأسود. باقي على نهاية الشوط خطوات." }],
  mdH: "المدينة المنورة", mdP: "الصلاة في المسجد النبوي وزيارة المزارات الدينية ضمن البرنامج، والانتقالات بباصات حديثة مكيفة.",
  mdAlt: "المسجد النبوي والقبة الخضراء والمآذن أمام جبال المدينة",
  msH: "المشاعر المقدسة", msP: "منى وعرفات ومزدلفة لرحلات الحج. حجز قطار المشاعر متاح بتكلفة إضافية، ويقلل مدة الانتقال من 9 ساعات إلى 4.",
  msAlt: "حجاج بملابس الإحرام على جبل الرحمة في عرفات",
  whH: "معاك من أول مكالمة لحد ما ترجع", whAlt: "باب الكعبة المشرفة وكسوته المطرزة بخيوط الذهب",
  why: [
    ["مشرفان مع كل رحلة", "المشرف الإداري يتابع التفاصيل ويحل أي موقف فورًا. والمشرف الديني يرافقك خطوة بخطوة ويجيب عن أسئلتك في المناسك."],
    ["خطة كاملة قبل السفر", "الفنادق والطيران والتأشيرات والانتقالات والزيارات، كلها مكتوبة ومعلنة قبل ما تسافر."],
    ["التكلفة كما هي", "من غير رسوم إضافية أو مفاجآت، مع خطط دفع وتقسيط حسب البرنامج."],
    ["رعاية للسيدات وكبار السن", "مشرفات سيدات للرحلات النسائية، ودعم كامل لكبار السن والكراسي المتحركة، وغرف مناسبة."],
    ["دعم 24 ساعة", "فريقنا يرد ويتابع معاك طول الرحلة، وحتى العودة لمصر."]],
  rvH: "كلام اللي سافروا معانا",
  rv: [
    ["بصراحة كانت تجربة الحج مع شركة ميس إيجيبت ممتازة من البداية للنهاية. التنظيم كان على أعلى مستوى، والفريق كان دايمًا متعاون وبيجاوب على كل استفساراتنا. فندق قريب من الحرم ووسائل النقل مريحة جدًا. جزاكم الله خيرًا.", "أحمد مصطفى، القاهرة"],
    ["أداء رائع من شركة ميس إيجيبت في تنظيم رحلة العمرة. كانت أول عمرة لي، وكنت قلقانة، لكن الحمد لله التجربة كانت مريحة جدًا بفضل فريق الشركة. خدمة السيدات كانت مميزة، والمشرفة كانت متواجدة طول الوقت. شكرًا من القلب.", "أميرة صلاح، الجيزة"],
    ["دي أول مرة أحجز عمرة مع شركة ميس إيجيبت، والحقيقة انبهرت بالمستوى الراقي في التعامل والتنظيم. كل حاجة كانت مرتبة، والمندوبين متابعين معانا خطوة بخطوة. حسّيت إني في أمان طول الرحلة. أنصح أي حد بيهم.", "محمود عبد الحميد، المنصورة"]],
  licPh: "صورة ترخيص وزارة السياحة تُضاف هنا", gPh: "تقييم جوجل ورابطه يُضافان هنا",
  fqH: "أسئلة بنسمعها كل يوم", fqP: "سؤالك مش هنا؟", fqA: "ابعته على واتساب",
  faq: [
    ["ما هي المستندات المطلوبة للحج أو العمرة؟", "جواز سفر ساري 6 شهور على الأقل، وصورتان شخصيتان حديثتان.", "وأيضًا شهادة التطعيم حسب اشتراطات الدخول، وللسيدات تصريح سفر إن لزم. فريقنا يساعدك في تجهيز المستندات خطوة بخطوة."],
    ["هل توجد باقات تناسب كل الميزانيات؟", "نعم، من ثلاث نجوم سياحي حتى خمس نجوم.", "ويمكن تقسيط قيمة الرحلة حسب البرنامج."],
    ["هل السفر بالطيران أم بالبر؟", "حسب البرنامج، وأغلب برامج العمرة بالطيران المباشر.", "بعض البرامج الاقتصادية قد تكون بالبر حسب الموسم. وكل الوسائل معتمدة ومريحة وآمنة."],
    ["كيف أحجز؟", "من الموقع، أو على واتساب، أو بزيارة أحد فروعنا.", "تختار البرنامج، ونؤكد معك الحجز، ثم تستلم جدول رحلتك."],
    ["هل يوجد إشراف ديني أثناء الرحلة؟", "نعم، مشرف ديني متخصص يرافق الرحلة بالكامل.", "يشرح خطوات المناسك بالتفصيل، ويجيب عن الأسئلة الفقهية، ويرافق المجموعة أثناء التنقل."],
    ["ما هي سياسة الإلغاء والاسترجاع؟", "تختلف حسب شروط الطيران والفندق.", "نوضح لك كل التفاصيل قبل الدفع."],
    ["هل تشمل الباقة التنقلات داخل السعودية؟", "نعم، جميع الباقات تشملها.", "انتقالات المطار، والانتقالات داخل مكة والمدينة، والزيارات الدينية، بباصات حديثة مكيفة."],
    ["هل توجد خدمات خاصة للسيدات وكبار السن؟", "نعم، مشرفات سيدات ودعم للكراسي المتحركة.", "مع غرف مناسبة ووسائل راحة إضافية."],
    ["ما فائدة قطار المشاعر؟", "يقلل مدة الانتقال من 9 ساعات إلى 4 ساعات.", "وهو أكثر راحة من الحافلات ويقلل الإرهاق في أيام الحج. متاح بتكلفة إضافية."]],
  enH: "ابدأ بثلاث خطوات", steps: ["اختار البرنامج المناسب لك", "كلمنا على واتساب نأكد الحجز", "استلم جدول رحلتك كامل"],
  enAlt: "مسجد قباء في المدينة المنورة ليلًا",
  brH: "فروعنا",
  br: [["القاهرة، الفرع الرئيسي", "العباسية، أبراج الملتقى، برج أ، الدور السابع", 1], ["الإسماعيلية", "الجامعة القديمة، شارع 4، الدور الثالث، أمام بوابة الدمشقي"]],
  confirm: "يُؤكَّد",
  ctH: "تواصل معنا", ct: [["موبايل", "01065541012"], ["واتساب", "01065541000"], ["بريد", "info@missegypttravel.com"]], fb: "فيسبوك",
  lic: "ميس إيجيبت للسياحة، منذ 1987. ترخيص وزارة السياحة رقم 683، فئة (أ).", cred: "مصادر الصور (مع قص وتعديل بسيط)"
},
en: {
  dir: "ltr", other: "العربية",
  proposal: "Design proposal for review, not the live website",
  brand: "Miss Egypt Travel",
  nav: [["#prices", "Prices and hotels"], ["#programs", "Umrah and Hajj"], ["#haram", "Tawaf guide"], ["#faq", "Questions"], ["#contact", "Branches"]],
  book: "Book on WhatsApp", menu: "Menu",
  h1: ["A journey you tell,", "a memory that stays"],
  sub: "Hajj and Umrah with religious supervision from Al-Azhar, a trip manager in every group, and clear prices with no surprises.",
  cta: "See prices and hotels",
  heroNote: "Ministry of Tourism licence 683, Category A",
  hello: "Hello, I would like to ask about Hajj and Umrah trips.",
  whoQ: "Who is Miss Egypt Travel?",
  whoA: "Miss Egypt Travel is an Egyptian travel company licensed by the Ministry of Tourism (No. 683, Category A). It has organised Hajj and Umrah trips since 1987, with a main branch in Cairo and a branch in Ismailia. A trip manager and a religious supervisor travel with every group from departure to return.",
  prH: "Know the hotel and the price before you call",
  prP: "Choose the trip length and room type to see the price per person and the hotels in Makkah and Madinah.",
  daysL: "Umrah length", days: { 8: "8 days", 10: "10 days", 15: "15 days" },
  roomL: "Room type", rooms: ["Quad", "Triple", "Double"],
  cols: ["Level", "Makkah hotel", "Madinah hotel", "Price per person"],
  nights: n => n + " nights", bb: "with breakfast", egp: "EGP", ask: "Ask about this level",
  bus: "Transfer to the Haram by bus", confirmHotel: "Hotel name to confirm",
  airY: "Price includes flights.", airN: "Price does not include flights.", lunch: "Free lunch during the Makkah stay.",
  dated: m => `Prices from the ${m} flyer, to be updated before launch`,
  askMsg: (d, r, l, p) => `Hello, I would like to ask about the ${d} Umrah, ${l}, ${r} room, listed at EGP ${p} per person. Is it available?`,
  pgH: "Programs through the year", pgTabs: ["Umrah", "Hajj"],
  umrah: [
    { img: "madinah-gold", alt: "Green Dome and minaret of the Prophet's Mosque at sunset", t: "Mawlid Umrah", s: "Most requested", d: "Five-star stay with breakfast and dinner, direct flights and full religious visits." },
    { img: "haram-day", alt: "The Kaaba and the mataf by day", t: "Rajab and Shaaban Umrah", d: "Double, triple and quad rooms in a hotel near the Haram, with VIP transfers." },
    { img: "kaaba-night", alt: "The Kaaba at night", t: "Ramadan Umrah", s: "Very limited places", d: "One week, 10 days or 15 days in hotels steps from the Haram, fully supervised." }],
  hajj: [
    { img: "arafat", alt: "Pilgrims in ihram on the Mount of Mercy at Arafat", t: "Five-star Hajj", d: "Fully licensed campaigns, air-conditioned camps and premium hospitality." },
    { img: "hajj", alt: "Thousands of pilgrims circling the Kaaba", t: "Tourist Hajj", d: "Fully licensed campaigns, air-conditioned camps and premium hospitality." },
    { img: "madinah-court", alt: "Courtyard and umbrellas of the Prophet's Mosque", t: "Hajj by land", d: "Fully licensed campaigns, air-conditioned camps and premium hospitality." }],
  pgAsk: "Ask about this program", pgMsg: t => `Hello, I would like the details, dates and prices for ${t}.`,
  hrH: "Know the place before you arrive",
  hrP: "Tawaf is seven rounds of the Kaaba. Each round starts and ends at the Black Stone, with the Kaaba on your left. Drag the model to turn it, or pick a place from the list.",
  drag: "Drag to turn", scene: "3D model of the Kaaba and the mataf",
  st: [
    { t: "Black Stone", d: "Where every round starts and ends. If it is crowded, pointing towards it from a distance is enough." },
    { t: "Door of the Kaaba", d: "The first thing you pass after the Black Stone. The wall between them is called the Multazam." },
    { t: "Maqam Ibrahim", d: "After the seventh round you pray two rak'ahs behind it if you can, or anywhere in the Haram." },
    { t: "Hijr Ismail", d: "The low half-circle wall. It is part of the Kaaba, so tawaf goes around the outside of it." },
    { t: "Yemeni corner", d: "The corner just before the Black Stone. A few steps remain to finish the round." }],
  mdH: "Madinah", mdP: "Prayer in the Prophet's Mosque and visits to the religious sites are part of the program, with transfers in modern air-conditioned buses.",
  mdAlt: "The Prophet's Mosque, Green Dome and minarets with the mountains of Madinah behind",
  msH: "The holy sites", msP: "Mina, Arafat and Muzdalifah for Hajj trips. The Mashaer train can be booked at extra cost and cuts travel time from 9 hours to 4.",
  msAlt: "Pilgrims in ihram on the Mount of Mercy at Arafat",
  whH: "With you from the first call until you are home", whAlt: "Door of the Kaaba and its gold-embroidered covering",
  why: [
    ["Two supervisors on every trip", "The trip manager follows every detail and solves problems on the spot. The religious supervisor walks you through the rituals and answers your questions."],
    ["The full plan before you travel", "Hotels, flights, visas, transfers and visits are all written down and shared before departure."],
    ["The cost as it is", "No added fees or surprises, with payment and instalment plans depending on the program."],
    ["Care for women and older travellers", "Women supervisors on women's trips, full support for older travellers and wheelchairs, and suitable rooms."],
    ["Support 24 hours a day", "Our team answers and follows up throughout the trip, until you are back in Egypt."]],
  rvH: "From people who travelled with us",
  rv: [
    ["Honestly, the Hajj experience with Miss Egypt was excellent from start to finish. The organisation was at the highest level, and the team was always helpful and answered all our questions. The hotel was near the Haram and the transport was very comfortable. May God reward you.", "Ahmed Mostafa, Cairo"],
    ["Wonderful work from Miss Egypt in organising the Umrah trip. It was my first Umrah and I was worried, but thank God the experience was very comfortable because of the team. The women's service was excellent and the supervisor was there the whole time. Thank you from the heart.", "Amira Salah, Giza"],
    ["This was my first time booking Umrah with Miss Egypt, and I was truly impressed by the service and organisation. Everything was arranged, and the representatives followed up with us step by step. I felt safe the whole trip. I recommend them to anyone.", "Mahmoud Abdel Hamid, Mansoura"]],
  licPh: "Ministry of Tourism licence image goes here", gPh: "Google rating and link go here",
  fqH: "Questions we hear every day", fqP: "Yours is not here?", fqA: "Send it on WhatsApp",
  faq: [
    ["What documents do I need for Hajj or Umrah?", "A passport valid for at least 6 months and two recent photos.", "You also need a vaccination certificate as entry rules require, and women may need a travel permit. Our team helps you prepare everything step by step."],
    ["Are there packages for every budget?", "Yes, from three-star economy to five-star.", "Instalments are available depending on the program."],
    ["Do we travel by air or by land?", "It depends on the program. Most Umrah programs use direct flights.", "Some economy programs may go by land depending on the season. All options are licensed, comfortable and safe."],
    ["How do I book?", "On the website, on WhatsApp, or at one of our branches.", "You choose the program, we confirm the booking, then you receive your trip schedule."],
    ["Is there religious supervision during the trip?", "Yes, a specialist religious supervisor stays with the group throughout.", "They explain the rituals in detail, answer religious questions and accompany the group between sites."],
    ["What is the cancellation and refund policy?", "It depends on the airline and hotel conditions.", "We explain every detail before you pay."],
    ["Are transfers inside Saudi Arabia included?", "Yes, in every package.", "Airport transfers, transfers in Makkah and Madinah, and religious visits, in modern air-conditioned buses."],
    ["Are there services for women and older travellers?", "Yes, women supervisors and wheelchair support.", "Suitable rooms and extra comfort options are also available."],
    ["Why take the Mashaer train?", "It cuts travel time from 9 hours to 4 hours.", "It is more comfortable than buses and less tiring during the days of Hajj. It is available at extra cost."]],
  enH: "Start in three steps", steps: ["Choose the program that suits you", "Message us on WhatsApp to confirm", "Receive your full trip schedule"],
  enAlt: "Quba Mosque in Madinah at night",
  brH: "Branches",
  br: [["Cairo, main branch", "Abbasia, Al Moltaqa Towers, Tower A, 7th floor", 1], ["Ismailia", "Old University, Street 4, 3rd floor, opposite El Demeshky gate"]],
  confirm: "to confirm",
  ctH: "Contact", ct: [["Mobile", "01065541012"], ["WhatsApp", "01065541000"], ["Email", "info@missegypttravel.com"]], fb: "Facebook",
  lic: "Miss Egypt Travel, since 1987. Ministry of Tourism licence No. 683, Category A.", cred: "Photo credits (cropped and toned)"
}};

// [author, licence, source page of each photo used]
const CREDITS = [
 [
  "Saudi Press Agency",
  "CC BY-SA 4.0",
  [
   "https://commons.wikimedia.org/wiki/File:%D8%AC%D9%85%D9%88%D8%B9_%D9%85%D9%86_%D8%A7%D9%84%D9%85%D8%B9%D8%AA%D9%85%D8%B1%D9%8A%D9%86_%D8%AD%D9%88%D9%84_%D8%A7%D9%84%D9%83%D8%B9%D8%A8%D8%A9_%D8%AE%D9%84%D8%A7%D9%84_%D8%A5%D8%AD%D8%AF%D9%89_%D8%A7%D9%84%D8%B5%D9%84%D9%88%D8%A7%D8%AA_%D9%81%D9%8A_%D8%A7%D9%84%D9%85%D8%B3%D8%AC%D8%AF_%D8%A7%D9%84%D8%AD%D8%B1%D8%A7%D9%85_%D8%A8%D9%85%D9%83%D8%A9_%D8%A7%D9%84%D9%85%D9%83%D8%B1%D9%85%D8%A9_%D8%BA%D8%B1%D8%A8_%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A%D8%A9_%282026%29.jpg",
   "https://commons.wikimedia.org/wiki/File:Millions_Perform_Prayer_at_the_Grand_Mosque%2C_Makkah%2C_Saudi_Arabia_%282026%29.jpg",
   "https://commons.wikimedia.org/wiki/File:Kaaba_Door%2C_Makkah_%282025%29.jpg",
   "https://commons.wikimedia.org/wiki/File:Pilgrims_Continue_to_Perform_Hajj_Rituals_by_Circumambulating_the_Holy_Kaaba%2C_Makkah_%282026%29.jpg"
  ]
 ],
 [
  "Tevfik Teker",
  "CC BY 3.0",
  [
   "https://commons.wikimedia.org/wiki/File:Al-Masjid_al-Nabawi_-_panoramio.jpg",
   "https://commons.wikimedia.org/wiki/File:Courtyard_of_Al-Masjid_al-Nabawi_-_panoramio.jpg"
  ]
 ],
 [
  "Richard Mortel",
  "CC BY 2.0",
  [
   "https://commons.wikimedia.org/wiki/File:Courtyard_of_the_Great_Mosque_of_Mecca%2C_Saudi_Arabia_%281%29.jpg"
  ]
 ],
 [
  "Fahad Faisal",
  "CC BY-SA 4.0",
  [
   "https://commons.wikimedia.org/wiki/File:Jabal-e-Rehmat_Mount_of_Mercy.jpg"
  ]
 ],
 [
  "Diego Delso",
  "CC BY-SA 4.0",
  [
   "https://commons.wikimedia.org/wiki/File:Mezquita_de_Quba%2C_Medina%2C_Arabia_Saudita%2C_2025-05-22%2C_DD_13-15_HDR.jpg"
  ]
 ],
 [
  "Konevi",
  "CC0",
  [
   "https://commons.wikimedia.org/wiki/File:Al-Masjid_An-Nabawi_%28Bird%27s_Eye_View%29.jpg"
  ]
 ],
 [
  "Bjelica",
  "CC0",
  [
   "https://commons.wikimedia.org/wiki/File:Kaaba_at_night_in_2024.jpg"
  ]
 ]
];
