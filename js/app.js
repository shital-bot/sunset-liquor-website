(() => {
const C = window.CONFIG, P = window.PRODUCTS || [], $ = s => document.querySelector(s);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
const wa = msg => `https://wa.me/${C.whatsapp.replace(/\D/g,"")}?text=${encodeURIComponent(msg)}`;
const link = (a, msg) => { a.href = wa(msg); a.target = "_blank"; a.rel = "noopener"; return a; };
const hello = `Hello ${C.brand}, I would like to enquire about your selection. Could you please assist me?`;
const enquiry = p => p.auto ? `Hello ${C.brand}, I am interested in ${p.name}, shown here: ${new URL("assets/products/" + p.image, location.href).href} Could you please confirm the product, price and availability? Thank you.` : `Hello ${C.brand}, I am interested in ${p.name}${p.size ? ` (${p.size})` : ""}. Could you please confirm its price and availability, and how I can purchase it? Thank you.`;
document.querySelectorAll("[data-wa]").forEach(a => link(a, a.dataset.wa || hello));

/* Age gate */
const age = $("#age");
const store = C.ageRememberDays > 0 ? localStorage : sessionStorage;
const read = () => { try { return Number(store.getItem("ageOK")) || 0; } catch { return 0; } };
const save = (k, v) => { try { store.setItem(k, v); } catch {} };
const denied = () => { try { return sessionStorage.getItem("ageNo"); } catch { return null; } };
const block = () => { $("#ageAsk").hidden = true; $("#ageNo").hidden = false; };
function enter() {
  document.body.classList.remove("locked");
  if (age.open) age.close();
  const img = new Image(), offer = $("#offer");
  img.onload = () => { offer.querySelector("img").src = img.src; offer.showModal(); route(); };
  img.onerror = route;
  img.src = `${C.offerImage}?v=${Date.now()}`;   // always fetch the latest file
}
const ages = Object.values(C.provinces), max = Math.max(...ages), min = Math.min(...ages);
const lower = Object.keys(C.provinces).filter(n => C.provinces[n] === min);
$("#ageQ").textContent = `Are you of legal drinking age? You must be ${max} or older` +
  (min < max ? ` (${min} or older in ${new Intl.ListFormat("en-CA").format(lower)}).` : ".");
$("#yes").onclick = () => { save("ageOK", Date.now() + (C.ageRememberDays || 1) * 864e5); enter(); };
$("#no").onclick = () => { try { sessionStorage.setItem("ageNo", "1"); } catch {} block(); };
age.addEventListener("cancel", e => e.preventDefault());
age.addEventListener("close", () => { if (document.body.classList.contains("locked")) age.showModal(); });
$("#offer .x").onclick = () => $("#offer").close();

/* Catalogue */
const photo = p => {
  const i = el("img"); i.alt = p.auto ? "Product photo" : p.name;
  i.onload = () => { const r = i.naturalWidth / i.naturalHeight; i.classList.toggle("fill", r > .9 && r < 1.1); }; i.loading = "lazy"; i.decoding = "async";
  i.onerror = () => { i.onerror = null; i.src = "assets/logo/logo.png"; };
  i.src = p.image ? `assets/products/${encodeURIComponent(p.image)}` : "assets/logo/logo.png";
  return i;
};
const enquireBtn = p => link(el("a", "Enquire", "btn-sun"), enquiry(p));
function render(cat) {
  const list = P.filter(p => cat === "All" || p.category === cat);
  $("#grid").replaceChildren(...list.map(p => {
    const card = el("article", "", "item-card"), shot = el("button", "", "shot");
    shot.setAttribute("aria-label", p.auto ? "View product" : `View ${p.name}`); shot.append(photo(p));
    shot.onclick = () => location.hash = "product/" + p.id;
    card.append(shot);
    if (!p.auto) card.append(el("h3", p.name), el("p", [p.category, p.size, p.price].filter(Boolean).join(", ")));
    return card;
  }));
  if (!list.length) {
    const box = el("div", "", "empty");
    box.append(el("h3", "Ask us what's on the shelf"), el("p", "Message us for the current selection."), link(el("a", "Enquire", "btn-sun"), hello));
    $("#grid").append(box);
  }
  document.querySelectorAll("#filters button").forEach(b => b.setAttribute("aria-pressed", b.textContent === cat));
}
const cats = [...new Set(P.map(p => p.category).filter(Boolean))];
if (cats.length > 1) ["All", ...cats].forEach(c => { const b = el("button", c); b.onclick = () => render(c); $("#filters").append(b); });
/* Show every assets/products/imageN.png, skipping missing numbers.
   An entry in products.js with the same image name supplies its details. */
const MAX_IMAGES = 100;
const exists = file => new Promise(done => {
  const i = new Image(); i.onload = () => done(file); i.onerror = () => done(null);
  i.src = "assets/products/" + file;
});
$("#grid").textContent = "Loading the collection…";
Promise.all(Array.from({ length: MAX_IMAGES }, (_, n) => exists(`image${n + 1}.png`))).then(files => {
  const listed = new Set(P.map(p => p.image));
  files.filter(f => f && !listed.has(f)).forEach(f => {
    const n = f.match(/\d+/)[0];
    P.push({ id: "item-" + n, name: "Item " + n, image: f, auto: true });
  });
  render("All"); route();
});

/* Product detail: #product/id is shareable */
const detail = $("#detail");
function route() {
  if (document.body.classList.contains("locked") || $("#offer").open) return;
  const p = P.find(p => location.hash === "#product/" + p.id);
  if (!p) { if (detail.open) detail.close(); return; }
  const x = el("button", "×", "x"), big = el("div", "", "big-photo"), info = el("div"), h = el("h2", p.auto ? "Ask us about this one" : p.name), dl = el("dl");
  x.setAttribute("aria-label", "Close"); x.onclick = () => detail.close(); h.id = "dName"; big.append(photo(p));
  const rows = { Brand:p.brand, Category:p.category, ABV:p.abv, "Bottle size":p.size, Price:p.price, "Tasting notes":p.tastingNotes, Ingredients:p.ingredients, ...p.specs };
  for (const [k, v] of Object.entries(rows)) if (v) dl.append(el("dt", k), el("dd", v));
  info.append(h, el("p", p.description), dl, enquireBtn(p));
  const wrap = el("div", "", "split"); wrap.append(big, info);
  detail.replaceChildren(x, wrap); if (!detail.open) detail.showModal();
}
detail.addEventListener("close", () => { if (location.hash.startsWith("#product/")) history.replaceState(null, "", "#collection"); });
addEventListener("hashchange", route);
$("#offer").addEventListener("close", route);

/* Sunset scroll, stars, reveals */
{
  var nav = document.getElementById('nav'), hero = document.getElementById('top'), pin = document.getElementById('pin');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover)').matches;

  // sky colours: noon gold -> ember -> magenta dusk -> night
  var top = [[255,179,71],[255,122,60],[150,40,110],[18,9,40]];
  var bot = [[255,106,43],[230,70,80],[90,30,110],[40,16,70]];
  function mix(stops, t) {
    var p = t * (stops.length - 1), i = Math.min(Math.floor(p), stops.length - 2), f = p - i;
    return 'rgb(' + stops[i].map(function (c, k) { return Math.round(c + (stops[i + 1][k] - c) * f); }).join(',') + ')';
  }

  // statement words light up on scroll
  var st = document.getElementById('statement'), spans = [];
  if (st) {
    var words = st.textContent.trim().split(/\s+/);
    st.setAttribute('aria-label', st.textContent.trim());
    st.innerHTML = words.map(function (w) { return '<span class="w" aria-hidden="true">' + w + '</span>'; }).join(' ');
    spans = st.querySelectorAll('.w');
  }

  function onScroll() {
    var y = window.scrollY, h = window.innerHeight;
    nav.classList.toggle('solid', y > h * 0.5);
    var t = still ? 0.55 : Math.max(0, Math.min(1, y / (hero.offsetHeight - h)));
    pin.style.setProperty('--t', t.toFixed(3));
    pin.style.setProperty('--sky1', mix(top, t));
    pin.style.setProperty('--sky2', mix(bot, t));
    hero.classList.toggle('late', t > 0.6);
    if (st) {
      var r = st.getBoundingClientRect();
      var p = still ? 1 : Math.max(0, Math.min(1, (h * 0.8 - r.top) / (r.height + h * 0.25)));
      var n = Math.round(p * spans.length);
      spans.forEach(function (s, i) { s.classList.toggle('lit', i < n); });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  // stars
  var stars = document.getElementById('stars');
  for (var i = 0; i < 90; i++) {
    var s = document.createElement('span'), z = Math.random() * 2 + 1;
    s.style.cssText = 'left:' + Math.random() * 100 + '%;top:' + Math.random() * 60 + '%;width:' + z + 'px;height:' + z + 'px;animation-duration:' + (2 + Math.random() * 4) + 's;animation-delay:' + Math.random() * 5 + 's';
    stars.appendChild(s);
  }

  // reveal
  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !still) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add('in'); });

  // magnetic buttons
  if (!still && fine) {
    document.querySelectorAll('.btn-sun,.btn-ghost,.nav-cta').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.translate = ((e.clientX - r.left - r.width / 2) * 0.2) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.3) + 'px';
      });
      b.addEventListener('mouseleave', function () { b.style.translate = ''; });
    });
  }

}
$("#enquiry").onsubmit = e => { e.preventDefault(); const f = e.target.elements;
  window.open(wa(`Hello ${C.brand}, my name is ${f.name.value}. ${f.message.value}`), "_blank", "noopener"); };

