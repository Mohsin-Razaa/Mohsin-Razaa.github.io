"use strict";
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const still = matchMedia("(prefers-reduced-motion: reduce)");
const logo = (k, named) => {
  const l = LOGOS[k];
  return l ? `<img class="logo${l[2] ? " white" : ""}" src="${l[0]}" alt="${named ? esc(l[1]) : ""}" title="${esc(l[1])}" width="46" height="46">` : "";
};

/* ---------- content ---------- */
document.title = ME.name;
$("name").textContent = $("who").textContent = ME.name;
$("photo").src = ME.photo;
$("photo").alt = "Portrait of " + ME.name;
$("resume").hidden = !ME.links.resume;
if (ME.links.resume) $("resume").href = ME.links.resume;
$("role").textContent = ME.role;
$("intro").textContent = ME.intro;
$("status").textContent = ME.status;
$("status").hidden = !ME.status;
$("aboutText").innerHTML = ME.about.map(p => `<p>${esc(p)}</p>`).join("");
$("edu").innerHTML = ME.education.map(e => `<div><b>${esc(e.title)}</b><span>${esc([e.place, e.when].filter(Boolean).join(", "))}</span><p>${esc(e.text)}</p></div>`).join("");
$("skillList").innerHTML = ME.skills.map(g => `<div class="group"><h3>${esc(g.area)}${g.note ? `<span>${esc(g.note)}</span>` : ""}</h3><ul>${g.items.map(([n, k]) => `<li>${logo(k)}${esc(n)}</li>`).join("")}</ul></div>`).join("");

