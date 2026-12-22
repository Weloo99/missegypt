const C = {
ar: { dir: "rtl", other: "English", title: "ميس إيجيبت للسياحة، مقترح الصفحة الرئيسية", tabs: ["التصميم الجديد", "قبل وبعد", "البحث والذكاء الاصطناعي"],
  note: "الصفحة تعمل فعلًا: اضغط على الأزرار وجرّب الأسعار والمجسم. أزرار الحجز تفتح واتساب برسالة جاهزة. الخانات الصفراء بيانات نحتاجها من الشركة.",
  bD: "كمبيوتر", bP: "موبايل", frame: "معاينة الصفحة الرئيسية", now: "الموقع الآن", next: "التصميم الجديد",
  baH: "قبل وبعد", baL: "خمس مشكلات في الموقع الحالي، وكيف يحلها التصميم الجديد.",
  ba: [
    ["الصورة الأولى غير واضحة، وزر الحجز بعيد", "صورة صغيرة (683 بكسل) ممدودة على عرض الشاشة، والكتابة جزء منها. وزر الحجز لا يظهر على اللابتوب إلا بعد النزول.", "صورة كبيرة وواضحة للكعبة المشرفة، وبجانبها جملة الشركة ورقم الترخيص وزر الأسعار وزر واتساب.", "b1", "a1"],
    ["الأسعار داخل صور صغيرة", "صفحة الباقات فيها ثلاث صور لمنشورات أغسطس وسبتمبر 2025. قراءتها صعبة على الموبايل، وجوجل لا يعتمد عليها كنص. وداخل كود الصفحة نص تجريبي قديم بأسعار بالدولار يمكن أن تقرأه محركات البحث.", "نفس البيانات في جدول حقيقي. الزائر يختار المدة ونوع الغرفة، فيرى اسم الفندق وسعر الفرد.", "b2", "a2"],
    ["7 من 10 أزرار حجز لا تفتح شيئًا", "أزرار «احجز رحلتك الآن» وبطاقات العمرة الثلاث لا تنقل الزائر إلى أي مكان. بطاقات الحج فقط هي التي تعمل.", "كل زر حجز يفتح واتساب برسالة مكتوب فيها اسم البرنامج. وعلى الموبايل زر واتساب ظاهر دائمًا.", "b3", "a3"],
    ["جدول المقارنة فارغ", "العناوين موجودة (الفندق، المسافة، الوجبات، السعر) بدون أي بيانات، وبخط كحلي على خلفية سوداء، فيبدو الموقع غير مكتمل.", "حل محله جدول الأسعار، ومعه مجسم ثلاثي الأبعاد يشرح أماكن الطواف. فكرة تجعل الزائر يبقى ويتذكر الشركة.", "b4", "a4"],
    ["معلومات مختلفة عن نفس الشركة", "سنوات الخبرة مكتوبة 15 و35 و40. والبريد مكتوب بشكل خاطئ. وأيقونتا تويتر وإنستجرام تفتحان صفحة فيسبوك. والفرع الرئيسي في القاهرة يظهر في المنشورات فقط.", "معلومة واحدة في كل مكان: منذ 1987، ترخيص 683، فئة (أ)، والفرعان معًا. نحتاج تأكيد الشركة على العناوين والبريد."]],
  gH: "جاهز لإجابات جوجل والذكاء الاصطناعي", gL: "عندما يسأل شخص ChatGPT أو جوجل عن شركة عمرة، نريد أن يجد إجابة واضحة من موقعكم ويذكر اسمكم. لا أحد يضمن الظهور، لكن هذه الخطوات تجعله أسهل.",
  g: [
    ["ما الموجود في التصميم", ["<b>تعريف قصير بالشركة:</b> فقرة «من هي ميس إيجيبت؟» فيها الترخيص وسنة التأسيس والفروع، وتصلح للاقتباس كما هي.", "<b>9 أسئلة وأجوبة:</b> كل إجابة تبدأ بجملة مباشرة، وبعدها التفاصيل.", "<b>أسعار وفنادق مكتوبة كنص</b> بدل الصور.", "<b>عنوان رئيسي واحد</b>، وتحته عناوين واضحة لكل قسم، ووصف لكل صورة."]],
    ["ما نضيفه عند التنفيذ", ["<b>TravelAgency:</b> بيانات الشركة: الاسم والترخيص والفروع والهاتف.", "<b>TouristTrip:</b> بيانات كل برنامج: المدة ومكان الإقامة. السعر يُضاف بعد تأكيده فقط.", "<b>FAQPage:</b> الأسئلة والأجوبة بصيغة تفهمها محركات البحث. جوجل قلل عرضها كقائمة في النتائج، لكنها ما زالت توضح المحتوى.", "<b>لغة الصفحة:</b> الموقع الحالي معرّف كإنجليزي رغم أنه عربي. نصححها ونربط النسختين العربية والإنجليزية.", "<b>حذف النص التجريبي</b> الموجود في كود صفحة الباقات."]],
    ["العربية والإنجليزية", ["الصفحة تفتح بالعربية من اليمين لليسار، لأن عملاء الحج والعمرة في مصر يبحثون بالعربية.", "زر «English» يعرض نفس الصفحة بالإنجليزية من اليسار لليمين."]]],
  sample: "مثال مختصر من الكود", sampleP: "ما بين القوسين [ ] ينتظر تأكيد الشركة." },
en: { dir: "ltr", other: "العربية", title: "Miss Egypt Travel, homepage proposal", tabs: ["New design", "Before and after", "Search and AI"],
  note: "The page works: press the buttons, try the prices and turn the 3D model. Booking buttons open WhatsApp with a ready message. Yellow tags mark details we need from the company.",
  bD: "Desktop", bP: "Phone", frame: "Homepage preview", now: "Website today", next: "New design",
  baH: "Before and after", baL: "Five problems on the current website, and how the new design fixes them.",
  ba: [
    ["The first picture is blurry and the booking button is out of view", "A small photo (683 pixels wide) is stretched across the screen, with its text as part of the picture. On a laptop, the booking button only appears after scrolling.", "A large, sharp photo of the Kaaba, with the company's own line, licence number, a prices button and a WhatsApp button beside it.", "b1", "a1e"],
    ["Prices are locked inside small pictures", "The packages page shows three flyer pictures from August and September 2025. They are hard to read on a phone, and Google does not rely on them as text. The page code also holds old sample text with dollar prices that search tools can read.", "The same details in a real table. Visitors choose the trip length and room type, then see the hotel name and the price per person.", "b2", "a2e"],
    ["7 of 10 booking buttons open nothing", "The “Book your trip now” buttons and all three Umrah cards lead nowhere. Only the Hajj cards work.", "Every booking button opens WhatsApp with a message that names the program. On phones a WhatsApp button is always in view.", "b3", "a3e"],
    ["The comparison table is empty", "The headings are there (hotel, distance, meals, price) with no details, in dark blue on black, so the site looks unfinished.", "The price table takes its place, together with a 3D model that explains the places of tawaf. It gives visitors a reason to stay and remember the company.", "b4", "a4e"],
    ["Different facts about the same company", "Experience is written as 15, 35 and 40 years. The email address is written wrongly. The Twitter and Instagram icons both open Facebook. The main Cairo branch appears only on the flyers.", "One set of facts everywhere: since 1987, licence 683, Category A, and both branches. We need the company to confirm the addresses and email."]],
  gH: "Ready for Google and AI answers", gL: "When someone asks ChatGPT or Google about an Umrah company, we want them to find a clear answer on your site and mention your name. Nobody can guarantee it, but these steps make it easier.",
  g: [
    ["What the design already has", ["<b>A short company answer:</b> “Who is Miss Egypt Travel?” gives the licence, founding year and branches in a form that can be quoted as it is.", "<b>9 questions and answers:</b> each answer starts with one direct sentence, then the details.", "<b>Prices and hotels as text</b> instead of pictures.", "<b>One main heading</b>, clear headings for each section, and a description for every photo."]],
    ["What we add when it is built", ["<b>TravelAgency:</b> company details: name, licence, branches and phone.", "<b>TouristTrip:</b> details of each program: length and where you stay. Prices are added only after they are confirmed.", "<b>FAQPage:</b> the questions and answers in a form search tools understand. Google now rarely shows them as a list in results, but they still make the content clear.", "<b>Page language:</b> the current site is marked as English although it is Arabic. We correct that and link the Arabic and English versions.", "<b>Remove the sample text</b> left in the packages page code."]],
    ["Arabic and English", ["The page opens in Arabic, right to left, because Hajj and Umrah customers in Egypt search in Arabic.", "The “English” button shows the same page in English, left to right."]]],
  sample: "Short code example", sampleP: "Items in [ ] wait for the company to confirm." }
};
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "TravelAgency", "@id": "https://missegypttravel.com/#agency", "name": "ميس إيجيبت للسياحة", "alternateName": "Miss Egypt Travel",
      "url": "https://missegypttravel.com/", "foundingDate": "1987", "telephone": "+201065541012",
      "identifier": { "@type": "PropertyValue", "name": "Egyptian Ministry of Tourism licence", "value": "683" },
      "address": [{ "@type": "PostalAddress", "addressLocality": "القاهرة", "streetAddress": "[العباسية، أبراج الملتقى، برج أ]", "addressCountry": "EG" },
        { "@type": "PostalAddress", "addressLocality": "الإسماعيلية", "streetAddress": "[الجامعة القديمة، شارع 4]", "addressCountry": "EG" }] },
    { "@type": "TouristTrip", "name": "عمرة 10 أيام", "description": "5 ليالي في مكة و4 ليالي في المدينة، مع إشراف ديني وإداري.",
      "touristType": "Umrah", "provider": { "@id": "https://missegypttravel.com/#agency" } },
    { "@type": "FAQPage", "inLanguage": "ar", "mainEntity": [{ "@type": "Question", "name": "ما هي المستندات المطلوبة للحج أو العمرة؟",
      "acceptedAnswer": { "@type": "Answer", "text": "جواز سفر ساري 6 شهور على الأقل، وصورتان شخصيتان حديثتان." } }] }
  ]
};
const $ = s => document.querySelector(s), IDS = ["design", "compare", "search"];
let lang = "ar", phone = false;
const sync = () => $("#fr").contentWindow && $("#fr").contentWindow.postMessage({ setLang: lang }, "*");

