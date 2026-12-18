/* ==========================================================
   HERO PSYCHOLOGY — app logic
   ========================================================== */
"use strict";

/* ---------- abstract motif glyphs (original, trademark-safe) ---------- */
function glyphSVG(motif, c1, c2){
  const s = (inner)=>`<svg class="glyph" viewBox="0 0 48 48" fill="none" aria-hidden="true">${inner}</svg>`;
  const M = {
    web:`<circle cx="24" cy="24" r="18" stroke="${c1}" stroke-width="2"/><circle cx="24" cy="24" r="11" stroke="${c1}" stroke-width="2"/><circle cx="24" cy="24" r="4" fill="${c2}"/><path d="M24 6v36M6 24h36M11 11l26 26M37 11L11 37" stroke="${c1}" stroke-width="1.4"/>`,
    reactor:`<circle cx="24" cy="24" r="17" stroke="${c2}" stroke-width="2.4"/><path d="M24 13l10 17H14l10-17z" stroke="${c1}" stroke-width="2.4" fill="none"/><circle cx="24" cy="24" r="4" fill="${c2}"/>`,
    star:`<path d="M24 7l4.6 10.4 11.4 1.2-8.5 7.6 2.4 11.2L24 31.6l-9.9 5.8 2.4-11.2L8 18.6l11.4-1.2L24 7z" stroke="${c1}" stroke-width="2.2" fill="none" stroke-linejoin="round"/>`,
    horns:`<path d="M10 34c2-10 5-16 9-20M38 34c-2-10-5-16-9-20" stroke="${c1}" stroke-width="3" stroke-linecap="round"/><path d="M14 40h20" stroke="${c2}" stroke-width="3" stroke-linecap="round"/>`,
    bolt:`<path d="M27 5L13 27h9l-3 16 16-24h-10l2-14z" stroke="${c1}" stroke-width="2.2" fill="none" stroke-linejoin="round"/>`,
    fist:`<path d="M12 34l8-22 5 4 4-8 5 5 4-4 2 16-8 12-12 2-8-5z" stroke="${c1}" stroke-width="2.2" fill="none" stroke-linejoin="round"/>`,
    hourglass:`<path d="M14 8h20M14 40h20M16 8c0 8 6 10 8 16-2 6-8 8-8 16M32 8c0 8-6 10-8 16 2 6 8 8 8 16" stroke="${c1}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    claws:`<path d="M12 40C14 26 18 14 22 8M24 40c2-14 6-26 10-32M36 40c2-14 6-26 10-32" stroke="${c2}" stroke-width="3" stroke-linecap="round" transform="translate(-4 0)"/>`,
    eyes:`<ellipse cx="15" cy="24" rx="8" ry="6" stroke="${c1}" stroke-width="2.4"/><ellipse cx="33" cy="24" rx="8" ry="6" stroke="${c1}" stroke-width="2.4"/><circle cx="15" cy="24" r="2.4" fill="${c2}"/><circle cx="33" cy="24" r="2.4" fill="${c2}"/>`,
    clawmarks:`<path d="M12 6l8 36M22 6l8 36M32 6l8 36" stroke="${c2}" stroke-width="2.6" stroke-linecap="round" transform="translate(-4 0)"/>`,
    eye:`<path d="M6 24c6-8 12-12 18-12s12 4 18 12c-6 8-12 12-18 12S12 32 6 24z" stroke="${c1}" stroke-width="2.2" fill="none"/><circle cx="24" cy="24" r="6" stroke="${c2}" stroke-width="2.2"/><circle cx="24" cy="24" r="2" fill="${c2}"/>`,
    crescent:`<path d="M30 6a18 18 0 100 36 14 14 0 110-36z" stroke="${c1}" stroke-width="2.2" fill="none" stroke-linejoin="round"/>`,
    diamond:`<path d="M24 6l14 18-14 18L10 24 24 6z" stroke="${c1}" stroke-width="2.4" fill="none" stroke-linejoin="round"/><path d="M17 24h14" stroke="${c2}" stroke-width="2"/>`,
    wing:`<path d="M4 30c10-2 16-8 20-16M4 30c8 6 20 8 30 2M20 14c8 0 18 4 24 12" stroke="${c1}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    tiara:`<path d="M8 32l6-14 7 8 3-16 3 16 7-8 6 14" stroke="${c2}" stroke-width="2.4" fill="none" stroke-linejoin="round"/><circle cx="24" cy="8" r="2.6" fill="${c1}"/>`,
    trident:`<path d="M24 6v36M12 8c0 8 4 12 12 12s12-4 12-12M12 8v4M36 8v4" stroke="${c1}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    lantern:`<circle cx="24" cy="24" r="16" stroke="${c1}" stroke-width="2.4"/><circle cx="24" cy="24" r="7" stroke="${c1}" stroke-width="2.4"/><path d="M24 4v6M24 38v6" stroke="${c2}" stroke-width="3" stroke-linecap="round"/>`,
    wingvee:`<path d="M8 12l16 26 16-26M14 12l10 16 10-16" stroke="${c1}" stroke-width="2.4" fill="none" stroke-linejoin="round"/>`,
    diamonds:`<path d="M14 8l6 6-6 6-6-6 6-6zM34 8l6 6-6 6-6-6 6-6zM14 28l6 6-6 6-6-6 6-6zM34 28l6 6-6 6-6-6 6-6z" stroke="${c1}" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M24 18l6 6-6 6-6-6 6-6z" stroke="${c2}" stroke-width="2" fill="none"/>`,
    flame:`<path d="M24 6c2 8-8 12-8 22a8 8 0 0016 0c0-6-4-8-4-12 6 4 8 9 8 14a12 12 0 01-24 0C12 18 22 14 24 6z" stroke="${c1}" stroke-width="2.2" fill="none" stroke-linejoin="round"/>`,
    circuit:`<path d="M24 4a20 20 0 000 40" stroke="${c1}" stroke-width="2.4" fill="none"/><path d="M24 12a12 12 0 000 24M24 20v8M24 28h8" stroke="${c2}" stroke-width="2"/><circle cx="24" cy="4" r="2.6" fill="${c2}"/><circle cx="24" cy="44" r="2.6" fill="${c2}"/><circle cx="32" cy="28" r="2.4" fill="${c1}"/>`,
    chevron:`<path d="M10 30l14-16 14 16M10 40l14-16 14 16" stroke="${c1}" stroke-width="2.6" fill="none" stroke-linejoin="round"/>`,
    eagle:`<path d="M4 18l20 8 20-8M8 30l16 6 16-6" stroke="${c1}" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M20 12l4-5 4 5" stroke="${c2}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    starburst:`<path d="M24 4v40M4 24h40M10 10l28 28M38 10L10 38" stroke="${c1}" stroke-width="2.2" stroke-linecap="round"/><circle cx="24" cy="24" r="5" stroke="${c2}" stroke-width="2.2"/>`,
    hoof:`<path d="M14 8v10M34 8v10" stroke="${c1}" stroke-width="4" stroke-linecap="round"/><path d="M10 26a14 12 0 0028 0" stroke="${c2}" stroke-width="2.6" fill="none"/>`,
    chains:`<circle cx="17" cy="17" r="9" stroke="${c1}" stroke-width="2.6"/><circle cx="31" cy="31" r="9" stroke="${c2}" stroke-width="2.6"/>`,
    mask:`<rect x="8" y="12" width="32" height="24" rx="10" stroke="${c1}" stroke-width="2.4"/><ellipse cx="18" cy="24" rx="4.6" ry="3.4" fill="${c2}"/><ellipse cx="30" cy="24" rx="4.6" ry="3.4" fill="${c2}"/>`,
    visor:`<path d="M6 20h36v10a4 4 0 01-4 4H10a4 4 0 01-4-4V20z" stroke="${c1}" stroke-width="2.4" fill="none"/><path d="M10 25h28" stroke="${c2}" stroke-width="3.4" stroke-linecap="round"/>`,
    phoenix:`<path d="M8 34c6-14 12-20 16-22 4 2 10 8 16 22M14 38c4-8 8-12 10-13 2 1 6 5 10 13" stroke="${c1}" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="24" cy="12" r="3" fill="${c2}"/>`,
    stormcloud:`<path d="M12 30a8 8 0 118-14 10 10 0 0116 4 7 7 0 010 10H12z" stroke="${c1}" stroke-width="2.2" fill="none" stroke-linejoin="round"/><path d="M24 30l-4 8h6l-4 8" stroke="${c2}" stroke-width="2.4" fill="none" stroke-linejoin="round"/>`,
    streaks:`<path d="M10 10c8 4 8 24 2 28M24 8c8 6 8 26 2 32M38 10c6 4 6 20 1 26" stroke="${c1}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
    paw:`<circle cx="24" cy="30" r="9" stroke="${c1}" stroke-width="2.4"/><circle cx="12" cy="18" r="3.4" fill="${c2}"/><circle cx="20" cy="12" r="3.4" fill="${c2}"/><circle cx="28" cy="12" r="3.4" fill="${c2}"/><circle cx="36" cy="18" r="3.4" fill="${c2}"/>`,
    cards:`<rect x="8" y="10" width="18" height="26" rx="3" stroke="${c1}" stroke-width="2.2" transform="rotate(-8 17 23)"/><rect x="24" y="10" width="18" height="26" rx="3" stroke="${c2}" stroke-width="2.2" fill="none" transform="rotate(8 33 23)"/><path d="M31 20l3 3-3 3-3-3 3-3z" fill="${c2}"/>`,
    mindwaves:`<circle cx="24" cy="24" r="5" stroke="${c1}" stroke-width="2.4"/><path d="M24 6a18 18 0 0112.7 5.3M24 6a18 18 0 00-12.7 5.3M24 13a11 11 0 017.8 3.2M24 13a11 11 0 00-7.8 3.2" stroke="${c2}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M14 40a14 6 0 0020 0" stroke="${c1}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    magnet:`<path d="M12 8v14a12 12 0 0024 0V8" stroke="${c1}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M12 8h8v8h-8zM28 8h8v8h-8z" fill="${c2}"/>`,
    elastic:`<path d="M6 16c6-6 12 6 18 0s12 6 18 0M6 28c6-6 12 6 18 0s12 6 18 0M6 40c6-6 12 6 18 0s12 6 18 0" stroke="${c1}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    fade:`<circle cx="24" cy="24" r="16" stroke="${c1}" stroke-width="2.4" stroke-dasharray="5 6"/><circle cx="24" cy="24" r="7" stroke="${c2}" stroke-width="2.2" stroke-dasharray="3 4"/>`,
    rock:`<path d="M14 10l16 2 8 12-4 14H18l-10-12 6-16z" stroke="${c1}" stroke-width="2.4" fill="none" stroke-linejoin="round"/><path d="M22 20l8 4M18 30l10-2" stroke="${c2}" stroke-width="2" stroke-linecap="round"/>`,
    hex:`<path d="M24 6l15 9v18l-15 9-15-9V15l15-9z" stroke="${c1}" stroke-width="2.4" fill="none" stroke-linejoin="round"/><path d="M24 15l8 4.5v9L24 33l-8-4.5v-9L24 15z" stroke="${c2}" stroke-width="2" fill="none"/>`,
    magnify:`<circle cx="20" cy="20" r="12" stroke="${c1}" stroke-width="2.6"/><path d="M29 29l12 12" stroke="${c2}" stroke-width="3.4" stroke-linecap="round"/>`,
    sais:`<path d="M24 6v30M16 12c0 6 3 9 8 9s8-3 8-9" stroke="${c1}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M20 42h8" stroke="${c2}" stroke-width="3" stroke-linecap="round"/>`,
    ankh:`<circle cx="24" cy="14" r="8" stroke="${c1}" stroke-width="2.4"/><path d="M24 22v20M14 28h20" stroke="${c1}" stroke-width="2.4" stroke-linecap="round"/>`,
    hatmagic:`<path d="M10 34h28M16 34l3-18h10l3 18" stroke="${c1}" stroke-width="2.4" fill="none" stroke-linejoin="round"/><path d="M24 4l1.5 3.5L29 9l-3.5 1.5L24 14l-1.5-3.5L19 9l3.5-1.5L24 4z" fill="${c2}"/>`,
    waves:`<path d="M24 10a14 14 0 0114 14M24 17a7 7 0 017 7" stroke="${c1}" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="24" cy="24" r="3" fill="${c2}"/><path d="M10 38c6-4 12 4 18 0s10 3 12 1" stroke="${c1}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    gemwings:`<path d="M8 30c5-10 11-14 16-14s11 4 16 14" stroke="${c1}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M24 20l5 5-5 5-5-5 5-5z" stroke="${c2}" stroke-width="2.2" fill="none"/><path d="M12 36c4 4 8 6 12 6s8-2 12-6" stroke="${c1}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    arrow:`<path d="M8 40L38 10M30 8h10v10" stroke="${c1}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 32l8 8" stroke="${c2}" stroke-width="2.4" stroke-linecap="round"/>`,
    orbit:`<circle cx="24" cy="24" r="6" stroke="${c1}" stroke-width="2.4"/><ellipse cx="24" cy="24" rx="18" ry="7" stroke="${c2}" stroke-width="2" transform="rotate(-24 24 24)"/>`,
    helmet:`<path d="M10 26a14 14 0 0128 0v10H10V26z" stroke="${c1}" stroke-width="2.4" fill="none" stroke-linejoin="round"/><path d="M14 26h20" stroke="${c2}" stroke-width="3" stroke-linecap="round"/>`,
    crown:`<path d="M8 34l4-16 8 8 4-14 4 14 8-8 4 16H8z" stroke="${c1}" stroke-width="2.4" fill="none" stroke-linejoin="round"/><path d="M10 40h28" stroke="${c2}" stroke-width="2.6" stroke-linecap="round"/>`,
    speed:`<path d="M8 14h22M4 24h30M8 34h22" stroke="${c1}" stroke-width="2.6" stroke-linecap="round"/><path d="M32 10l10 14-10 14" stroke="${c2}" stroke-width="2.6" fill="none" stroke-linejoin="round"/>`,
    wave:`<path d="M4 18c5-6 9 6 14 0s9 6 14 0 8 4 12 2M4 30c5-6 9 6 14 0s9 6 14 0 8 4 12 2" stroke="${c1}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    atom:`<circle cx="24" cy="24" r="3" fill="${c2}"/><ellipse cx="24" cy="24" rx="18" ry="7" stroke="${c1}" stroke-width="2"/><ellipse cx="24" cy="24" rx="18" ry="7" stroke="${c1}" stroke-width="2" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="18" ry="7" stroke="${c1}" stroke-width="2" transform="rotate(-60 24 24)"/>`,
    crosshair:`<circle cx="24" cy="24" r="15" stroke="${c1}" stroke-width="2.4"/><path d="M24 3v10M24 35v10M3 24h10M35 24h10" stroke="${c2}" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="24" r="3" fill="${c1}"/>`,
    blade:`<path d="M12 40C14 26 22 12 36 6c-2 14-10 24-20 30l-4 4z" stroke="${c1}" stroke-width="2.4" fill="none" stroke-linejoin="round"/><circle cx="16" cy="36" r="3" stroke="${c2}" stroke-width="2"/>`
  };
  return s(M[motif] || M.star);
}

/* ---------- state ---------- */
const byId = Object.fromEntries(HEROES.map(h=>[h.id,h]));
let picks = []; // hero ids, max 3

const $ = s=>document.querySelector(s);
const rosterEl = $("#roster"), trayEl = $("#tray"), slotsEl = $("#tray-slots"),
      revealBtn = $("#reveal-btn"), revealLabel = revealBtn.querySelector(".reveal-label");

/* ---------- hero title letter stagger ---------- */
(function(){
  const el = $("#hero-title");
  const words = el.textContent.trim().split(" ");
  el.textContent = "";
  let i = 0;
  words.forEach((w,wi)=>{
    const wEl = document.createElement("span");
    wEl.className = "word";
    [...w].forEach(ch=>{
      const c = document.createElement("span");
      c.className = "ch" + (ch==="3"||ch==="." ? " accent-ch":"");
      c.textContent = ch;
      c.style.transitionDelay = (i++*70)+"ms";
      wEl.appendChild(c);
    });
    el.appendChild(wEl);
    if(wi<words.length-1) el.appendChild(document.createTextNode(" "));
  });
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    el.querySelectorAll(".ch").forEach(c=>c.classList.add("in"));
  }));
})();

/* ---------- roster filters ---------- */
const FILTER_GROUPS = {
  "All": null,
  "Marvel": ["Marvel"],
  "X-Men": ["X-Men"],
  "Fantastic Four": ["Fantastic Four"],
  "DC": ["DC"],
  "Teen Titans": ["Teen Titans"],
  "The Boys": ["The Boys"],
  "Indie": ["Invincible","Image","Dark Horse","Hellboy","Spawn","Kick-Ass"]
};
let activeFilter = "All", searchQuery = "";

function renderFilters(){
  const wrap = $("#filter-chips");
  wrap.innerHTML = "";
  Object.keys(FILTER_GROUPS).forEach(name=>{
    const b = document.createElement("button");
    b.className = "chip" + (name===activeFilter ? " on":"");
    b.textContent = name;
    b.setAttribute("aria-pressed", String(name===activeFilter));
    b.addEventListener("click", ()=>{ activeFilter = name; renderFilters(); renderRoster(); });
    wrap.appendChild(b);
  });
}
$("#roster-search").addEventListener("input", e=>{
  searchQuery = e.target.value.trim().toLowerCase();
  renderRoster();
});

/* ---------- roster render ---------- */
function renderRoster(){
  rosterEl.innerHTML = "";
  const universes = FILTER_GROUPS[activeFilter];
  const visible = HEROES.filter(h=>{
    if(universes && !universes.includes(h.universe)) return false;
    if(searchQuery){
      const hay = (h.name+" "+h.alias+" "+h.universe).toLowerCase();
      if(!hay.includes(searchQuery)) return false;
    }
    return true;
  });
  if(!visible.length){
    rosterEl.innerHTML = `<p class="roster-empty">No hero matches that. Even Stan Lee's cameo couldn't help you.</p>`;
    return;
  }
  visible.forEach(h=>{
    const b = document.createElement("button");
    b.className = "hero-card";
    b.dataset.id = h.id;
    b.style.setProperty("--c1", h.colors[0]);
    b.style.setProperty("--c2", h.colors[1]);
    b.setAttribute("aria-pressed","false");
    b.innerHTML = `
      <span class="h-uni">${h.universe}</span>
      <span class="order-badge" aria-hidden="true"></span>
      ${glyphSVG(h.motif, h.colors[0], h.colors[1])}
      <span class="h-name">${h.name}</span>
      <span class="h-alias">${h.alias}</span>`;
    b.addEventListener("click", ()=>togglePick(h.id));
    // tactile tilt (skipped for reduced-motion)
    if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
      b.addEventListener("pointermove", e=>{
        const r = b.getBoundingClientRect();
        const rx = ((e.clientY-r.top)/r.height - .5) * -7;
        const ry = ((e.clientX-r.left)/r.width - .5) * 9;
        b.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      b.addEventListener("pointerleave", ()=>{ b.style.transform = ""; });
    }
    rosterEl.appendChild(b);
  });
}

/* ---------- landing ribbon ---------- */
(function(){
  const names = HEROES.map(h=>`<b>${h.name}</b>`).join('<span>✦</span>');
  const track = document.getElementById("ribbon-track");
  if(track) track.innerHTML = names + '<span>✦</span>' + names + '<span>✦</span>';
})();

function togglePick(id){
  const idx = picks.indexOf(id);
  if(idx>=0) picks.splice(idx,1);
  else{
    if(picks.length>=3) return;
    picks.push(id);
  }
  syncPicker();
}

function syncPicker(){
  rosterEl.querySelectorAll(".hero-card").forEach(card=>{
    const idx = picks.indexOf(card.dataset.id);
    const sel = idx>=0;
    card.classList.toggle("selected",sel);
    card.setAttribute("aria-pressed",String(sel));
    card.querySelector(".order-badge").textContent = sel ? (idx+1) : "";
    card.classList.toggle("dimmed", !sel && picks.length>=3);
  });
  // tray
  trayEl.classList.toggle("on", picks.length>0);
  slotsEl.innerHTML = "";
  for(let i=0;i<3;i++){
    const slot = document.createElement("div");
    slot.className = "slot";
    const id = picks[i];
    if(id){
      slot.classList.add("filled");
      const nm = document.createElement("span"); nm.textContent = byId[id].name;
      const x = document.createElement("button");
      x.className = "slot-x"; x.textContent = "✕";
      x.setAttribute("aria-label","Remove "+byId[id].name);
      x.addEventListener("click", ()=>togglePick(id));
      slot.append(nm,x);
    }else{
      slot.textContent = "Pick "+(i+1);
    }
    slotsEl.appendChild(slot);
  }
  const ready = picks.length===3;
  revealBtn.disabled = !ready;
  revealBtn.classList.toggle("ready",ready);
  revealLabel.textContent = ready ? "Reveal my reading" : `Select ${3-picks.length} more`;
}

/* ---------- analyzer ---------- */
const SHUFFLE_CHARS = "ABCX#%&$@!?/\\|<>*+";
const ANALYZE_PHRASES = [
  "moral compasses…",
  "childhood wounds…",
  "capes vs. alter egos…",
  "guilt tolerances…",
  "humour-as-armour…",
  "daddy issues…",
  "the line between justice and revenge…",
  "your three-way contradiction…"
];
function shuffleText(el, target, dur=420){
  return new Promise(res=>{
    const start = performance.now();
    (function tick(now){
      const p = Math.min(1,(now-start)/dur);
      const keep = Math.floor(target.length*p);
      let out = target.slice(0,keep);
      for(let i=keep;i<target.length;i++)
        out += target[i]===" " ? " " : SHUFFLE_CHARS[Math.floor(Math.random()*SHUFFLE_CHARS.length)];
      el.textContent = out;
      p<1 ? requestAnimationFrame(tick) : res();
    })(start);
  });
}
async function runAnalyzer(R){
  const ov = $("#analyzer"), txt = $("#analyzer-text"), count = $("#an-count");
  const stage = ov.querySelector(".an-stage");
  const flash = $("#an-flash");
  const rings = [...ov.querySelectorAll(".an-ring")];
  ov.hidden = false;
  document.body.style.overflow = "hidden";
  // build hero nodes from the picks
  stage.querySelectorAll(".an-node").forEach(n=>n.remove());
  rings.forEach(r=>r.classList.remove("locked"));
  flash.classList.remove("on");
  const nodes = R.heroes.map(h=>{
    const el = document.createElement("div");
    el.className = "an-node";
    el.style.setProperty("--c1", h.colors[0]);
    el.style.setProperty("--c2", h.colors[1]);
    el.innerHTML = `<div class="an-chip">${glyphSVG(h.motif,h.colors[0],h.colors[1])}</div><span class="an-node-name">${h.name}</span>`;
    stage.appendChild(el);
    return el;
  });
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // orbit: each node rides its ring at its own speed and wobble
  const radii = rings.map(r=>r.offsetWidth/2);
  const angles = [Math.random()*360, Math.random()*360+120, Math.random()*360+240];
  const speeds = [14, -9, 6.5];            // deg/sec
  const wobble = [6, 9, 5];                // px radius wobble
  let orbiting = true;
  let last = performance.now();
  (function orbit(now){
    if(!orbiting) return;
    const dt = (now-last)/1000; last = now;
    nodes.forEach((n,i)=>{
      angles[i] += speeds[i]*dt;
      const w = reduced ? 0 : Math.sin(now/900 + i*2.1)*wobble[i];
      const a = angles[i]*Math.PI/180;
      const x = Math.cos(a)*(radii[i]+w), y = Math.sin(a)*(radii[i]+w);
      n.style.transform = `translate(${x}px,${y}px)`;
    });
    requestAnimationFrame(orbit);
  })(last);
  // sequential locks — one hero decoded per phrase
  count.textContent = "Sequencing 0 / 3";
  const phrases = [...ANALYZE_PHRASES];
  for(let i=0;i<3;i++){
    const pi = Math.floor(Math.random()*phrases.length);
    const phrase = phrases.splice(pi,1)[0];
    await shuffleText(txt, phrase, 380);
    rings[i].classList.add("locked");
    nodes[i].classList.add("locked");
    count.textContent = `Sequencing ${i+1} / 3`;
    count.classList.add("hot");
    await new Promise(r=>setTimeout(r, reduced?250:620));
    count.classList.remove("hot");
  }
  // convergence — collapse into the core
  await shuffleText(txt, "fusing the three of you…", 360);
  orbiting = false;
  nodes.forEach(n=>{
    n.style.transition = "transform .55s cubic-bezier(.6,0,.9,.4), filter .55s ease, opacity .55s ease";
    n.style.transform = "translate(0,0) scale(.35)";
    n.style.opacity = ".9";
  });
  count.textContent = "Fusion complete";
  await new Promise(r=>setTimeout(r, reduced?300:700));
  flash.classList.add("on");
  await new Promise(r=>setTimeout(r,140));
  ov.hidden = true;
  document.body.style.overflow = "";
  flash.classList.remove("on");
}

/* ==========================================================
   ENGINE
   ========================================================== */
const NEEDS = {
  guardian:["wit-armor","freedom","chaos"],
  knight:["hope","belonging","wit-armor"],
  maverick:["loyalty","moral-compass","belonging"],
  powerhouse:["wit-armor","freedom","hope"],
  spirit:["control","responsibility","intellect"],
  sentinel:["hope","freedom","wit-armor"],
  penitent:["hope","wit-armor","belonging"],
  heir:["freedom","wit-armor","defiance"]
};
const RESONANCE_LABEL = {
  aspire:"The person you aspire to be",
  recognize:"The person you might recognise in yourself",
  reconcile:"The part of you that argues with itself"
};

// deterministic seeded rng — decorrelates variant picks so each
// extra (verdict, villain, name, origin, themes…) is drawn independently
function seededRng(seed){
  let a = seed>>>0 || 1;
  return function(){
    a|=0; a=a+0x6D2B79F5|0;
    let t=Math.imul(a^a>>>15,1|a);
    t=t+Math.imul(t^t>>>7,61|t)^t;
    return ((t^t>>>14)>>>0)/4294967296;
  };
}
const pickFrom = (arr,rng)=>arr[Math.floor(rng()*arr.length)];

function analyze(ids){
  const heroes = ids.map(id=>byId[id]);
  // deterministic hash of the picks — seeds every variant choice,
  // so the same trio always gets the same reading
  const hash = ids.join("").split("").reduce((a,c)=>a+c.charCodeAt(0),0);
  const rng = seededRng(hash);
  // tag counts (per-hero presence)
  const counts = {};
  heroes.forEach(h=>h.tags.forEach(t=>counts[t]=(counts[t]||0)+1));
  // archetype + hash-selected verdict variant
  let archKey=null, archScore=-1;
  for(const [key,a] of Object.entries(ARCHETYPES)){
    let s=0; a.tags.forEach(t=>s+=counts[t]||0);
    if(s>archScore){archScore=s;archKey=key;}
  }
  const archBase = ARCHETYPES[archKey];
  const archPool = [{name:archBase.name,tagline:archBase.tagline,deep:archBase.deep}, ...(archBase.variants||[])];
  const archPick = pickFrom(archPool, rng);
  const arch = {...archBase, ...archPick};
  // shared themes (count>=2), sorted by count desc, with rng-selected deep variant
  const shared = Object.entries(counts)
    .filter(([,c])=>c>=2)
    .sort((x,y)=>y[1]-x[1])
    .slice(0,4)
    .map(([t,c])=>{
      const th = THEMES[t];
      const useAlt = th.deep2 && rng()<0.5;
      return {id:t, count:c, name:th.name, deep:useAlt?th.deep2:th.deep};
    });
  // signature bars: top 6 themes
  const signature = Object.entries(counts).sort((x,y)=>y[1]-x[1]).slice(0,6)
    .map(([t,c])=>({name:THEMES[t].name, pct:Math.round(c/3*100)}));
  // tension (+ hash-selected deep variant)
  let tension=null, tA=null, tB=null;
  for(const t of TENSIONS){
    const ha = heroes.find(h=>h.tags.includes(t.a));
    const hb = heroes.find(h=>h.tags.includes(t.b) && h!==ha);
    if(ha&&hb){
      tension = (t.deep2 && rng()<0.5) ? {...t, deep:t.deep2} : t;
      tA=ha;tB=hb;break;
    }
  }
  // strengths & blind spots: 2 per hero, hero-attributed
  const strengths = heroes.flatMap(h=>h.strengths.slice(0,2).map(s=>({text:s,hero:h.name})));
  const blinds = heroes.flatMap(h=>h.blindspots.slice(0,2).map(s=>({text:s,hero:h.name})));
  // villain: rng-selected dark mirror
  const villain = pickFrom(VILLAINS[archKey], rng);
  // teammate: unselected hero scoring best on NEEDS
  const needs = NEEDS[archKey];
  let mate=null, mateScore=-1;
  HEROES.forEach(h=>{
    if(ids.includes(h.id)) return;
    let s=0; needs.forEach(n=>{ if(h.tags.includes(n)) s++; });
    if(s>mateScore){mateScore=s;mate=h;}
  });
  // hero name + origin: deterministic from picks
  const heroName = pickFrom(HERO_NAMES[archKey], rng);
  const origin = pickFrom(ORIGIN_LINES[archKey], rng);
  // synergy score: shared chemistry + creative friction + a pinch of fate
  const sharedCount = Object.values(counts).filter(c=>c>=2).length;
  const synergy = Math.min(97, 62 + sharedCount*7 + (tension?6:0) + (hash%10));
  const tier = synergy>=92 ? "legendary" : synergy>=80 ? "volatile" : synergy>=68 ? "unusual" : "chaos";
  const synergyTag = pickFrom(SYNERGY_LINES[tier], rng);
  // intersection sentence
  const themeNames = shared.slice(0,2).map(t=>t.name.toLowerCase());
  let intersection;
  if(tension){
    intersection = `Someone who wants to do the right thing, understands that the world isn't always fair, and refuses to let that become an excuse for abandoning their principles — <em>${themeNames[0]||"quiet conviction"}</em> on one side, <em>${tension.title.toLowerCase()}</em> on the other.`;
  }else{
    intersection = `Someone built on <em>${themeNames.join("</em> and <em>")||"quiet conviction"}</em> — ${arch.tagline.charAt(0).toLowerCase()+arch.tagline.slice(1)}`;
  }
  return {heroes, archKey, arch, shared, signature, tension, tA, tB, strengths, blinds, villain, mate, heroName, origin, intersection, synergy, synergyTag};
}