if (denied()) { block(); age.showModal(); }
else age.showModal();   // ask on every visit and refresh
})();


/* Shelves: liquid colour and card deck. Change the photo for each shelf here (same order as the list). */
(() => {
  const SHELF_IMAGES = ["image2.png","image5.png","image6.png","image3.png","image1.png","image9.png"];
  const sec = document.querySelector("#shelves"), list = sec.querySelector(".list"), items = [...list.children];
  const bar = document.createElement("div"), deck = document.createElement("div"), liquid = document.createElement("div");
  bar.className = "bar"; deck.className = "deck"; liquid.className = "liquid";
  list.before(bar); bar.append(list, deck); sec.prepend(liquid);
  const cards = SHELF_IMAGES.map(file => {
    const a = document.createElement("a"), img = new Image();
    a.href = "#collection"; a.setAttribute("aria-label", "See the collection");
    img.alt = ""; img.onerror = () => img.remove(); img.src = "assets/products/" + file; a.append(img); deck.append(a); return a;
  });
  let now = 0, held = false, visible = false;
  const show = n => {
    now = n; sec.style.setProperty("--liq", items[n].style.getPropertyValue("--c"));
    items.forEach((it, i) => it.classList.toggle("on", i === n));
    cards.forEach((card, i) => {
      const d = (i - n + cards.length) % cards.length;
      card.style.zIndex = cards.length - d; card.style.opacity = d < 3 ? 1 : 0; card.tabIndex = d ? -1 : 0;
      card.style.transform = d ? `translateX(${d * 26}px) rotate(${d * 6}deg) scale(${1 - d * .07})` : "rotate(-2deg)";
    });
  };
  items.forEach((it, i) => {
    it.onpointerenter = it.onfocus = () => show(i);
    it.onclick = e => { e.preventDefault(); show(i); };
  });
  bar.onpointerenter = () => held = true; bar.onpointerleave = () => held = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) sec.classList.add("poured"); }, { threshold:.2 }).observe(sec);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    setInterval(() => { if (visible && !held && !document.hidden) show((now + 1) % items.length); }, 3500);
  show(0);
})();