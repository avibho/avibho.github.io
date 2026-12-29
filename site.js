/* Turns content.js into the page. The words live in content.js, not here. */
(() => {
const $ = id => document.getElementById(id);
if (typeof SITE === "undefined") {
  const p = document.createElement("p");
  p.className = "err";
  p.textContent = "The site could not read content.js. The usual cause is a missing quote mark or comma in the last edit. Undo that edit, or check the line named in the browser console.";
  $("main").append(p);
  return;
}
let S = SITE, editing = false;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const safe = u => /^(https?:\/\/|#|mailto:)/i.test(u) || /^[\w][\w ./-]*$/.test(u) ? u : "";
const link = (url, html) => safe(url || "") ? `<a href="${esc(safe(url))}">${html}</a>` : "";
const map = (a, f) => (a || []).map(f).join("");

/* In edit mode every piece of text carries its place in the content (data-p). */
const t = (path, value, hint = "Text") => editing ? `<span data-p="${path}" data-hint="${hint}" contenteditable="plaintext-only" spellcheck="true">${esc(value)}</span>` : esc(value);
const tools = path => editing ? `<span class="tools" data-item="${path}"></span>` : "";
const tint = name => name === "snow" ? "13 22 36" : "5 34 24";
const FILM = `<div class="film"><video muted loop playsinline preload="metadata" poster="art/lucy.jpg" aria-label="NASA's Lucy spacecraft turning slowly in space, with asteroid Donaldjohanson behind it"><source src="art/lucy.mp4" type="video/mp4"></video></div>`;
const FILMBAR = `<div class="filmbar"><button type="button" id="filmButton">Pause the animation</button><p>Asteroid Donaldjohanson, photographed by Lucy on April 20, 2025. Image credit: NASA/Goddard/SwRI/Johns Hopkins APL, contrast adjusted. Spacecraft animation made for this site from NASA's published dimensions and images. Not endorsed by NASA.</p></div>`;
const shade = (name, a = .5, b = .82) => name && /^[\w-]+$/.test(name) ? ` style="background-image:linear-gradient(rgb(${tint(name)}/${a}),rgb(${tint(name)}/${b})),url(art/${name}.jpg)${name === "snow" ? ";--soft:#f1f5fa" : ""}"` : "";

const titled = (x, p, tag = "h3") => {
  const inner = t(p + ".title", x.title, "Title");
  return x.title || editing ? `<${tag}>${!editing && !x.linkText && link(x.url, inner) || inner}</${tag}>` : "";
};
const more = x => x.linkText && x.url ? `<p class="go">${editing ? esc(x.linkText) : link(x.url, esc(x.linkText))}</p>` : "";
const card = (x, p) => `<article>${tools(p)}${titled(x, p)}${x.where || x.when || editing ? `<p class="meta">${t(p + ".where", x.where, "Place or role")}${(x.where && x.when) || editing ? "<br>" : ""}${t(p + ".when", x.when, "Dates")}</p>` : ""}${x.text || editing ? `<p>${t(p + ".text", x.text, "Description")}</p>` : ""}${more(x)}</article>`;
const bold = html => html.split(esc(S.name)).join(`<strong>${esc(S.name)}</strong>`);
/* A timeline entry is still ahead if its date ("June 2027") is after this month. */
const ahead = when => { const d = Date.parse("1 " + when), n = new Date(); return d > new Date(n.getFullYear(), n.getMonth(), 1).getTime(); };
const layouts = {
  setlist: (a, p) => `<ul class="setlist">${map(a, (x, i) => { const q = `${p}.${i}`; return `<li>${tools(q)}${titled(x, q)}${x.where || editing ? `<p class="by">${t(q + ".where", x.where, "Artist or place")}</p>` : ""}${x.text || editing ? `<p class="meta">${t(q + ".text", x.text, "Note")}</p>` : ""}${more(x)}</li>`; })}</ul>`,
  timeline: (a, p) => `<ol class="time">${map(a, (x, i) => { const q = `${p}.${i}`; return `<li class="${ahead(x.when) ? "ahead" : ""}">${tools(q)}<p class="when">${t(q + ".when", x.when, "Month and year")}</p>${titled(x, q)}${x.where || editing ? `<p class="meta">${t(q + ".where", x.where, "Place")}</p>` : ""}${x.text || editing ? `<p class="note">${t(q + ".text", x.text, "Note")}</p>` : ""}${more(x)}</li>`; })}</ol>`,
  text: (a, p) => `<div class="words">${map(a, (x, i) => `<p>${tools(`${p}.${i}`)}${t(`${p}.${i}.text`, x.text)}</p>`)}</div>`,
  lead: (a, p) => `<div class="lead">${map(a, (x, i) => card(x, `${p}.${i}`))}</div>`,
  cards: (a, p) => `<div class="cols">${map(a, (x, i) => card(x, `${p}.${i}`))}</div>`,
  papers: (a, p) => `<ol class="pubs">${map(a, (x, i) => { const q = `${p}.${i}`; return `<li><span class="year">${t(q + ".when", x.when, "Year")}</span><div>${tools(q)}${titled(x, q)}<p>${editing ? t(q + ".text", x.text, "Authors") : bold(esc(x.text))}</p><p class="meta">${t(q + ".where", x.where, "Journal")}</p></div></li>`; })}</ol>`,
  rows: (a, p) => `<ul class="rows">${map(a, (x, i) => { const q = `${p}.${i}`; return `<li><div>${tools(q)}${titled(x, q, "p")}${x.where || editing ? `<p class="meta">${t(q + ".where", x.where, "Place or detail")}</p>` : ""}${x.text || editing ? `<p class="meta">${t(q + ".text", x.text, "Note")}</p>` : ""}${more(x)}</div>${x.when || editing ? `<span class="meta when">${t(q + ".when", x.when, "Dates")}</span>` : ""}</li>`; })}</ul>`,
};
const cvLink = () => S.fullCv || ((S.links || []).find(l => /linkedin/i.test(l.url)) || {}).url;

function section(s, i) {
  const p = `sections.${i}`, listed = s.groups.filter(g => g.layout !== "text"), rows = listed.length === 2 && listed.every(g => g.layout === "rows");
  const groups = map(s.groups, (g, k) => `<div class="group${g.layout === "text" ? " full" : ""}">${g.title || (editing && g.layout === "rows") ? `<h3 class="sub">${t(`${p}.groups.${k}.title`, g.title, "Heading")}</h3>` : ""}${(layouts[g.layout] || layouts.cards)(g.items, `${p}.groups.${k}.items`)}${editing ? `<button type="button" class="add" data-add="${p}.groups.${k}">Add an entry</button>` : ""}</div>`);
  const cv = s.id === "cv" && cvLink() ? `<a class="button" href="${esc(safe(cvLink()))}">${S.fullCv ? "Open the full CV" : "Full CV on LinkedIn"}</a>` : "";
  const film = s.photo === "lucy";
  const wordsOnly = s.groups.every(g => g.layout === "text");
  return `<section id="${esc(s.id)}" class="${film ? "photo lucy" : s.photo ? "photo" : /^(cream|burgundy|rust|coffee|ember)$/.test(s.tone) ? s.tone : ""}${s.photo && wordsOnly ? " tall" : ""}${s.hidden ? " off" : ""}"${film ? "" : shade(s.photo, s.photo === "snow" ? .56 : .3, s.photo === "snow" ? .62 : .5)}>${film ? FILM : ""}${editing ? `<div class="bar" data-section="${i}"></div>` : ""}${s.title || editing ? `<h2>${t(p + ".title", s.title, "Section title")}</h2>` : ""}${s.intro || (editing && s.photo) ? `<p class="lede">${t(p + ".intro", s.intro, "Introduction")}</p>` : ""}${cv}<div class="${s.columns ? "columns" : rows ? "pair" : ""}">${groups}</div>${film ? FILMBAR : ""}</section>`;
}

/* Home, Interests and Features share this file: #interests and #features open the other two. */
const pageOf = id => S.pages[id] ? id : (S.sections.find(s => s.id === id) || {}).page || "home";
let page = "";
function render(keep) {
  const id = location.hash.slice(1), y = scrollY;
  const next = id === "edit" || id === "contact" ? page || "home" : pageOf(id), moved = next !== page;
  page = next;
  const P = S.pages[page], hero = $("hero");
  document.body.classList.toggle("sub-page", !!P);
  $("name").innerHTML = P ? t(`pages.${page}.title`, P.title) : t("name", S.name);
  document.title = P ? `${P.title}, ${S.name}` : S.name;
  hero.style.backgroundImage = `linear-gradient(rgb(4 30 21/.25),rgb(4 30 21/0) 45%,rgb(4 22 16/.35)),url(art/${P && /^[\w-]+$/.test(P.photo) ? P.photo : "night"}.jpg)`;
  $("headline").innerHTML = t("headline", S.headline);
  const face = $("portrait"), pic = !P && /^[\w-]+\.(jpe?g|png|webp)$/i.test(S.portrait || ""); face.hidden = !pic; if (pic && face.getAttribute("src") !== S.portrait) face.src = S.portrait;
  /* LinkedIn gets no separate link: Full CV opens it, and so does the word LinkedIn in the contact text. */
  const links = map((S.links || []).filter(l => !/linkedin/i.test(l.url)), l => link(l.url, esc(l.label)));
  $("links").innerHTML = link(cvLink(), "Full CV") + '<a href="#contact">Contact</a>' + links;
  $("clinks").innerHTML = links;
  for (const [k, a, b] of [["debris", "t1", "d1"], ["blackHoles", "t2", "d2"]]) { $(a).innerHTML = t(`core.${k}.title`, S.core[k].title); $(b).innerHTML = t(`core.${k}.text`, S.core[k].text); }
  $("nav").innerHTML = (P ? `<a href="#home">${esc(S.name)}</a>` : "") + map(S.sections.filter(s => s.page === "home" && s.nav && s.title && !s.hidden), s => `<a href="#${esc(s.id)}">${esc(s.title.replace(/ and .*/, "").replace(/^NASA Lucy Student Pipeline$/, "NASA Lucy"))}</a>`) + map(Object.keys(S.pages), k => `<a href="#${k}"${k === page ? ' aria-current="page"' : ""}>${esc(S.pages[k].title)}</a>`) + '<a href="#contact">Contact</a>';
  $("main").innerHTML = map(S.sections, (s, i) => s.page === page && (editing || !s.hidden) ? section(s, i) : "") + (editing ? '<p class="new"><button type="button" id="newSection">Add a section to this page</button></p>' : "");
  $("contact").setAttribute("style", shade(S.contact.photo, .15, .4).slice(8, -1));
  $("ct").innerHTML = t("contact.title", S.contact.title); $("cx").innerHTML = t("contact.text", S.contact.text);
  /* Without a contact form key there is no form, and the word LinkedIn in the text links to the profile. */
  const profile = (S.links || []).find(l => /linkedin/i.test(l.url));
  if (!editing && profile) $("cx").innerHTML = $("cx").innerHTML.replace("LinkedIn", link(profile.url, "LinkedIn"));
  $("form").hidden = !S.formKey; $("contact").classList.toggle("noform", !S.formKey);
  $("foot").innerHTML = `<p>© ${new Date().getFullYear()} ${esc(S.name)}. Background illustrations and animations were made for this site.</p>
<h2>Credits</h2><ul>
<li>Lucy section: photograph of asteroid Donaldjohanson, NASA/Goddard/SwRI/Johns Hopkins APL, contrast adjusted. The spacecraft is modeled on NASA's published dimensions and images. Not endorsed by NASA.</li>
<li>Orbital debris animation: illustrates the detection concept of <a href="https://www.nasa.gov/directorates/stmd/niac/niac-studies/addressing-key-challenges-to-mapping-sub-cm-orbital-debris-in-leo-via-plasma-soliton-detection/">Christine Hartzell, University of Maryland</a>, funded by NASA Innovative Advanced Concepts.</li>
<li>GW150914 recording: <a href="https://gwosc.org">Gravitational Wave Open Science Center</a>, a service of the LIGO Scientific, Virgo and KAGRA Collaborations, used under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> and filtered for display.</li>
<li>GW150914 model: TEOBResumS, <a href="https://arxiv.org/abs/1806.01772">Nagar et al. 2018</a>, run with LALSimulation. Masses, spin and redshift: GWTC-1, <a href="https://arxiv.org/abs/1811.12907">Abbott et al. 2019</a>.</li>
<li>Typeface: Schibsted Grotesk, SIL Open Font License.</li></ul>`;
  film();
  window.figures?.redraw();
  if (editing) window.editor?.decorate();
  if (keep) return scrollTo({ top: y, behavior: "instant" });
  const to = id && id !== "home" && !S.pages[id] && $(id);
  if (to) to.scrollIntoView(); else if (moved || id === "home" || S.pages[id]) scrollTo({ top: 0, behavior: "instant" });
}

/* The Lucy film plays only while it is on screen, and stays still for visitors who prefer less motion. */
let filmOff = matchMedia("(prefers-reduced-motion:reduce)").matches, watcher;
function film() {
  watcher?.disconnect();
  const v = document.querySelector(".film video"), b = $("filmButton");
  if (!v) return;
  const label = () => { b.textContent = filmOff ? "Play the animation" : "Pause the animation"; };
  b.onclick = () => { filmOff = !filmOff; filmOff ? v.pause() : v.play().catch(() => {}); label(); };
  watcher = new IntersectionObserver(e => { e[0].isIntersecting && !filmOff ? v.play().catch(() => {}) : v.pause(); }, { threshold: .15 });
  watcher.observe(v); label();
}

/* ---------- contact form: delivered by Web3Forms, so the inbox address is never on the site ---------- */
$("form").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, say = m => { $("sent").textContent = m; }, b = f.querySelector("button");
  if (!S.formKey) return say("This form isn't connected yet, so nothing was sent.");
  if (f.botcheck.value) return;
  b.disabled = true; say("Sending");
  try {
    const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: S.formKey, subject: `Website message from ${f.name.value}`, name: f.elements.name.value, email: f.email.value, message: f.message.value }) });
    if (!r.ok || !(await r.json()).success) throw 0;
    f.reset(); say("Message sent. Thank you.");
  } catch { say("The message didn't send. Check your connection and try again, or use LinkedIn."); }
  b.disabled = false;
});