/* brighten dark hero colours so verdict glows/watermarks stay visible on the dark band */
function boostColor(c){
  const m = c.replace("#","");
  const rgb = [parseInt(m.slice(0,2),16), parseInt(m.slice(2,4),16), parseInt(m.slice(4,6),16)];
  const lum = (0.2126*rgb[0] + 0.7152*rgb[1] + 0.0722*rgb[2]) / 255;
  if(lum >= 0.30) return c;
  const t = Math.min(0.62, 0.34 + (0.30 - lum) * 1.4);
  const mix = rgb.map(v => Math.round(v + (255 - v) * t));
  return `rgb(${mix[0]},${mix[1]},${mix[2]})`;
}

/* ==========================================================
   READING RENDER
   ========================================================== */
function renderReading(R){
  // picks chips
  $("#reading-picks").innerHTML = R.heroes.map(h=>
    `<span class="pick-chip">${glyphSVG(h.motif,h.colors[0],h.colors[1])}<span class="pc-name">${h.name}</span></span>`).join("");
  // archetype — verdict band takes on the trio's colours + watermark glyphs
  const bc = R.heroes.map(h=>h.colors.map(boostColor));
  const ab = document.querySelector(".archetype-block");
  const rv = $("#reading-view");
  [rv, ab].forEach(el=>{
    el.style.setProperty("--g1", bc[0][0]);
    el.style.setProperty("--g2", bc[1][0]);
    el.style.setProperty("--g3", bc[2][0]);
  });
  $("#verdict-glyphs").innerHTML = R.heroes.map((h,i)=>
    `<div class="g${i+1}">${glyphSVG(h.motif,bc[i][0],bc[i][1])}</div>`).join("");
  // ambient glyphs scattered down the whole page (cycle: 2nd, 1st, 3rd…)
  const order = [1,0,2,1,0,2];
  $("#reading-ambient").innerHTML = order.map((hi,i)=>{
    const h = R.heroes[hi];
    return `<div class="ag${i+1}">${glyphSVG(h.motif,bc[hi][0],bc[hi][1])}</div>`;
  }).join("");
  $("#archetype-name").textContent = R.arch.name;
  $("#archetype-tagline").textContent = R.arch.tagline;
  $("#archetype-deep").innerHTML = R.arch.deep.map(p=>`<p>${p}</p>`).join("");
  // synergy + signature
  $("#synergy-num").innerHTML = R.synergy + "<span>%</span>";
  $("#synergy-tag").textContent = R.synergyTag;
  $("#sig-bars").innerHTML = R.signature.map(s=>`
    <div class="sig-row">
      <span class="sig-label">${s.name}</span>
      <div class="sig-track"><div class="sig-fill" data-pct="${s.pct}"></div></div>
    </div>`).join("");
  // hero breakdowns — flip cards
  $("#hero-breakdowns").innerHTML = R.heroes.map(h=>`
    <article class="hbc rise" style="--c1:${h.colors[0]};--c2:${h.colors[1]}">
      <div class="hbc-inner">
        <div class="hbc-face hbc-front">
          <div class="hbc-icon">${glyphSVG(h.motif,h.colors[0],h.colors[1])}</div>
          <p class="hbc-role">${RESONANCE_LABEL[h.resonance]}</p>
          <h3 class="hbc-name">${h.name} <span>· ${h.alias}</span></h3>
          <p class="hbc-essence">${h.essence}</p>
          <p class="hbc-line">“${h.line}”</p>
          <p class="hbc-hint"><span class="h-flip">Tap to flip</span><span class="h-back">Flip back</span></p>
        </div>
        <div class="hbc-face hbc-back">
          <p class="hbc-role">${RESONANCE_LABEL[h.resonance]}</p>
          <p class="hbc-admire-label">You may connect with</p>
          <ul class="hbc-admire">${h.admire.map(a=>`<li>${a}</li>`).join("")}</ul>
          <p class="hbc-shadow"><strong>The cost:</strong> ${h.shadow}</p>
          <p class="hbc-hint"><span class="h-flip">Tap to flip</span><span class="h-back">Flip back</span></p>
        </div>
      </div>
    </article>`).join("");
  // themes — tab deck
  $("#themes-out").innerHTML = R.shared.length
    ? `<div class="theme-tabs">${R.shared.map((t,i)=>`<button class="theme-tab${i===0?" on":""}" data-i="${i}">${String(i+1).padStart(2,"0")}</button>`).join("")}</div>
       <div id="theme-panel">${themePanelHTML(R.shared[0])}</div>`
    : `<div class="theme-item"><p>Your three share surprisingly little surface overlap — which is itself the finding: you contain multiple, largely separate selves, and you switch between them depending on what the situation demands. That's range, not inconsistency.</p></div>`;
  // tension
  const tb = $("#tension-block");
  if(R.tension){
    tb.hidden = false;
    $("#tension-title").textContent = `${R.tA.name} vs ${R.tB.name}`;
    $("#vs-wrap").innerHTML = [R.tA,R.tB].map(h=>`
      <div class="vs-card">
        ${glyphSVG(h.motif,h.colors[0],h.colors[1])}
        <p class="vs-name">${h.alias.split("/")[0]}</p>
        <p class="vs-role">${h.resonance==="aspire"?"The idealist":h.resonance==="recognize"?"The mirror":"The argument"}</p>
        <p class="vs-line">“${h.line}”</p>
      </div>`).join("");
    $("#tension-deep").innerHTML =
      `<p><strong style="color:var(--accent)">${R.tension.title}.</strong></p>` +
      R.tension.deep.map(p=>`<p>${p}</p>`).join("");
  }else{
    tb.hidden = true;
  }
  // intersection
  $("#intersection-text").innerHTML = R.intersection;
  // strengths / blinds
  $("#strengths-out").innerHTML = R.strengths.map(s=>`<li>${s.text}<span class="trait-src">via ${s.hero}</span></li>`).join("");
  $("#blind-out").innerHTML = R.blinds.map(s=>`<li>${s.text}<span class="trait-src">via ${s.hero}</span></li>`).join("");
  // extras
  $("#villain-name").textContent = R.villain.name;
  $("#villain-line").textContent = "“"+R.villain.line+"”";
  $("#villain-deep").textContent = R.villain.deep;
  $("#teammate-name").textContent = R.mate.name;
  $("#teammate-why").textContent = teammateWhy(R);
  $("#heroname-out").textContent = R.heroName;
  $("#origin-out").textContent = R.origin;
}