const STEPS = [["Documents", "Text and PDF files"], ["Chunks", "250 characters, 50 overlap"], ["Embeddings", "768 numbers per chunk"], ["ChromaDB", "Stored with source and page"], ["Retrieve", "Three closest chunks"], ["Answer", "Written by a local model"]];
const PARTS = [["Word embeddings", 646400], ["Transformer block", 10656], ["Classifier", 681]];
const FLOWS = [["10.0.0.15", "443", "Normal"], ["203.0.113.7", "22", "Brute force"], ["198.51.100.4", "1-1024", "Port scan"], ["10.0.0.22", "80", "Normal"], ["Many hosts", "80", "SYN flood"]];
const axis = (x0, y0, x1, y1, ys, xs) => ys.map(([v, y]) => `<line class="grid" x1="${x0}" y1="${y}" x2="${x1}" y2="${y}"/><text x="${x0 - 6}" y="${y + 4}" text-anchor="end">${v}</text>`).join("") + xs.map(([v, x]) => `<text x="${x}" y="${y1 + 16}" text-anchor="middle">${v}</text>`).join("") + `<line class="base" x1="${x0}" y1="${y1}" x2="${x1}" y2="${y1}"/>`;
function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }
const bump = (t, at, peak, w) => peak * Math.exp(-((t - at) ** 2) / (2 * w * w));
function aimChart() { // 1 second of crosshair speed, one sample per 128-tick update
  const X = t => 46 + t * .27, Y = v => 150 - v * .052, r = rng(7), q = rng(19), T = Array.from({ length: 129 }, (_, i) => i * 7.8125);
  const human = T.map(t => Math.max(0, 55 + 35 * Math.sin(t / 37) + (r() - .5) * 70 + bump(t, 120, 640, 42) + bump(t, 178, -120, 14) + bump(t, 200, 150, 16) + bump(t, 445, 430, 58) + bump(t, 520, 110, 18) + bump(t, 760, 860, 36) + bump(t, 812, 210, 15)));
  const snaps = [[234, 2150], [562, 1850], [883, 2380]];
  const bot = T.map(t => { for (const [at, pk] of snaps) { const d = t - at; if (Math.abs(d) < 4) return pk; if (d > -12 && d < 0) return pk * .35; if (d > 0 && d < 70) return 3 + q() * 4; } return Math.max(0, 40 + (q() - .5) * 40); });
  const line = vs => vs.map((v, i) => `${i ? "L" : "M"}${X(T[i]).toFixed(1)} ${Y(Math.min(2450, v)).toFixed(1)}`).join(" ");
  return `<svg class="plot" viewBox="0 0 320 180" role="img" aria-label="Over one second, human crosshair speed is noisy with smooth flicks below 900 degrees per second; the aimbot holds unnaturally still and makes three instant snaps above 1800 degrees per second">${axis(46, 20, 316, 150, [["0", Y(0)], ["1000", Y(1000)], ["2000°/s", Y(2000)]], [["0", X(0)], ["250", X(250)], ["500", X(500)], ["750", X(750)], ["1 s", X(1000) - 4]])}
<line class="limit" x1="46" y1="${Y(1100)}" x2="316" y2="${Y(1100)}"/><text class="lt" x="314" y="${Y(1100) - 6}" text-anchor="end">Human limit</text>
<path class="hum thin" d="${line(human)}"/><path class="bot thin" d="${line(bot)}"/>${snaps.map(([at, pk]) => `<circle class="dot" cx="${X(at).toFixed(1)}" cy="${Y(pk).toFixed(1)}" r="3.2"/>`).join("")}</svg>`;
}
function trigChart() { // reaction times in 10 ms bins, 0-500 ms
  const X = t => 46 + t * .54, Y = n => 150 - n * .92, r = rng(41), s = .22, mu = Math.log(235);
  const bars = Array.from({ length: 50 }, (_, i) => {
    const mid = i * 10 + 5, x = X(i * 10) + .5;
    const human = Math.round(1000 * 10 * Math.exp(-((Math.log(mid) - mu) ** 2) / (2 * s * s)) / (mid * s * 2.5066) * (.85 + r() * .3));
    const bot = Math.round(300 * 10 * Math.exp(-((mid - 28) ** 2) / (2 * 81)) / (9 * 2.5066) * (.85 + r() * .3));
    return (human > 0 ? `<rect class="hum" x="${x}" y="${Y(human)}" width="4.4" height="${150 - Y(human)}" rx="1"/>` : "") + (bot > 0 ? `<rect class="bot" x="${x}" y="${Y(bot)}" width="4.4" height="${150 - Y(bot)}" rx="1"/>` : "");
  }).join("");
  return `<svg class="plot" viewBox="0 0 320 180" role="img" aria-label="Human reaction times spread from about 150 to 400 milliseconds, peaking near 230; triggerbot shots are packed between 10 and 50 milliseconds">${axis(46, 20, 316, 150, [["0", Y(0)], ["50", Y(50)], ["100", Y(100)]], [["0", X(0)], ["100", X(100)], ["200", X(200)], ["300", X(300)], ["400", X(400)], ["500 ms", X(500) - 12]])}
<line class="limit v" x1="${X(120)}" y1="4" x2="${X(120)}" y2="150"/><text class="lt" x="${X(120) + 5}" y="12">Faster than human</text>${bars}</svg>`;
}
function trafficChart() {
  const pts = Array.from({ length: 41 }, (_, i) => [20 + i * 7.4, 96 - (18 + 10 * Math.sin(i * 1.3) + 6 * Math.cos(i * .7) + (i >= 26 && i <= 31 ? [40, 66, 72, 70, 50, 20][i - 26] : 0))]);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return `<svg class="plot traffic" viewBox="0 0 320 110" role="img" aria-label="Packets per second over time, with a sudden spike marked as an attack"><line class="grid" x1="20" y1="30" x2="316" y2="30"/><line class="grid" x1="20" y1="63" x2="316" y2="63"/><line class="base" x1="20" y1="96" x2="316" y2="96"/><rect class="alert" x="${pts[26][0] - 4}" y="8" width="${pts[31][0] - pts[26][0] + 8}" height="88" rx="4"/><path class="area" d="${line} L316 96 L20 96Z"/><path class="hum" d="${line}"/><text class="lt" x="${pts[31][0] + 8}" y="20">Attack</text><text x="20" y="108">Packets per second</text></svg>`;
}
const LEVELS = ["Underweight", "Normal", "Overweight I", "Overweight II", "Obesity I", "Obesity II", "Obesity III"];
const PICTURE = {
  rag: () => `<ol class="flow">${STEPS.map(([a, b], i) => `<li style="--i:${i}"><b>${a}</b><span>${b}</span></li>`).join("")}</ol>`,
  params: () => `<div class="big">657,737</div><p class="cap" style="margin-top:8px">trainable parameters, and where they sit</p><div class="share">${PARTS.map(([n, v]) => `<div><span>${n}</span><b>${v.toLocaleString("en")}</b></div><i style="--w:${v / 6577.37}%"></i>`).join("")}</div>`,
  churn: () => `<div class="dots" aria-hidden="true">${Array.from({ length: 304 }, (_, i) => `<i${i % 22 === 9 ? ' class="hit"' : ""}></i>`).join("")}</div><p class="cap">Each dot is one of the 304 customers who left. The 14 white ones are all the model caught.</p>`,
  game: () => `<div class="board" id="board" role="group" aria-label="Tic-tac-toe board"></div><div class="play"><p id="tttMsg" aria-live="polite"></p><button class="btn" id="tttNew" type="button">New game</button></div>`,
  nurture: () => `<div class="chat"><p class="q">My 2 year old won't sleep at night. What can I do?</p><p class="a">That's very common at this age. Try a calm routine at the same time each night: bath, a short story, then lights off. Keep screens away for an hour before bed.</p><p class="q typing"><i></i><i></i><i></i></p></div><p class="cap">An example of the kind of question parents can ask.</p>`,
  phish: () => `<div class="urls"><div class="u bad"><code>paypa1-login.verify-account.xyz/secure</code><span>Lookalike name</span><span>No HTTPS</span><span>Odd ending</span><b>Phishing</b></div><div class="u ok"><code>paypal.com/signin</code><span>Known domain</span><span>HTTPS</span><b>Safe</b></div><div class="u bad"><code>192.168.4.21/bank/update-details.php</code><span>IP address</span><span>Asks for details</span><b>Phishing</b></div></div><p class="cap">The kind of clues the model reads from a link.</p>`,
  cheat: () => `<ol class="pipe">${[["Demo file", ".dem match recording"], ["Aim movement", "View angles, tick by tick"], ["Features", "Velocity, acceleration, jerk"], ["LSTM", "Learns patterns over time"], ["Verdict", "Clean, aimbot or triggerbot"]].map(([a, b], i) => `<li><b>${a}</b><span>${b}</span></li>`).join("")}</ol><div class="charts"><div class="chart"><h4>Aimbot <span>Crosshair speed over one second of a round</span></h4>${aimChart()}<div class="legend"><span class="hum">Human player</span><span class="bot">Aimbot</span></div></div><div class="chart"><h4>Triggerbot <span>Time from enemy on crosshair to shot</span></h4>${trigChart()}<div class="legend"><span class="hum">Human players (1,000 shots)</span><span class="bot">Triggerbot (300 shots)</span></div></div></div><p class="cap">Illustration of the patterns the detector looks for.</p>`,
  farm: () => `<div class="route"><p class="lbl">Before</p><div class="hops old"><span>Farmer</span><i></i><span>Mandi</span><i></i><span>Wholesaler</span><i></i><span>Restaurant</span></div><p class="lbl">With FarmFetch</p><div class="hops new"><span>Farmer</span><i></i><span>Restaurant</span></div></div><div class="order"><div><b>New order</b><span>Tomatoes, 40 kg</span><span>Green Valley Farm → Spice Route Kitchen</span></div><em>Accepted</em></div><p class="cap">Fewer hands between the field and the plate.</p>`,
  ids: () => `${trafficChart()}<table class="flows"><thead><tr><th>Source</th><th>Port</th><th>Verdict</th></tr></thead><tbody>${FLOWS.map(([src, port, v]) => `<tr><td>${src}</td><td>${port}</td><td><b class="${v === "Normal" ? "ok" : "bad"}">${v}</b></td></tr>`).join("")}</tbody></table><p class="cap">Example traffic: the spike is a flooding attack, flagged in red.</p>`,
  obesity: () => `<ol class="levels">${LEVELS.map((n, i) => `<li style="--i:${i}"${i === 3 ? ' class="on"' : ""}>${n}</li>`).join("")}</ol><div class="inputs">${["Diet", "Water", "Exercise", "Screen time", "Transport", "Family history"].map(n => `<span>${n}</span>`).join("")}</div><p class="cap">Habits go in, one of seven weight levels comes out.</p>`
};
$("projectList").innerHTML = ME.projects.map(p => `<article class="case${p.wide ? " wide" : ""}"><div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><p class="res">${esc(p.result)}</p>${p.stats ? `<div class="stats">${p.stats.map(([v, n, d]) => `<div><b>${esc(v)}</b><span>${esc(n)}</span>${d ? `<small>${esc(d)}</small>` : ""}</div>`).join("")}</div>` : ""}<div class="stack">${p.stack.map(k => logo(k, true)).join("")}<span>${esc(p.also || "")}</span></div>${p.link ? `<p style="margin-top:20px"><a href="${esc(p.link)}">View the code</a></p>` : ""}</div>${PICTURE[p.art] ? `<div class="art">${PICTURE[p.art]()}</div>` : ""}</article>`).join("");

