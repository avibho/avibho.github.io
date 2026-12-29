/* The on-page editor. Visitors never load this file unless they open #edit,
   and nobody can publish without a GitHub token for the repository. */
(() => {
const A = window.siteApp, copy = x => JSON.parse(JSON.stringify(x));
const get = (o, p) => p.split(".").reduce((a, k) => a[k], o);
const set = (o, p, v) => { const k = p.split("."), l = k.pop(); get(o, k.join(".") || "")[l] = v; };
const setAt = (p, v) => p.includes(".") ? set(A.content, p, v) : (A.content[p] = v);
const el = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
let undo = [], dirty = false, bar, note;

document.head.append(el("style", { textContent: `
#editbar{position:fixed;inset:auto 0 0 0;z-index:9;background:#06281b;color:#fff;padding:10px 16px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:15px;box-shadow:0 -2px 16px rgb(0 0 0/.35)}
#editbar button{background:#1d5c45;color:#fff;font-size:15px}#editbar .main{background:#79dcae;color:#06281b}#editbar button:disabled{opacity:.45;cursor:default}
#editbar p{flex:1 1 200px;font-size:15px}
body.edit{padding-bottom:120px}body.edit #editButton{display:none}
[data-p]{outline:1px dashed color-mix(in srgb,currentColor 45%,transparent);outline-offset:3px;border-radius:2px;cursor:text;min-width:3em;display:inline-block;max-width:100%}
[data-p]:focus{outline:2px solid #2fae7d}[data-p]:empty::before{content:attr(data-hint);opacity:.55}
.tools,.bar{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px}
.tools button,.bar button,.add{min-height:32px;padding:3px 10px;font-size:13px;font-weight:500;background:#17553f;color:#fff;text-shadow:none}
.bar{margin-bottom:18px}.bar button{background:#0d3b2b;outline:1px solid #79dcae}
.add{margin-top:14px}.new{padding:32px 5vw;text-align:center}.off{opacity:.55}
dialog.ed{border:0;border-radius:4px;padding:24px;width:min(560px,92vw);background:var(--bg);color:var(--ink)}dialog.ed::backdrop{background:rgb(3 20 14/.65)}
dialog.ed h2{font-size:26px;margin-bottom:12px}dialog.ed p{margin-bottom:12px;font-size:15px}
dialog.ed form input,dialog.ed form select{color:var(--ink);background:var(--bg);border:1px solid var(--soft);min-height:44px;font:inherit;font-size:16px;padding:8px 10px;border-radius:3px}
dialog.ed .row{display:flex;flex-wrap:wrap;gap:8px}dialog.ed form .row button{background:var(--head);color:var(--bg)}dialog.ed form .row .quiet{background:none;color:inherit;outline:1px solid var(--soft)}` }));

const say = m => { note.textContent = m; };
/* Every change goes through here, so Undo can step back. */
function change(fn) { undo.push(JSON.stringify(A.content)); if (undo.length > 100) undo.shift(); fn(); mark(); A.render(true); }
function mark() { dirty = true; say("You have unsaved changes."); bar.querySelector("#undo").disabled = !undo.length; }

function ask(title, intro, fields, action) {
  return new Promise(done => {
    const f = el("form", { method: "dialog" }), d = el("dialog", { className: "ed" }, el("h2", { textContent: title }), ...[].concat(intro || []).map(x => typeof x === "string" ? el("p", { textContent: x }) : x), f);
    for (const x of fields) {
      const i = x.options ? el("select", { id: "ed-" + x.key }, ...x.options.map(o => el("option", { value: o[0], textContent: o[1], selected: o[0] === x.value }))) : el("input", { id: "ed-" + x.key, type: x.type || "text", value: x.value || "", placeholder: x.hint || "", autocomplete: "off" });
      f.append(el("label", {}, x.label, i));
    }
    const no = el("button", { type: "button", className: "quiet", textContent: "Cancel" });
    f.append(el("div", { className: "row" }, el("button", { type: "submit", textContent: action || "Done" }), no));
    let result = null;
    no.onclick = () => d.close();
    f.onsubmit = () => { result = Object.fromEntries(fields.map(x => [x.key, d.querySelector("#ed-" + x.key).value.trim()])); };
    d.onclose = () => { d.remove(); done(result); };
    document.body.append(d); d.showModal();
  });
}
const PHOTOS = [["", "No background"], ["night", "Milky Way over forest"], ["ridges", "Mountain ridges"], ["snow", "Snowy ridges"], ["contours", "Topographic map"], ["trails", "Star trails"], ["limb", "Earth from orbit"], ["trojans", "Trojan asteroids"], ["lucy", "Lucy spacecraft film"]];
const move = (list, i, by) => { const j = i + by; if (j >= 0 && j < list.length) list.splice(j, 0, list.splice(i, 1)[0]); };
/* Sections move past the nearest neighbour on the same page. */
const moveSection = (i, by) => { const a = A.content.sections; let j = i + by; while (a[j] && a[j].page !== a[i].page) j += by; if (a[j]) a.splice(j, 0, a.splice(i, 1)[0]); };
const button = (label, fn, name) => { const b = el("button", { type: "button", textContent: label, onclick: fn }); if (name) b.setAttribute("aria-label", `${label}: ${name}`); return b; };

function decorate() {
  document.querySelectorAll(".tools[data-item]").forEach(h => {
    const p = h.dataset.item, cut = p.lastIndexOf("."), list = p.slice(0, cut), i = +p.slice(cut + 1), x = get(A.content, p), n = x.title || x.text || "new entry";
    h.append(button("Up", () => change(() => move(get(A.content, list), i, -1)), n), button("Down", () => change(() => move(get(A.content, list), i, 1)), n),
      button(x.url ? "Edit link" : "Add link", async () => {
        const r = await ask("Link", "Paste the full address, starting with https://. Leave it empty to remove the link.", [{ key: "url", label: "Address", value: x.url }, { key: "linkText", label: "Link words (optional; otherwise the title is the link)", value: x.linkText }]);
        if (r) change(() => Object.assign(get(A.content, p), r));
      }, n), button("Remove", () => change(() => get(A.content, list).splice(i, 1)), n));
  });
  document.querySelectorAll("[data-add]").forEach(b => b.onclick = () => change(() => get(A.content, b.dataset.add).items.push({ title: "", where: "", when: "", text: "", url: "", linkText: "" })));
  document.querySelectorAll(".bar[data-section]").forEach(h => {
    const i = +h.dataset.section, s = A.content.sections[i], n = s.title || "introduction";
    h.append(button("Move section up", () => change(() => moveSection(i, -1)), n), button("Move section down", () => change(() => moveSection(i, 1)), n),
      button(s.hidden ? "Show section" : "Hide section", () => change(() => { A.content.sections[i].hidden = !s.hidden; }), n),
      button("Background", async () => { const r = await ask("Background", "", [{ key: "photo", label: "Illustration", value: s.photo, options: PHOTOS }, { key: "tone", label: "Color, used when there is no illustration", value: s.tone || "", options: [["", "White"], ["cream", "Off-white"], ["burgundy", "Burgundy"], ["rust", "Burnt orange"], ["coffee", "Coffee brown"], ["ember", "Coffee to burnt orange gradient"]] }]); if (r) change(() => Object.assign(A.content.sections[i], r)); }, n),
      button("Remove section", () => change(() => A.content.sections.splice(i, 1)), n));
  });
  const add = document.getElementById("newSection");
  if (add) add.onclick = async () => {
    const r = await ask("New section", "", [{ key: "title", label: "Section title" }, { key: "layout", label: "Style", value: "cards", options: [["cards", "Entries with descriptions"], ["rows", "Compact list with dates"], ["timeline", "Timeline"], ["setlist", "List with a detail on the right"], ["text", "Paragraphs"]] }], "Add section");
    if (!r || !r.title) return;
    change(() => {
      const all = A.content.sections, base = r.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section"; let id = base, k = 2;
      while (all.some(s => s.id === id) || A.content.pages[id] || document.getElementById(id)) id = `${base}-${k++}`;
      all.push({ id, title: r.title, page: A.page, nav: true, hidden: false, photo: "", intro: "", groups: [{ title: "", layout: r.layout, items: [{ title: "", where: "", when: "", text: "", url: "", linkText: "" }] }] });
    });
  };
}

document.addEventListener("focusin", e => { const p = e.target.dataset?.p; if (p && A.editing) e.target.dataset.before = JSON.stringify(A.content); });
document.addEventListener("input", e => {
  const n = e.target, p = n.dataset?.p;
  if (!p || !A.editing) return;
  if (n.dataset.before) { undo.push(n.dataset.before); delete n.dataset.before; }
  setAt(p, n.textContent.replace(/[\s\u00a0]*\n[\s\u00a0]*|[ \u00a0]{4,}/g, "\n").trim()); mark();
});
document.addEventListener("keydown", e => { if (e.target.dataset?.p && e.key === "Enter" && !e.shiftKey) { e.preventDefault(); e.target.blur(); } });
addEventListener("beforeunload", e => { if (dirty) e.preventDefault(); });

async function savePreview() {
  say("Saving");
  try { await A.db.doc("site/content").set({ rev: A.content.rev, json: JSON.stringify(A.content), at: new Date().toISOString() }); dirty = false; say("Saved to your private preview. Ask Claude for a fresh copy of the files when you want these changes on GitHub."); }
  catch { say("Not saved. Your changes are still on this page. Try Save again."); }
}
function download() {
  const a = el("a", { href: URL.createObjectURL(new Blob([siteFile(A.content)], { type: "text/javascript" })), download: "content.js" });
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); dirty = false;
  say("Downloaded content.js. Put it in your site's folder, or upload it to your repository, in place of the old one.");
}
let token = "";   /* kept in this tab only, never stored */
async function publish() {
  if (!token) {
    const how = el("p", {}, "Paste a GitHub token that can write to this one repository. ", el("a", { href: "https://github.com/settings/personal-access-tokens/new", target: "_blank", rel: "noopener", textContent: "Create one on GitHub" }), ": choose Only select repositories, pick your site, then set Contents to Read and write.");
    const r = await ask("Publish to GitHub", [how, "The token is used in this tab only and is forgotten when you close it. Let your password manager keep it."], [{ key: "token", label: "GitHub token", type: "password" }], "Publish");
    if (!r || !r.token) return;
    token = r.token;
  }
  say("Publishing");
  const url = `https://api.github.com/repos/${A.content.repo}/contents/content.js`, headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" };
  try {
    const now = await fetch(url, { headers, cache: "no-store" });
    if (now.status === 401 || now.status === 403 || now.status === 404) { token = ""; throw "GitHub didn't accept that token for this repository. Check its access and try again."; }
    if (!now.ok) throw "GitHub isn't responding. Your changes are still here, so try again shortly.";
    const bytes = new TextEncoder().encode(siteFile(A.content)); let bin = ""; for (const b of bytes) bin += String.fromCharCode(b);
    const put = await fetch(url, { method: "PUT", headers, body: JSON.stringify({ message: "Update site content", content: btoa(bin), sha: (await now.json()).sha }) });
    if (put.status === 401 || put.status === 403 || put.status === 404) { token = ""; throw "That token can read the repository but not change it. Set Contents to Read and write."; }
    if (!put.ok) throw "GitHub didn't save the change. Try again.";
    dirty = false; say("Published. The live site updates in a minute or two.");
  } catch (m) { say(typeof m === "string" ? m : "Couldn't reach GitHub. Your changes are still on this page."); }
}
async function settings() {
  const c = A.content, l = n => (c.links.find(x => x.label === n) || {}).url;
  const r = await ask("Site settings", "The form key comes from web3forms.com: enter your email there and it sends you a key. The key is safe to publish; your email address stays hidden.", [
    { key: "formKey", label: "Contact form key (leave empty for no form)", value: c.formKey }, { key: "fullCv", label: "Full CV file or link", value: c.fullCv, hint: "cv.pdf" }, { key: "portrait", label: "Portrait file", value: c.portrait, hint: "portrait.jpg" },
    ...["GitHub", "ORCID", "LinkedIn", "Google Scholar"].map(n => ({ key: n, label: n, value: l(n) }))]);
  if (!r) return;
  change(() => { const { formKey, fullCv, portrait, ...links } = r; Object.assign(A.content, { formKey, fullCv, portrait, links: [...A.content.links.filter(x => !(x.label in links)), ...Object.entries(links).filter(e => e[1]).map(([label, url]) => ({ label, url }))] }); });
}

function open() {
  if (A.editing) return;
  A.editing = true; document.body.classList.add("edit");
  if (!bar) {
    note = el("p", {});
    note.setAttribute("role", "status");
    const keep = A.db ? [el("button", { type: "button", className: "main", textContent: "Save", onclick: savePreview })] : [...(location.protocol === "file:" ? [] : [el("button", { type: "button", className: "main", textContent: "Publish to GitHub", onclick: publish })]), el("button", { type: "button", textContent: "Download content.js", onclick: download })];
    bar = el("div", { id: "editbar" }, note, el("button", { type: "button", id: "undo", textContent: "Undo", disabled: true, onclick: () => { if (undo.length) { A.content = JSON.parse(undo.pop()); mark(); A.render(true); } } }),
      el("button", { type: "button", textContent: "Settings", onclick: settings }), ...keep,
      el("button", { type: "button", textContent: "Finish", onclick: () => { A.editing = false; document.body.classList.remove("edit"); bar.hidden = true; bar.style.display = "none"; if (location.hash === "#edit") history.replaceState(null, "", location.pathname); A.render(true); } }));
    document.body.append(bar);
  }
  bar.hidden = false; bar.style.display = "";
  say(dirty ? "You have unsaved changes." : "Click any outlined text to change it.");
  A.render(true);
}
window.editor = { open, decorate };
})();