function themePanelHTML(t){
  return `<h3 class="theme-head">${t.name}</h3>${t.deep.map(p=>`<p>${p}</p>`).join("")}`;
}

function teammateWhy(R){
  const m = R.mate;
  const reasons = {
    "wit-armor":"someone who can make you laugh when the mission gets heavy",
    "freedom":"someone who'll remind you the cage door was never locked",
    "chaos":"someone to shake the snow globe when you get too careful",
    "hope":"someone who believes in people on the days you've run out",
    "control":"someone with a plan, so you can stay the wildcard",
    "responsibility":"someone steady enough to hold what you drop",
    "intellect":"someone who thinks in systems while you think in instincts",
    "loyalty":"someone whose loyalty doesn't need managing",
    "moral-compass":"someone who keeps the compass when you're tired of holding it",
    "belonging":"someone who makes 'your people' feel like a place",
    "defiance":"someone who says the unsayable so you don't always have to"
  };
  const need = NEEDS[R.archKey].find(n=>m.tags.includes(n));
  return `${m.name} brings what your trio is light on: ${reasons[need]||"a complementary energy"}. Every ${R.arch.name.toLowerCase().replace("the ","")} needs one.`;
}

/* ---------- entrance observer ---------- */
let io;
function observeRises(){
  if(io) io.disconnect();
  io = new IntersectionObserver(es=>{
    es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} });
  },{threshold:.12});
  document.querySelectorAll(".rise").forEach(el=>io.observe(el));
  // bars
  const bars = document.querySelectorAll(".sig-fill");
  const bio = new IntersectionObserver(es=>{
    es.forEach(e=>{ if(e.isIntersecting){ e.target.style.width = e.target.dataset.pct+"%"; bio.unobserve(e.target);} });
  },{threshold:.3});
  bars.forEach(b=>bio.observe(b));
}