const ART = {
  flag: `<path d="M20 148q90-34 180 0z" fill="#3a2175"/><path d="M62 22v118" stroke="#e4d9ff" stroke-width="8" stroke-linecap="round"/><path class="mv" d="M66 26q34-16 62 0t58 0v58q-30 16-58 0t-62 0z" fill="#8b5cf6"/>`,
  game: `<g class="mv"><path d="M62 46h96c34 0 46 92 22 94-18 2-26-28-42-28H82c-16 0-24 30-42 28-24-2-12-94 22-94z" fill="#6d3df0"/><path d="M74 66v28M60 80h28" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="140" cy="88" r="8" fill="#c4abff"/><circle cx="158" cy="70" r="8" fill="#fff"/></g>`,
  music: `<path d="M34 112V88a76 66 0 0 1 152 0v24" fill="none" stroke="#e4d9ff" stroke-width="11"/><rect x="20" y="92" width="32" height="52" rx="14" fill="#8b5cf6"/><rect x="168" y="92" width="32" height="52" rx="14" fill="#8b5cf6"/>${[70, 88, 106, 124, 142].map((x, i) => `<rect class="mv" x="${x}" y="${[96, 76, 64, 82, 100][i]}" width="10" height="${[44, 64, 76, 58, 40][i]}" rx="5" fill="#c4abff"/>`).join("")}`,
  book: `<path d="M110 44Q68 20 18 34v100q50-12 92 12 42-24 92-12V34q-50-14-92 10z" fill="#6d3df0"/><path d="M110 40Q70 20 28 30v92q44-8 82 14z" fill="#f5f1ff"/><path class="mv" d="M110 40q40-20 82-10v92q-44-8-82 14z" fill="#c4abff"/><path d="M46 52q22-2 44 8M46 72q22-2 44 8M46 92q22-2 44 8" stroke="#6d3df0" stroke-width="5" fill="none" stroke-linecap="round"/>`
};
$("hobbyList").innerHTML = ME.hobbies.map(h => `<div class="${esc(h.art)}"><svg viewBox="0 0 220 156" aria-hidden="true">${ART[h.art] || ART.flag}</svg><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></div>`).join("");

