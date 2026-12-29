// Huaxia 5000 browser runtime (original implementation for this site).
// Loads agent-manifest.json + the published .network.json, validates the graph,
// and runs the front agent in the visitor's browser against an OpenAI-compatible
// router with the visitor's own key (BYOK). Sub-agents are offered to the model
// as tools; website_* tools are grounded site actions over the local corpus.
// The visitor's key is sent only to the router they configured.
import { TOPICS, searchTopics, topicById } from "./data.js";

export const DEFAULT_ROUTER = "https://api.otari.ai/api/v1";
export const DEFAULT_MODEL = "alibaba/qwen3.8-flash";
const MAX_STEPS = 8;

export function validateNetwork(network, frontMan) {
  const errors = [];
  if (!network || !Array.isArray(network.tools) || network.tools.length === 0)
    return ["network.tools must list at least one agent"];
  const names = new Set();
  for (const a of network.tools) {
    if (!a.name) errors.push("an agent has no name");
    if (names.has(a.name)) errors.push(`duplicate agent name: ${a.name}`);
    names.add(a.name);
    if (a.toolbox) continue; // website_* toolbox entry, not an agent
    if (!a.function?.description) errors.push(`agent ${a.name} has no function.description`);
    if (!a.instructions) errors.push(`agent ${a.name} has no instructions`);
  }
  if (!names.has(frontMan)) errors.push(`front_man ${frontMan} is not an agent in the network`);
  for (const a of network.tools)
    for (const t of a.tools || [])
      if (typeof t === "string" && !names.has(t) && !t.startsWith("website_") && !/^https?:\/\//.test(t))
        errors.push(`agent ${a.name} references unknown tool: ${t}`);
  return errors;
}

// ---- Grounded site actions (effects: read / write / irreversible) ----
export const ACTIONS = {
  search_sources: { effect: "read",
    description: "Search the Huaxia 5000 bilingual episode corpus for grounded facts, classical sources, and fact-versus-legend notes.",
    parameters: { type: "object", properties: { query: { type: "string", description: "Topic, person, or question to search for, English or Chinese." } }, required: ["query"] },
    run: ({ query }) => searchTopics(query).map(t => ({
      id: t.id, title: t.titleEn, titleZh: t.titleZh, era: t.era, date: t.year,
      figures: t.figures, summary: t.summaryEn, summaryZh: t.summaryZh,
      sources: t.sources, factNote: t.factNote, misconceptionEn: t.misconceptionEn, misconceptionZh: t.misconceptionZh })) },
  get_timeline: { effect: "read",
    description: "Return the ordered Huaxia 5000 episode timeline with eras and conventional dates.",
    parameters: { type: "object", properties: {}, required: [] },
    run: () => TOPICS.map(t => ({ id: t.id, title: t.titleEn, titleZh: t.titleZh, era: t.era, date: t.year })) },
  open_topic: { effect: "write",
    description: "Show one episode card on the page for the visitor.",
    parameters: { type: "object", properties: { topic_id: { type: "string", description: "Episode id, e.g. confucius, goujian, shangyang." } }, required: ["topic_id"] },
    run: ({ topic_id }, ctx) => {
      const t = topicById(topic_id) || searchTopics(topic_id, 1)[0];
      if (!t) return { error: `unknown topic: ${topic_id}` };
      ctx?.showTopic?.(t);
      return { opened: t.id, title: t.titleEn, titleZh: t.titleZh };
    } },
  save_to_reading_list: { effect: "write",
    description: "Bookmark an episode in the visitor's browser reading list.",
    parameters: { type: "object", properties: { topic_id: { type: "string", description: "Episode id to bookmark." } }, required: ["topic_id"] },
    run: ({ topic_id }, ctx) => {
      const t = topicById(topic_id) || searchTopics(topic_id, 1)[0];
      if (!t) return { error: `unknown topic: ${topic_id}` };
      const list = ctx?.readingList?.add(t.id) ?? [t.id];
      return { saved: t.id, readingList: list };
    } },
  clear_reading_list: { effect: "irreversible",
    description: "Delete the visitor's entire reading list. Asks the visitor to confirm before running.",
    parameters: { type: "object", properties: {}, required: [] },
    run: (_args, ctx) => { ctx?.readingList?.clear(); return { cleared: true }; } },
};

function toolSchemasFor(agent, network) {
  const byName = new Map(network.tools.map(a => [a.name, a]));
  return (agent.tools || []).map(t => {
    if (typeof t === "string" && t.startsWith("website_")) {
      const action = ACTIONS[t.slice("website_".length)];
      if (!action) return null;
      return { type: "function", function: { name: t, description: action.description, parameters: action.parameters } };
    }
    const sub = byName.get(t);
    if (!sub) return null;
    return { type: "function", function: { name: sub.name, description: sub.function.description, parameters: sub.function.parameters } };
  }).filter(Boolean);
}

async function callModel({ router, model, apiKey, messages, tools, fetchImpl }) {
  const res = await fetchImpl(`${router.replace(/\/$/, "")}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ model, messages, tools: tools.length ? tools : undefined, tool_choice: tools.length ? "auto" : undefined }),
  });
  if (!res.ok) throw new Error(`model router answered ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const data = await res.json();
  const msg = data.choices?.[0]?.message;
  if (!msg) throw new Error("model router returned no message");
  return msg;
}

// Run one agent (front or sub-agent) with tool loop. ctx: {confirmIrreversible, showTopic, readingList, onEvent}
export async function runAgent({ network, agentName, request, router, model, apiKey, ctx = {}, fetchImpl = fetch, depth = 0 }) {
  const agent = network.tools.find(a => a.name === agentName);
  if (!agent) throw new Error(`unknown agent: ${agentName}`);
  const tools = toolSchemasFor(agent, network);
  const messages = [
    { role: "system", content: agent.instructions },
    { role: "user", content: request },
  ];
  for (let step = 0; step < MAX_STEPS; step++) {
    const msg = await callModel({ router, model, apiKey, messages, tools, fetchImpl });
    const calls = msg.tool_calls || [];
    if (!calls.length) return msg.content || "";
    messages.push({ role: "assistant", content: msg.content || null, tool_calls: calls });
    for (const call of calls) {
      const name = call.function.name;
      let args = {};
      try { args = JSON.parse(call.function.arguments || "{}"); } catch { /* keep {} */ }
      ctx.onEvent?.({ type: "tool", agent: agentName, tool: name, args });
      let result;
      try {
        if (name.startsWith("website_")) {
          const action = ACTIONS[name.slice("website_".length)];
          if (!action) result = { error: `unknown tool: ${name}` };
          else if (action.effect === "irreversible" && !(await ctx.confirmIrreversible?.(name, args)))
            result = { declined: true, note: "The visitor declined. Nothing was changed." };
          else result = action.run(args, ctx);
        } else if (depth < 2) {
          result = { answer: await runAgent({ network, agentName: name, request: args.request || request, router, model, apiKey, ctx, fetchImpl, depth: depth + 1 }) };
        } else result = { error: "delegation depth limit reached" };
      } catch (e) { result = { error: String(e.message || e) }; }
      messages.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(result) });
    }
  }
  return "I reached my step limit for this question. Please ask a narrower question.";
}