/* ---------- share card ---------- */
function drawCard(R){
  const cv = $("#share-canvas"), ctx = cv.getContext("2d");
  ctx.fillStyle = "#0e0e0e"; ctx.fillRect(0,0,1200,630);
  // frame
  ctx.strokeStyle = "#fff705"; ctx.lineWidth = 3; ctx.strokeRect(24,24,1152,582);
  ctx.fillStyle = "#8a897f"; ctx.font = "600 22px Barlow, sans-serif";
  ctx.fillText("M Y   H E R O   R E A D I N G", 60, 84);
  ctx.fillStyle = "#fff705";
  ctx.font = "italic 700 84px 'Barlow Condensed', sans-serif";
  ctx.fillText(R.arch.name.toUpperCase(), 56, 178);
  ctx.fillStyle = "#f4f3ed";
  ctx.font = "italic 400 30px Newsreader, Georgia, serif";
  ctx.fillText(R.arch.tagline, 60, 230);
  // picks
  ctx.font = "600 24px Barlow, sans-serif"; ctx.fillStyle = "#8a897f";
  ctx.fillText("MY THREE", 60, 300);
  ctx.font = "italic 700 40px 'Barlow Condensed', sans-serif"; ctx.fillStyle = "#f4f3ed";
  ctx.fillText(R.heroes.map(h=>h.name.toUpperCase()).join("  ·  "), 56, 350);
  // strengths
  ctx.font = "600 24px Barlow, sans-serif"; ctx.fillStyle = "#8a897f";
  ctx.fillText("STRENGTHS", 60, 420);
  ctx.font = "400 25px Newsreader, Georgia, serif"; ctx.fillStyle = "#f4f3ed";
  R.strengths.slice(0,3).forEach((s,i)=>ctx.fillText("—  "+s.text, 60, 462+i*38));
  // footer
  ctx.fillStyle = "#fff705"; ctx.font = "italic 700 26px 'Barlow Condensed', sans-serif";
  ctx.fillText("SYNERGY: "+R.synergy+"%    ·    NEMESIS: "+R.villain.name.toUpperCase()+"    ·    HERO NAME: "+R.heroName.toUpperCase(), 56, 586);
}