$("mail").textContent = ME.links.email;
$("mail").href = "mailto:" + ME.links.email;
const ICON = {
  GitHub: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.4-1.3-5.4-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>',
  LinkedIn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
  Email: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  "Résumé": '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6m-3 3 3 3 3-3"/></svg>'
};
const SOCIAL = [["GitHub", ME.links.github], ["LinkedIn", ME.links.linkedin], ["Email", ME.links.email && "mailto:" + ME.links.email], ["Résumé", ME.links.resume]].filter(l => l[1]);
const ext = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : "";
$("social").innerHTML = SOCIAL.map(([n, u]) => `<a class="soc" href="${esc(u)}"${ext(u)}>${ICON[n]}<span>${n}</span></a>`).join("");
$("heroSocial").innerHTML = SOCIAL.filter(l => l[0] === "GitHub" || l[0] === "LinkedIn").map(([n, u]) => `<a class="ico" href="${esc(u)}"${ext(u)} aria-label="${n}" title="${n}">${ICON[n]}</a>`).join("");
$("foot").textContent = `${ME.name}, ${new Date().getFullYear()}`;
$("copy").onclick = async () => {
  try { await navigator.clipboard.writeText(ME.links.email); $("copy").textContent = "Copied"; }
  catch { $("copy").textContent = "Select the address to copy"; }
  setTimeout(() => $("copy").textContent = "Copy email", 1800);
};