/* ---------- editing: loaded only when asked for ---------- */
window.siteApp = {
  get content() { return S; },
  set content(v) { S = v; },
  get editing() { return editing; },
  set editing(v) { editing = v; },
  get page() { return page; },
  render, esc,
};
const load = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.body.append(s); });
let loading;
const edit = () => (loading ??= load("format.js").then(() => load("editor.js"))).then(() => window.editor.open());
addEventListener("hashchange", () => location.hash === "#edit" ? edit() : render());
render();
if (location.hash === "#edit") edit();

/* Private preview or a copy on your own computer: show the Edit button, and load edits saved in the preview. */
if (!location.hostname.endsWith("github.io")) {
  const b = document.createElement("button");
  b.id = "editButton"; b.type = "button"; b.textContent = "Edit this site"; b.onclick = edit;
  b.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:5;background:#79dcae;color:#06281b;box-shadow:0 2px 14px rgb(0 0 0/.4)";
  document.body.append(b);
  window.claude?.use?.("db").then(async db => {
    if (!db) return;
    window.siteApp.db = db;
    const s = await db.doc("site/content").get(), d = s.exists && s.data();
    if (d && d.rev === SITE.rev && !editing) { S = JSON.parse(d.json); render(true); }
  }).catch(() => {});
}
})();