function show() {
  const id = IDS.includes(location.hash.slice(1)) ? location.hash.slice(1) : IDS[0];
  IDS.forEach(x => { $("#p-" + x).hidden = x !== id; });
  [...$("#tabs").children].forEach((b, i) => b.setAttribute("aria-pressed", IDS[i] === id));
}
function device() { $("#dev").classList.toggle("phone", phone); $("#bD").setAttribute("aria-pressed", !phone); $("#bP").setAttribute("aria-pressed", phone); }
function render() {
  const t = C[lang], r = document.documentElement; r.lang = lang; r.dir = t.dir;
  $("#title").textContent = t.title; $("#note").textContent = t.note; $("#bD").textContent = t.bD; $("#bP").textContent = t.bP;
  $("#lang").textContent = t.other; $("#fr").title = t.frame;
  $("#tabs").innerHTML = t.tabs.map((x, i) => `<button data-id="${IDS[i]}">${x}</button>`).join("");
  const img = (s, a) => s ? `<img src="ba/${s}.jpg" alt="${a}">` : "";
  $("#p-compare").innerHTML = `<h2>${t.baH}</h2><p class="lead">${t.baL}</p>` + t.ba.map(b => `<article><h3>${b[0]}</h3><div class="two"><div>${img(b[3], t.now + ": " + b[0])}<h4>${t.now}</h4><p>${b[1]}</p></div><div class="n">${img(b[4], t.next)}<h4>${t.next}</h4><p>${b[2]}</p></div></div></article>`).join("");
  $("#p-search").innerHTML = `<h2>${t.gH}</h2><p class="lead">${t.gL}</p>` + t.g.map(g => `<div class="txt"><h3>${g[0]}</h3><ul>${g[1].map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("") + `<div class="txt"><h3>${t.sample}</h3><p>${t.sampleP}</p><pre></pre></div>`;
  $("pre").textContent = JSON.stringify(SCHEMA, null, 2);
  show(); device();
}
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.id) { location.hash = b.dataset.id; scrollTo(0, 0); }
  else if (b.id === "lang") { lang = lang === "ar" ? "en" : "ar"; render(); sync(); }
  else { phone = b.id === "bP"; device(); }
});
addEventListener("hashchange", show);
addEventListener("message", e => { if (e.source === $("#fr").contentWindow && C[e.data.lang] && e.data.lang !== lang) { lang = e.data.lang; render(); } });
$("#fr").addEventListener("load", sync);
render(); sync();