/* ---------- full-reading PDF ---------- */
function generatePDF(R){
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({unit:"mm", format:"a4"});
  const W = 210, M = 18, CW = W - 2*M;
  const INK = [22,22,19], DIM = [112,110,102], SOFT = [62,61,55], GOLD = [178,144,0], RED = [178,28,44], FAINT = [233,232,226];
  let y = 24;

  const ensure = n => { if(y + n > 279){ doc.addPage(); y = 22; } };
  function para(t, o={}){
    const {font="helvetica", style="normal", size=10.5, color=INK, gap=4, indent=0} = o;
    doc.setFont(font, style); doc.setFontSize(size); doc.setTextColor(...color);
    const lh = size * 1.45 * 0.3528;
    doc.splitTextToSize(t, CW - indent).forEach(ln=>{ ensure(lh); doc.text(ln, M + indent, y); y += lh; });
    y += gap;
  }
  function kickerOnly(t){
    doc.setFont("helvetica","bold"); doc.setFontSize(8); doc.setTextColor(...DIM);
    doc.text(t.toUpperCase(), M, y); y += 6;
  }
  function sectionHead(kick, title){
    ensure(34); y += 7;
    doc.setDrawColor(...GOLD); doc.setLineWidth(1.4); doc.line(M, y, M + 14, y); y += 7;
    kickerOnly(kick);
    doc.setFont("helvetica","bold"); doc.setFontSize(19); doc.setTextColor(...INK);
    doc.splitTextToSize(title, CW).forEach(ln=>{ ensure(9); doc.text(ln, M, y); y += 8.5; });
    y += 4;
  }
  const strip = html => { const d = document.createElement("div"); d.innerHTML = html; return d.textContent; };

  /* ---- header ---- */
  kickerOnly("Hero Psychology — Your Reading"); y += 4;
  doc.setFont("helvetica","bold"); doc.setFontSize(30); doc.setTextColor(...INK);
  doc.splitTextToSize(R.arch.name.toUpperCase(), CW).forEach(ln=>{ doc.text(ln, M, y); y += 12; });
  y += 2;
  para(R.arch.tagline, {font:"times", style:"italic", size:13.5, color:SOFT, gap:6});
  para("My three:  " + R.heroes.map(h=>h.name).join("  ·  "), {style:"bold", gap:2});
  para(`Trio synergy: ${R.synergy}% — ${R.synergyTag}`, {color:DIM, gap:9});

  /* ---- trait signature bars ---- */
  kickerOnly("Your Trait Signature"); y += 1;
  R.signature.forEach(s=>{
    const label = doc.splitTextToSize(s.name.toUpperCase(), 62);
    const rowH = Math.max(label.length * 3.8, 7.5);
    ensure(rowH + 2);
    doc.setFont("helvetica","normal"); doc.setFontSize(8.5); doc.setTextColor(...SOFT);
    doc.text(label, M, y + 3);
    doc.setFillColor(...FAINT); doc.roundedRect(M + 68, y, CW - 68, 3.4, 1.7, 1.7, "F");
    doc.setFillColor(...GOLD); doc.roundedRect(M + 68, y, (CW - 68) * s.pct / 100, 3.4, 1.7, 1.7, "F");
    y += rowH + 2.5;
  });
  y += 5;
  R.arch.deep.forEach(p=>para(p, {font:"times", size:11.5}));

  /* ---- the three ---- */
  sectionHead("The Psychology Behind Your Three", "Your three, one by one");
  R.heroes.forEach(h=>{
    ensure(48);
    doc.setFont("helvetica","bold"); doc.setFontSize(14); doc.setTextColor(...INK);
    doc.text(`${h.name} — ${h.alias}`, M, y); y += 6.5;
    doc.setFont("helvetica","bold"); doc.setFontSize(8); doc.setTextColor(...GOLD);
    doc.text(RESONANCE_LABEL[h.resonance].toUpperCase(), M, y); y += 6;
    para(h.essence, {font:"times", size:11.5});
    para(`“${h.line}”`, {font:"times", style:"italic", size:11.5, color:SOFT});
    para("You may connect with:", {style:"bold", size:10, gap:2});
    h.admire.forEach(a=>para("—  " + a, {indent:4, gap:2}));
    para("The cost: " + h.shadow, {color:DIM, gap:7});
    ensure(8); doc.setDrawColor(...FAINT); doc.setLineWidth(.3); doc.line(M, y, M + CW, y); y += 8;
  });

  /* ---- deeper themes ---- */
  sectionHead("What the Combination Reveals", "The deeper themes");
  if(R.shared.length){
    R.shared.forEach(t=>{
      ensure(16);
      doc.setFont("helvetica","bold"); doc.setFontSize(12); doc.setTextColor(...INK);
      doc.splitTextToSize(t.name, CW).forEach(ln=>{ ensure(6); doc.text(ln, M, y); y += 5.6; });
      y += 1.5;
      t.deep.forEach(p=>para(p, {font:"times", size:11.5}));
    });
  }else{
    para("Your three share surprisingly little surface overlap — which is itself the finding: you contain multiple, largely separate selves, and you switch between them depending on what the situation demands. That's range, not inconsistency.", {font:"times", size:11.5});
  }

  /* ---- contradiction ---- */
  if(R.tension){
    sectionHead("The Biggest Contradiction", `${R.tA.name} vs ${R.tB.name}`);
    para(R.tension.title + ".", {style:"bold", size:11, color:GOLD, gap:5});
    para(`“${R.tA.line}” — ${R.tA.name}`, {font:"times", style:"italic", size:11.5, color:SOFT, gap:3});
    para(`“${R.tB.line}” — ${R.tB.name}`, {font:"times", style:"italic", size:11.5, color:SOFT, gap:6});
    R.tension.deep.forEach(p=>para(p, {font:"times", size:11.5}));
  }

  /* ---- intersection ---- */
  sectionHead("The Intersection", "Where all three meet");
  para(strip(R.intersection), {font:"times", style:"italic", size:13, color:SOFT});

  /* ---- strengths & blind spots ---- */
  sectionHead("The Ledger", "Strengths & blind spots");
  doc.setFont("helvetica","bold"); doc.setFontSize(12); doc.setTextColor(...GOLD);
  ensure(10); doc.text("Perceived strengths", M, y); y += 6;
  R.strengths.forEach(s=>{
    para("—  " + s.text, {indent:4, gap:1});
    para("via " + s.hero, {size:8.5, color:DIM, indent:4, gap:4});
  });
  y += 3;
  doc.setFont("helvetica","bold"); doc.setFontSize(12); doc.setTextColor(...RED);
  ensure(10); doc.text("Probable blind spots", M, y); y += 6;
  R.blinds.forEach(s=>{
    para("—  " + s.text, {indent:4, gap:1});
    para("via " + s.hero, {size:8.5, color:DIM, indent:4, gap:4});
  });

  /* ---- field notes ---- */
  sectionHead("Field Notes", "The fine print");
  doc.setFont("helvetica","bold"); doc.setFontSize(12); doc.setTextColor(...INK);
  ensure(10); doc.text("Your nemesis: " + R.villain.name, M, y); y += 6;
  para("“" + R.villain.line + "”", {font:"times", style:"italic", size:11.5, color:SOFT, gap:3});
  para(R.villain.deep, {font:"times", size:11.5, gap:7});
  doc.setFont("helvetica","bold"); doc.setFontSize(12);
  ensure(10); doc.text("Your ideal teammate: " + R.mate.name, M, y); y += 6;
  para(teammateWhy(R), {font:"times", size:11.5, gap:7});
  doc.setFont("helvetica","bold"); doc.setFontSize(12);
  ensure(10); doc.text("Your hero name: " + R.heroName, M, y); y += 6;
  para(R.origin, {font:"times", style:"italic", size:11.5, color:SOFT, gap:8});

  /* ---- footer on every page ---- */
  const pages = doc.getNumberOfPages();
  for(let i = 1; i <= pages; i++){
    doc.setPage(i);
    doc.setFont("helvetica","normal"); doc.setFontSize(7.5); doc.setTextColor(...DIM);
    doc.text("Favourite characters aren't a psychological assessment — built for fun.", M, 290);
    doc.text(`${i} / ${pages}`, W - M, 290, {align:"right"});
  }

  doc.save("hero-reading-" + R.arch.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".pdf");
}

