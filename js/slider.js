/* Editorial lookbook collection. Load after app.js. Delete its <script> line to go back. */
(() => {
const grid = document.querySelector("#grid"), sec = document.querySelector("#collection");
if (!grid) return;
const font = document.createElement("link");
font.rel = "stylesheet";
font.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,400&display=swap";
const css = document.createElement("style");
css.textContent = `
#collection{background:#f7f4ee;color:#1d1712;padding-block:96px}
#collection h2{font:400 clamp(2.4rem,5vw,4.4rem)/1 "Cormorant Garamond",Georgia,serif;text-align:center;letter-spacing:0;margin:0 0 14px;color:#1d1712}
#collection h2::after{content:"";display:block;width:56px;height:1px;background:#a98643;margin:22px auto 0}
#collection #grid.lux{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;max-width:1240px;margin:44px auto 0;background:#a9864355;border:1px solid #a9864355}
#collection #grid.lux>*{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:center;margin:0;padding:22px 14px 44px;border:0;border-radius:0;background:#f7f4ee;box-shadow:0 0 0 1px #a9864355;min-width:0;cursor:pointer;color:#1d1712;rotate:none;translate:none;scale:none}
#collection #grid.lux>.more{display:none}
#collection #grid.lux>:first-child{grid-area:span 2/span 2}
#collection #grid.lux .shot{width:100%;aspect-ratio:auto;padding:0;border:0;border-radius:0;background:none;box-shadow:none;translate:none;overflow:hidden}
#collection #grid.lux img{width:100%;aspect-ratio:1;height:auto;object-fit:contain;padding:0;border-radius:0;background:none;box-shadow:none;rotate:none;scale:1;mix-blend-mode:multiply;filter:brightness(1.08) contrast(1.03);transition:transform 1.1s cubic-bezier(.2,.8,.2,1)}
#collection #grid.lux>:hover img{transform:scale(1.09)}
#collection #grid.lux h3,#collection #grid.lux span{font:400 1.25rem "Cormorant Garamond",Georgia,serif;margin-top:8px;text-align:center}
#collection #grid.lux>*::after{content:"View bottle";position:absolute;bottom:14px;font:italic 1.05rem "Cormorant Garamond",Georgia,serif;color:#8a6a2c;opacity:0;transform:translateY(8px);transition:.4s}
#collection #grid.lux>:hover::after,#collection #grid.lux>:focus-within::after{opacity:1;transform:none}
.luxmore{display:block;margin:40px auto 0;padding:14px 38px;background:none;border:1px solid #1d1712;color:#1d1712;cursor:pointer;font:400 1.15rem "Cormorant Garamond",Georgia,serif;transition:.35s}
.luxmore:hover{background:#1d1712;color:#f7f4ee}
@media(max-width:820px){#collection #grid.lux{grid-template-columns:1fr 1fr}#collection #grid.lux>*{padding:12px 8px 36px}}
@media(hover:none){#collection #grid.lux>*::after{opacity:1;transform:none}}`;
document.head.append(font, css);

const more = document.createElement("button");
more.className = "luxmore";
more.textContent = "Show more bottles";
grid.after(more);
let limit = 9;
function show() {
  const cards = [...grid.children].filter(c => !c.classList.contains("empty"));
  grid.classList.toggle("lux", cards.length > 0);
  cards.forEach((c, i) => c.classList.toggle("more", i >= limit));
  more.hidden = cards.length <= limit;
}
more.onclick = () => { limit += 8; show(); };
/* The whole cell opens the product */
grid.addEventListener("click", e => {
  const card = e.target.closest("#grid > *"), button = card?.querySelector(".shot");
  if (button && !button.contains(e.target)) button.click();
});
new MutationObserver(() => { limit = 9; show(); }).observe(grid, { childList:true });
show();
})();