/* ---------- labs ---------- */
const tabs = [1, 2, 3];
tabs.forEach(n => $("t" + n).onclick = () => tabs.forEach(m => {
  $("p" + m).hidden = m !== n;
  $("t" + m).setAttribute("aria-pressed", m === n);
}));

function checkHeaders() {
  const h = {};
  $("hd").value.split(/\r?\n/).forEach(l => {
    const m = l.match(/^\s*([\w-]+)\s*:\s*(.*)$/);
    if (m) h[m[1].toLowerCase()] = m[2].trim();
  });
  const csp = h["content-security-policy"] || "";
  const age = +((h["strict-transport-security"] || "").match(/max-age="?(\d+)/i) || [])[1] || 0;
  const list = [
    [!!csp, "Content-Security-Policy", "limits which scripts can run"],
    [age >= 15552000, "Strict-Transport-Security", "keeps visitors on HTTPS for at least six months"],
    [/^nosniff$/i.test(h["x-content-type-options"] || ""), "X-Content-Type-Options", "stops files being read as a different type"],
    [/^(deny|sameorigin)$/i.test(h["x-frame-options"] || "") || /frame-ancestors/i.test(csp), "Frame protection", "blocks clickjacking"],
    [!!h["referrer-policy"], "Referrer-Policy", "controls what other sites learn from links"],
    [!/\d/.test(h.server || ""), "Server version hidden", "gives attackers less to look up"]
  ];
  $("hdSum").textContent = `${list.filter(l => l[0]).length} of ${list.length} protections in place`;
  $("hdOut").innerHTML = list.map(([good, n, why]) => `<li class="${good ? "" : "bad"}"><b>${good ? "Pass" : "Fix"}</b><span>${n}: ${why}</span></li>`).join("");
}
$("hd").oninput = checkHeaders;
checkHeaders();

function inspect() {
  const t = $("xs").value;
  const doc = new DOMParser().parseFromString(t, "text/html"); // inert: nothing loads or runs
  const els = [...doc.querySelectorAll("head *, body *")], risks = [];
  els.forEach(e => {
    const n = e.localName;
    if (n === "script") risks.push("a <script> that runs straight away");
    if (["iframe", "object", "embed"].includes(n)) risks.push(`an embedded <${n}>`);
    [...e.attributes].forEach(a => {
      if (/^on/i.test(a.name)) risks.push(`an <${n}> whose ${a.name} runs code`);
      if (/^(href|src|action|formaction)$/i.test(a.name) && /^javascript:/i.test(a.value.replace(/[\u0000- ]/g, ""))) risks.push(`a javascript: address in <${n}>`);
    });
  });
  const list = a => [...new Set(a)].join(", ");
  $("xsSum").textContent = risks.length ? "This comment could run code" : els.length ? "It adds HTML, but no script was found" : "Plain text, nothing to run";
  $("xsRaw").textContent = risks.length ? `The browser creates ${list(risks)}.` : els.length ? `The browser creates ${list(els.map(e => `<${e.localName}>`))}. That can still change how the page looks.` : "It shows up as ordinary text.";
  $("xsSafe").textContent = t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;") || " ";
}
$("xs").oninput = inspect;
inspect();

const COMMON = /password|qwerty|letmein|welcome|admin|sunshine|iloveyou|dragon|monkey|football|princess|login|abc123/gi;
function strength(p) {
  let pool = 0;
  if (/[a-z]/.test(p)) pool += 26;
  if (/[A-Z]/.test(p)) pool += 26;
  if (/\d/.test(p)) pool += 10;
  if (/[^a-zA-Z0-9]/.test(p)) pool += 33;
  // Common words, years, repeats and runs count as about one character each.
  const eff = p.replace(COMMON, "~").replace(/(19|20)\d\d/g, "~").replace(/(.)\1{2,}/g, "$1").replace(/0?123456?7?8?9?|abcd?e?f?/gi, "~");
  return { bits: eff.length * Math.log2(pool || 1), weak: eff.length < p.length };
}
function duration(s) {
  if (s < 1) return "Cracked in under a second";
  for (const [n, u] of [[60, "second"], [60, "minute"], [24, "hour"], [365, "day"], [1000, "year"]]) {
    if (s < n) { const v = Math.max(1, Math.round(s)); return `About ${v} ${u}${v > 1 ? "s" : ""}`; }
    s /= n;
  }
  return s < 1e3 ? "Thousands of years" : "Millions of years or more";
}
$("pw").oninput = () => {
  const p = $("pw").value, { bits, weak } = strength(p);
  $("pwBar").style.transform = `scaleX(${Math.min(1, bits / 90)})`;
  $("pwOut").textContent = p ? duration(2 ** bits / 2 / 1e10) : "Type something first";
  $("pwTip").textContent = !p ? "" : weak ? "It contains a common word, year or pattern, and attackers try those first." : bits < 60 ? "Length helps most. Try four unrelated words." : "Good. Use it on one site only.";
};
$("pw").oninput();

/* ---------- tic-tac-toe: minimax with alpha-beta ---------- */
if ($("board")) {
  const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const winLine = b => LINES.find(([a, c, d]) => b[a] && b[a] === b[c] && b[a] === b[d]);
  let cells, over, seen;
  const minimax = (b, me, depth, alpha, beta) => {
    seen++;
    const w = winLine(b);
    if (w) return b[w[0]] === "O" ? 10 - depth : depth - 10;
    if (b.every(Boolean)) return 0;
    let best = me ? -99 : 99;
    for (let i = 0; i < 9; i++) {
      if (b[i]) continue;
      b[i] = me ? "O" : "X";
      const v = minimax(b, !me, depth + 1, alpha, beta);
      b[i] = "";
      if (me) { best = Math.max(best, v); alpha = Math.max(alpha, v); }
      else { best = Math.min(best, v); beta = Math.min(beta, v); }
      if (beta <= alpha) break;
    }
    return best;
  };
  const MARK = {
    X: '<svg viewBox="0 0 100 100"><path pathLength="1" d="M14 14l72 72M86 14L14 86"/></svg>',
    O: '<svg viewBox="0 0 100 100"><circle pathLength="1" cx="50" cy="50" r="38"/></svg>'
  };
  $("board").innerHTML = '<button type="button"></button>'.repeat(9);
  const squares = [...$("board").children], say = t => $("tttMsg").textContent = t;
  const label = i => {
    squares[i].setAttribute("aria-label", `Square ${i + 1}, ${cells[i] || "empty"}`);
    squares[i].setAttribute("aria-disabled", !!cells[i]);
  };
  const mark = (i, m) => { cells[i] = m; squares[i].innerHTML = MARK[m]; label(i); };
  const finish = () => {
    const w = winLine(cells);
    if (w) { over = true; w.forEach(i => squares[i].classList.add("win")); say(cells[w[0]] === "X" ? "You won." : "The computer wins."); }
    else if (cells.every(Boolean)) { over = true; say("A draw, the best possible result."); }
    return over;
  };
  squares.forEach((s, i) => s.onclick = () => {
    if (over || cells[i]) return;
    mark(i, "X");
    if (finish()) return;
    seen = 0;
    let best = -99, move = 0;
    cells.forEach((c, k) => {
      if (c) return;
      cells[k] = "O";
      const v = minimax(cells, false, 1, best, 99);
      cells[k] = "";
      if (v > best) { best = v; move = k; }
    });
    mark(move, "O");
    if (!finish()) say(`Checked ${seen.toLocaleString()} positions. Your move.`);
  });
  const reset = () => {
    cells = Array(9).fill(""); over = false;
    squares.forEach((s, i) => { s.innerHTML = ""; s.classList.remove("win"); label(i); });
    say("You are X. Try to beat it.");
  };
  $("tttNew").onclick = reset;
  reset();
}

/* ---------- hero globe: a network with traffic and a scan passing over it ---------- */
const cv = $("globe"), cx = cv.getContext("2d"), hero = $("top"), N = 1100;
const pts = Array.from({ length: N }, (_, i) => {
  const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), a = i * 2.399963;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});
const hubs = [40, 180, 260, 333, 420, 505, 590, 660, 745, 830, 915, 1010];
const links = hubs.map((h, i) => ({ a: pts[h], b: pts[hubs[(i * 5 + 3) % hubs.length]], t: (i * .37) % 1.6 })).filter(l => l.a !== l.b);
let W, H, gx, gy, R, dim, spin = .6, tilt = .35, aim = .35, push = 0, last = performance.now(), visible = true, frame = 0;
function size() {
  const d = Math.min(devicePixelRatio || 1, 2), small = hero.clientWidth < 760;
  W = hero.clientWidth; H = hero.clientHeight;
  cv.width = W * d; cv.height = H * d;
  cx.setTransform(d, 0, 0, d, 0, 0);
  R = small ? W * .5 : Math.min(H * .41, W * .27);
  gx = small ? W * .86 : W - Math.max(W * .05, (W - 1200) / 2) - R;
  gy = small ? H * .27 : H * .53;
  dim = small ? .65 : 1;
}
function project([x, y, z], k = 1) {
  const cs = Math.cos(spin), sn = Math.sin(spin), ct = Math.cos(tilt), st = Math.sin(tilt);
  const X = x * cs + z * sn, Z = z * cs - x * sn;
  return [gx + X * R * k, gy + (y * ct - Z * st) * R * k, Z * ct + y * st];
}
function along(l, t) { // great-circle point lifted off the surface
  const dot = l.a[0] * l.b[0] + l.a[1] * l.b[1] + l.a[2] * l.b[2];
  const o = Math.acos(Math.max(-1, Math.min(1, dot))), s = Math.sin(o) || 1;
  const p = Math.sin((1 - t) * o) / s, q = Math.sin(t * o) / s;
  return project(l.a.map((v, i) => v * p + l.b[i] * q), 1 + .22 * Math.sin(Math.PI * t) * Math.min(1, o));
}
function draw(now) {
  cx.clearRect(0, 0, W, H);
  const scan = still.matches ? -9 : (now / 3800 % 1.5) * 2.4 - 1.3;
  for (const p of pts) {
    const [x, y, z] = project(p), hit = Math.max(0, 1 - Math.abs(p[1] - scan) / .14);
    const a = (z > 0 ? .45 + .55 * z : .16) * dim, s = (z > 0 ? 1.7 + 1.7 * z : 1.2) + hit * 1.3;
    cx.fillStyle = hit > .05 && z > 0 ? `rgba(255,255,255,${Math.min(1, a + hit * .5)})` : `rgba(178,146,255,${a})`;
    cx.fillRect(x - s / 2, y - s / 2, s, s);
  }
  cx.lineWidth = 1.8; cx.lineCap = "round";
  for (const l of links) {
    const t = still.matches ? 1 : l.t, from = Math.max(0, t - .6), to = Math.min(1, t);
    if (to <= from) continue;
    let prev = along(l, from);
    for (let i = 1; i <= 18; i++) {
      const c = along(l, from + (to - from) * i / 18);
      cx.strokeStyle = `rgba(216,196,255,${(c[2] > -.1 ? .95 : .12) * i / 18 * dim})`;
      cx.beginPath(); cx.moveTo(prev[0], prev[1]); cx.lineTo(c[0], c[1]); cx.stroke();
      prev = c;
    }
    if (t < 1 && prev[2] > -.1) { cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(prev[0], prev[1], 3, 0, 7); cx.fill(); }
  }
}
function step(now) {
  frame = 0;
  const dt = Math.max(0, Math.min(40, now - last)); last = now;
  spin += dt * .00013 + push * dt;
  push *= Math.pow(.95, dt / 16.7);
  tilt += (aim - tilt) * .04;
  for (const l of links) if ((l.t += dt * .00045) > 1.6) l.t = -.2;
  draw(now);
  run();
}
function run() { if (!frame && visible && !still.matches) frame = requestAnimationFrame(step); }
hero.addEventListener("pointermove", e => {
  push = Math.max(-.0012, Math.min(.0012, push + e.movementX * .000012));
  aim = .35 + (e.clientY / innerHeight - .5) * -.4;
});
new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = performance.now(); run(); }).observe(hero);
const sizer = new ResizeObserver(() => { size(); draw(performance.now()); });
sizer.observe(hero);
still.addEventListener("change", () => { draw(performance.now()); run(); });
size();
run();
const bar = () => $("bar").classList.toggle("on", scrollY > hero.offsetHeight * .5);
addEventListener("scroll", bar, { passive: true });
bar();
}