/* ---------- actions ---------- */
let current = null;

// flip-card toggle (delegated — cards are re-rendered each run)
$("#hero-breakdowns").addEventListener("click", e=>{
  const card = e.target.closest(".hbc");
  if(card) card.classList.toggle("flipped");
});
// theme tab deck (delegated)
$("#themes-out").addEventListener("click", e=>{
  const tab = e.target.closest(".theme-tab");
  if(!tab || !current) return;
  const panel = $("#theme-panel");
  if(!panel) return;
  document.querySelector("#themes-out .theme-tab.on")?.classList.remove("on");
  tab.classList.add("on");
  panel.classList.add("swap");
  setTimeout(()=>{
    panel.innerHTML = themePanelHTML(current.shared[+tab.dataset.i]);
    panel.classList.remove("swap");
  }, 180);
});

revealBtn.addEventListener("click", async ()=>{
  if(picks.length!==3) return;
  current = analyze(picks);
  renderReading(current);
  await runAnalyzer(current);
  $("#picker-view").hidden = true;
  trayEl.classList.remove("on");
  const rv = $("#reading-view");
  rv.hidden = false;
  window.scrollTo({top:0, behavior:"instant"});
  // archetype name shuffle reveal
  await shuffleText($("#archetype-name"), current.arch.name, 700);
  observeRises();
});

