const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const S = { lang: location.hash === "#en" ? "en" : "ar", days: 10, room: 0, pg: 0, st: 0 };
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
let world = null;
const ext = 'target="_blank" rel="noopener"';
const ICO = {
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.3L3.5 20.5l1.6-4.5A8.4 8.4 0 1 1 20.5 11.6z"/><path d="M8.7 11.6h.01M12.1 11.6h.01M15.5 11.6h.01"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.2 7.900-8 9-4.800-1.100-8-4.500-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/></svg>',
  menu: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
};
const rings = () => { let o = ""; for (let i = 0; i < 15; i++) o += `<ellipse cx="1127" cy="575" rx="${790 + i * 92}" ry="${440 + i * 51}" stroke-width="1.2" opacity="${(.5 - i * .031).toFixed(2)}"/>`; return o; };

function priceRows(t) {
  const P = PRICES[S.days], L = S.lang;
  return P.rows.map(r => {
    const price = r.p[S.room].toLocaleString("en-US");
    const hotel = (h, n, b) => `${h ? h[L] : `<span class="todo">${t.confirmHotel}</span>`}<span class="sub">${t.nights(n)}${b ? (L === "ar" ? " " : " ") + t.bb : ""}</span>`;
    return `<tr><td class="l"><span class="lvl">${r.lvl[L]}</span>${r.bus ? `<span class="sub">${t.bus}</span>` : ""}</td>
      <td data-l="${t.cols[1]}">${hotel(r.mak, r.makN, r.makB)}</td><td data-l="${t.cols[2]}">${hotel(r.med, r.medN, r.medB)}</td>
      <td data-l="${t.cols[3]}"><span class="num">${price} <small>${t.egp}</small></span></td>
      <td><a class="link" ${ext} href="${wa(t.askMsg(t.days[S.days], t.rooms[S.room], r.lvl[L], price))}">${t.ask}</a></td></tr>`;
  }).join("");
}
function prices(t) {
  const P = PRICES[S.days];
  $("#pmeta").innerHTML = `<span>${P.air ? t.airY : t.airN}${P.lunch ? " " + t.lunch : ""}</span><span class="todo">${t.dated(P.month[S.lang])}</span>`;
  $("#prow").innerHTML = priceRows(t);
  $$("[data-day]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.day === S.days));
  $$("[data-room]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.room === S.room));
}
function programs(t) {
  $("#mosaic").innerHTML = (S.pg ? t.hajj : t.umrah).map(p => `<article class="pg"><img src="img/${p.img}.jpg" alt="${p.alt}" loading="lazy">${p.s ? `<span class="flag">${p.s}</span>` : ""}<div><h3 class="d">${p.t}</h3><p>${p.d}</p><a class="link" ${ext} href="${wa(t.pgMsg(p.t))}">${t.pgAsk}</a></div></article>`).join("");
  $$("[data-pg]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.pg === S.pg));
}
function stations(t) {
  $("#st").innerHTML = t.st.map((s, i) => `<li><button aria-expanded="${i === S.st}" data-st="${i}"><i></i>${s.t}</button>${i === S.st ? `<p>${s.d}</p>` : ""}</li>`).join("");
  $$(".pin").forEach((p, i) => { p.classList.toggle("on", i === S.st); p.firstChild.textContent = t.st[i].t; });
  $(".hint").textContent = t.drag; $("#stage").setAttribute("aria-label", t.scene);
}

function render() {
  const t = T[S.lang], root = document.documentElement; root.lang = S.lang; root.dir = t.dir;
  const stage = $("#stage"); document.body.append(stage);   // keep the 3D canvas alive while the page text is redrawn
  $("#app").innerHTML = `
<div class="prop">${t.proposal}</div>
<header><div class="in">
  <a class="logo" href="#top"><img src="img/logo.png" alt="${t.brand}" width="67" height="62"></a>
  <nav id="nav">${t.nav.map(n => `<a href="${n[0]}">${n[1]}</a>`).join("")}</nav>
  <button class="lang" id="lang" lang="${S.lang === "ar" ? "en" : "ar"}">${t.other}</button>
  <a class="btn gold" ${ext} href="${wa(t.hello)}">${ICO.chat}${t.book}</a>
  <button class="burger" id="burger" aria-label="${t.menu}" aria-expanded="false" aria-controls="nav">${ICO.menu}</button>
</div></header>
<main id="top">
<section class="hero"><svg class="rings" viewBox="0 0 1920 1078" aria-hidden="true">${rings()}</svg><div class="pic"></div>
  <div class="in"><div class="txt"><h1>${t.h1.map(x => `<span>${x}</span>`).join(" ")}</h1><p>${t.sub}</p>
  <div class="act"><a class="btn gold" href="#prices">${t.cta}</a><a class="btn line" ${ext} href="${wa(t.hello)}">${ICO.chat}${t.book}</a></div>
  <small>${ICO.shield}${t.heroNote}</small></div></div></section>
<section class="who"><div class="in"><h2>${t.whoQ}</h2><p>${t.whoA}</p></div></section>
<section class="prices" id="prices"><div class="in">
  <h2>${t.prH}</h2><p class="p" style="margin-top:14px">${t.prP}</p>
  <div class="pick"><fieldset><legend>${t.daysL}</legend><div class="seg">${Object.keys(t.days).map(d => `<button data-day="${d}">${t.days[d]}</button>`).join("")}</div></fieldset>
  <fieldset><legend>${t.roomL}</legend><div class="seg">${t.rooms.map((r, i) => `<button data-room="${i}">${r}</button>`).join("")}</div></fieldset></div>
  <div class="meta" id="pmeta" aria-live="polite"></div>
  <table><thead><tr>${t.cols.map(c => `<th scope="col">${c}</th>`).join("")}<th></th></tr></thead><tbody id="prow"></tbody></table>
</div></section>
<section class="programs" id="programs"><div class="in">
  <div class="top"><h2>${t.pgH}</h2><div class="seg">${t.pgTabs.map((x, i) => `<button data-pg="${i}">${x}</button>`).join("")}</div></div>
  <div class="mosaic" id="mosaic"></div>
</div></section>
<section class="haram" id="haram"><div class="in"><h2>${t.hrH}</h2><p class="p">${t.hrP}</p>
  <div class="guide"><ol id="st"></ol><div id="slot"></div></div></div></section>
<section class="madinah"><img src="img/madinah.jpg" alt="${t.mdAlt}"><div class="in"><div><h2>${t.mdH}</h2><p>${t.mdP}</p></div><div><h3 class="d">${t.msH}</h3><p>${t.msP}</p></div></div></section>
<section class="why" id="why"><div class="in"><img src="img/door.jpg" alt="${t.whAlt}" loading="lazy"><div><h2>${t.whH}</h2><dl>${t.why.map(w => `<dt>${w[0]}</dt><dd>${w[1]}</dd>`).join("")}</dl></div></div></section>
<section class="rev"><div class="in"><h2>${t.rvH}</h2><div class="g">${t.rv.map(r => `<blockquote><p>${r[0]}</p><footer>${r[1]}</footer></blockquote>`).join("")}</div>
  <div class="ph"><span class="todo">${t.licPh}</span><span class="todo">${t.gPh}</span></div></div></section>
<section class="faq" id="faq"><div class="in"><div class="side"><h2>${t.fqH}</h2><p>${t.fqP} <a class="link" ${ext} href="${wa(t.hello)}">${t.fqA}</a></p></div>
  <div>${t.faq.map((f, i) => `<details${i ? "" : " open"}><summary>${f[0]}</summary><p><strong>${f[1]}</strong> ${f[2]}</p></details>`).join("")}</div></div></section>
<section class="end"><img src="img/quba.jpg" alt="${t.enAlt}" loading="lazy"><div class="in"><h2>${t.enH}</h2><ol>${t.steps.map(s => `<li>${s}</li>`).join("")}</ol><a class="btn gold" ${ext} href="${wa(t.hello)}">${ICO.chat}${t.book}</a></div></section>
</main>
<footer class="foot" id="contact"><div class="in"><div class="g"><div class="logo"><img src="img/logo.png" alt="${t.brand}"></div>
  <div><h3>${t.brH}</h3><div class="brs">${t.br.map(b => `<div><strong>${b[0]}</strong>${b[1]}${b[2] ? ` <span class="todo">${t.confirm}</span>` : ""}</div>`).join("")}</div></div>
  <div><h3>${t.ctH}</h3>${t.ct.map((c, i) => `<div class="c"><span>${c[0]}</span><a dir="ltr" ${i === 1 ? ext : ""} href="${[`tel:+2${c[1]}`, wa(t.hello), `mailto:${c[1]}`][i]}">${c[1]}</a>${i === 2 ? `<span class="todo">${t.confirm}</span>` : ""}</div>`).join("")}<div class="c"><a ${ext} href="https://www.facebook.com/suezmiss">${t.fb}</a></div></div></div>
  <div class="base"><span>${t.lic}</span><span>${t.cred}: ${CREDITS.map(c => `<bdi>${c[0]} (${c[1]}) ${c[2].map((u, i) => `<a ${ext} href="${u}">${c[2].length > 1 ? i + 1 : S.lang === "ar" ? "المصدر" : "source"}</a>`).join(" ")}</bdi>`).join(S.lang === "ar" ? "، " : ", ")}</span></div></div></footer>
<div class="mbar"><a class="btn line" href="#prices">${t.nav[0][1]}</a><a class="btn gold" ${ext} href="${wa(t.hello)}">${ICO.chat}${t.book}</a></div>`;
  $("#slot").replaceWith(stage);
  prices(t); programs(t); stations(t); world && world.size();
}

// 3D stage: created once, reused in both languages
$("#stage").setAttribute("role", "img");
$("#stage").innerHTML = T.ar.st.map(() => '<div class="pin"><b></b></div>').join("") + '<span class="hint"></span>';

document.addEventListener("click", e => {
  const b = e.target.closest("button"), t = T[S.lang], d = b && b.dataset;
  if (e.target.closest("#nav a")) $("#nav").classList.remove("open");
  if (!b) return;
  if (b.id === "lang") { S.lang = S.lang === "ar" ? "en" : "ar"; render(); parent.postMessage({ lang: S.lang }, "*"); }
  else if (b.id === "burger") b.setAttribute("aria-expanded", $("#nav").classList.toggle("open"));
  else if (d.day) { S.days = +d.day; prices(t); }
  else if (d.room) { S.room = +d.room; prices(t); }
  else if (d.pg) { S.pg = +d.pg; programs(t); }
  else if (d.st) { S.st = +d.st; stations(t); $(`[data-st="${S.st}"]`).focus(); world && world.go(S.st); }
});
addEventListener("message", e => { const l = e.data && e.data.setLang; if (T[l] && l !== S.lang) { S.lang = l; render(); } });
render();
import("./scene.js").then(m => { world = m.start($("#stage"), { pins: $$(".pin") }); }).catch(() => $("#stage").classList.add("no3d"));