// Offline fallback when the visitor has no key: grounded local retrieval only.
export function localAnswer(request) {
  const hits = searchTopics(request, 3);
  const zh = /[\u4e00-\u9fff]/.test(request);
  const lines = hits.map(t => zh
    ? `【${t.titleZh}】（${t.era}，${t.year}）${t.summaryZh} 出处：${t.sources.join("；")}。${t.factNote}`
    : `${t.titleEn} (${t.era}, ${t.year}): ${t.summaryEn} Sources: ${t.sources.join("; ")}. ${t.factNote}`);
  return (zh
    ? "离线模式（未填 API key）：以下来自本站语料检索。填入你自己的 key 后，agent 网络会综合回答。\n\n"
    : "Offline mode (no API key yet): grounded corpus results below. Add your own key and the agent network will synthesize an answer.\n\n")
    + lines.join("\n\n");
}

export async function loadSite(base = ".") {
  const manifest = await (await fetch(`${base}/agent-manifest.json`)).json();
  const entry = manifest.networks[0];
  const network = await (await fetch(new URL(entry.hocon, new URL(`${base}/`, location.href)))).json();
  const errors = validateNetwork(network, entry.front_man);
  if (errors.length) throw new Error(`invalid network: ${errors.join("; ")}`);
  return { manifest, entry, network };
}
