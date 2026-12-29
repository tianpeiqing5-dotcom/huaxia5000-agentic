import { TOPICS, topicById } from "./data.js";
import { IMAGES } from "./images.js";
import { loadSite, runAgent, localAnswer, DEFAULT_ROUTER, DEFAULT_MODEL } from "./runtime.js";

const $ = s => document.querySelector(s);
const ERA_COLORS = [
  [/Xia/, "#2e6f6a", "Xia 夏"], [/Shang/, "#8c5a1b", "Shang 商"],
  [/Zhou/, "#7a3b2e", "Zhou 周"], [/Spring and Autumn/, "#4a5d23", "Spring & Autumn 春秋"],
  [/Warring States/, "#5b3a6e", "Warring States 战国"], [/^Qin$/, "#8c2f1b", "Qin 秦"],
];
const eraColor = era => (ERA_COLORS.find(([re]) => re.test(era)) || [null, "#b8862f"])[1];
const chat = $("#chat"), input = $("#chat-input"), form = $("#chat-form");
$("#hero-img").src = IMAGES.qinunification;
const STORE = "huaxia5000.byok", LIST = "huaxia5000.readingList";
let site = null;

const readingList = {
  get: () => { try { return JSON.parse(localStorage.getItem(LIST) || "[]"); } catch { return []; } },
  add: id => { const l = readingList.get(); if (!l.includes(id)) l.push(id); localStorage.setItem(LIST, JSON.stringify(l)); renderList(); return l; },
  clear: () => { localStorage.removeItem(LIST); renderList(); },
};
function renderList() {
  const l = readingList.get();
  $("#reading-list-line").textContent = l.length
    ? `Reading list: ${l.map(id => topicById(id)?.titleEn || id).join(" · ")}`
    : "Reading list is empty. Ask the agents to bookmark an episode.";
}

function showTopic(t) {
  const card = $("#topic-card");
  card.hidden = false;
  card.innerHTML = "";
  const img = document.createElement("img");
  img.src = IMAGES[t.id] || `images/${t.id}.jpg`; img.alt = `${t.titleEn} — ${t.titleZh}`;
  img.className = "topic-img"; img.loading = "lazy";
  img.onerror = () => img.remove();
  const h = document.createElement("h3"); h.textContent = `${t.titleEn} · ${t.titleZh}`;
  const meta = document.createElement("p"); meta.className = "meta";
  meta.textContent = `${t.era} · ${t.year} · ${t.figures.join(", ")}`;
  const en = document.createElement("p"); en.textContent = t.summaryEn;
  const zh = document.createElement("p"); zh.textContent = t.summaryZh;
  const misc = document.createElement("p"); misc.className = "meta";
  misc.textContent = `Common misconception: ${t.misconceptionEn} 常见误解：${t.misconceptionZh}`;
  const src = document.createElement("p"); src.className = "meta";
  src.textContent = `Sources: ${t.sources.join("; ")}. ${t.factNote}`;
  card.append(img, h, meta, en, zh, misc, src);
  card.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

const legend = $("#era-legend");
for (const [, color, label] of ERA_COLORS) {
  const chip = document.createElement("span"); chip.className = "era-chip";
  chip.innerHTML = `<i style="background:${color}"></i>`;
  chip.append(label); legend.append(chip);
}
const timeline = $("#timeline");
for (const t of TOPICS) {
  const li = document.createElement("li");
  const b = document.createElement("button"); b.type = "button";
  b.innerHTML = `<i class="era-dot" style="background:${eraColor(t.era)}"></i>`;
  b.append(`${t.titleZh} ${t.titleEn}`);
  b.style.borderColor = eraColor(t.era);
  b.title = `${t.era} · ${t.year}`;
  b.addEventListener("click", () => {
    timeline.querySelectorAll("button").forEach(x => x.classList.remove("active"));
    b.classList.add("active"); showTopic(t);
  });
  li.append(b); timeline.append(li);
}
renderList();

function settings() {
  try { return JSON.parse(localStorage.getItem(STORE) || "{}"); } catch { return {}; }
}
function fillSettings() {
  const s = settings();
  $("#key-input").value = s.apiKey || "";
  $("#router-input").value = s.router || "";
  $("#model-input").value = s.model || "";
  $("#settings-status").textContent = s.apiKey
    ? `Key saved. Router: ${s.router || DEFAULT_ROUTER} · Model: ${s.model || DEFAULT_MODEL}`
    : "No key saved — offline corpus mode.";
}
$("#key-save").addEventListener("click", () => {
  localStorage.setItem(STORE, JSON.stringify({
    apiKey: $("#key-input").value.trim(),
    router: $("#router-input").value.trim(),
    model: $("#model-input").value.trim(),
  }));
  fillSettings();
  addMsg("system", "Settings saved. Ask the agents a question.");
});
$("#key-delete").addEventListener("click", () => { localStorage.removeItem(STORE); fillSettings(); });
fillSettings();

function addMsg(role, text) {
  const div = document.createElement("div");
  div.className = `msg ${role}`;
  div.textContent = text;
  chat.append(div);
  div.scrollIntoView({ behavior: "smooth", block: "nearest" });
  return div;
}

function confirmIrreversible(name) {
  return new Promise(resolve => {
    const dlg = $("#confirm-dialog");
    $("#confirm-body").textContent = name === "website_clear_reading_list"
      ? "Clear your whole reading list? This cannot be undone."
      : `Run ${name}? This cannot be undone.`;
    const done = v => { dlg.close(); resolve(v); };
    $("#confirm-yes").onclick = () => done(true);
    $("#confirm-no").onclick = () => done(false);
    dlg.addEventListener("cancel", () => resolve(false), { once: true });
    dlg.showModal();
  });
}

async function ask(request) {
  addMsg("user", request);
  const pending = addMsg("agent", "…");
  try {
    if (!site) site = await loadSite(".");
    const s = settings();
    if (!s.apiKey) { pending.textContent = localAnswer(request); return; }
    const answer = await runAgent({
      network: site.network, agentName: site.entry.front_man, request,
      router: s.router || site.manifest.llm_router?.base_url || DEFAULT_ROUTER,
      model: s.model || site.manifest.llm_router?.default_model || DEFAULT_MODEL,
      apiKey: s.apiKey,
      ctx: { confirmIrreversible, showTopic, readingList,
             onEvent: e => { pending.textContent = `… ${e.agent} → ${e.tool}`; } },
    });
    pending.textContent = answer;
  } catch (e) {
    pending.textContent = `Error: ${e.message}. Falling back to local corpus search.\n\n${localAnswer(request)}`;
  }
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const q = input.value.trim();
  if (!q) return;
  input.value = "";
  ask(q);
});
input.addEventListener("keydown", e => {
  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); }
});
for (const b of document.querySelectorAll(".sample"))
  b.addEventListener("click", () => ask(b.textContent.trim()));

addMsg("agent", "Welcome to Huaxia 5000. Ask me about any episode on the timeline — in English or Chinese. Add your own API key in AI model settings for full agent answers, or ask now for grounded corpus results.");