$("#download-pdf").addEventListener("click", ()=>{
  if(!current) return;
  try{
    generatePDF(current);
    $("#share-hint").textContent = "PDF downloaded — the full reading, suitable for framing or overthinking.";
  }catch(e){
    console.error(e);
    $("#share-hint").textContent = "PDF generation hit a snag — the result card and summary still work.";
  }
});

$("#download-card").addEventListener("click", ()=>{
  if(!current) return;
  drawCard(current);
  const a = document.createElement("a");
  a.download = "my-hero-reading.png";
  a.href = $("#share-canvas").toDataURL("image/png");
  a.click();
  $("#share-hint").textContent = "Card downloaded — go start an argument in the group chat.";
});

$("#copy-summary").addEventListener("click", async ()=>{
  if(!current) return;
  const R = current;
  const text =
`MY HERO READING — ${R.arch.name}
${R.arch.tagline}

My three: ${R.heroes.map(h=>h.name).join(" · ")}
Trio synergy: ${R.synergy}% — ${R.synergyTag}
Nemesis: ${R.villain.name} · Ideal teammate: ${R.mate.name} · Hero name: ${R.heroName}

Strengths:
${R.strengths.map(s=>"- "+s.text).join("\n")}

Blind spots:
${R.blinds.map(s=>"- "+s.text).join("\n")}`;
  try{
    await navigator.clipboard.writeText(text);
    $("#share-hint").textContent = "Copied — paste it somewhere and dare people to disagree.";
  }catch{
    $("#share-hint").textContent = "Clipboard blocked by the browser — the download button still works.";
  }
});

$("#restart").addEventListener("click", ()=>{
  picks = [];
  syncPicker();
  $("#reading-view").hidden = true;
  $("#picker-view").hidden = false;
  window.scrollTo({top:0, behavior:"instant"});
  $("#share-hint").textContent = "";
});

/* ---------- boot ---------- */
renderFilters();
renderRoster();
syncPicker();
