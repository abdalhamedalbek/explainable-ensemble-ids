"use strict";

const id = (name) => document.getElementById(name);
const percent = new Intl.NumberFormat("en", { style: "percent", maximumFractionDigits: 2 });
const points = new Intl.NumberFormat("en", { signDisplay: "exceptZero", maximumFractionDigits: 2 });
let selected;

function create(tag, text) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  return el;
}

function setView(name) {
  id("explanation").hidden = name !== "explanation";
  id("votes").hidden = name !== "votes";
  id("explain-tab").setAttribute("aria-pressed", String(name === "explanation"));
  id("votes-tab").setAttribute("aria-pressed", String(name === "votes"));
}

function stage(flow) {
  selected = flow;
  id("start").disabled = false;
  id("start").textContent = "Run analysis";
  id("stage-title").textContent = `${flow.title} · Ready`;
  id("results").hidden = true;
  id("staging").hidden = false;
  for (const button of id("cases").children) button.setAttribute("aria-pressed", String(button.dataset.case === flow.id));
}

function inspect(index) {
  const row = selected.evidence[index];
  for (const [position, button] of Array.from(id("features").children).entries()) {
    button.setAttribute("aria-pressed", String(position === index));
  }
  const delta = row.attribution * 100;
  const detail = delta === 0 ? "had no contribution at the stored precision"
    : `${delta > 0 ? "raised" : "lowered"} the score by ${points.format(Math.abs(delta)).replace(/^\+/, "")} percentage points`;
  id("feature-detail").textContent = `${row.feature} ${detail} for ${selected.label.toLowerCase()}.`;
}

function run() {
  const flow = selected;
  id("case-title").textContent = flow.title;
  id("prediction").textContent = flow.label;
  id("prediction").classList.toggle("alert", flow.label !== "Routine flow");
  id("score").textContent = percent.format(flow.score);

  const maxImpact = Math.max(0.01, ...flow.evidence.map((r) => Math.abs(r.attribution)));
  id("features").replaceChildren(...flow.evidence.map((row, index) => {
    const button = create("button");
    button.type = "button";
    button.className = `feature ${row.attribution < 0 ? "negative" : "positive"}`;
    const track = create("span");
    track.className = "track";
    track.setAttribute("aria-hidden", "true");
    const bar = create("i");
    bar.style.setProperty("--bar", `${48 * Math.abs(row.attribution) / maxImpact}%`);
    track.append(bar);
    button.append(create("span", row.feature), track, create("strong", `${points.format(row.attribution * 100)} pp`));
    button.addEventListener("click", () => inspect(index));
    return button;
  }));

  const sum = flow.evidence.reduce((total, row) => total + row.attribution, 0);
  id("total").replaceChildren(...[["Baseline", percent.format(flow.baseline)], ["Net SHAP", `${points.format(sum * 100)} pp`], ["Final score", percent.format(flow.score)]].map(([label, value]) => {
    const item = create("div");
    item.append(create("dt", label), create("dd", value));
    return item;
  }));

  id("score-heading").textContent = `Score for ${flow.label.toLowerCase()}`;
  id("vote-rows").replaceChildren(...flow.votes.map((vote) => {
    const row = create("tr");
    const name = create("th", vote.model);
    name.scope = "row";
    row.append(name, create("td", percent.format(vote.weight)), create("td", vote.label), create("td", percent.format(vote.class_score)));
    return row;
  }));
  inspect(0);
  setView("explanation");
  id("staging").hidden = true;
  id("results").hidden = false;
  id("start").textContent = "Run again";
}

async function load() {
  id("failure").hidden = true;
  id("stage-title").textContent = "Loading case catalog";
  try {
    const response = await fetch("./examples.json?v=1", { credentials: "omit" });
    if (!response.ok) throw new Error("Case data unavailable");
    const data = await response.json();
    if (data.schema !== 1 || data.source !== "synthetic_demo_only" || data.cases.length !== 3) throw new Error("Unexpected case data");
    id("cases").replaceChildren(...data.cases.map((flow) => {
      const button = create("button", flow.title);
      button.type = "button";
      button.dataset.case = flow.id;
      button.addEventListener("click", () => stage(flow));
      return button;
    }));
    stage(data.cases[0]);
  } catch {
    id("failure").hidden = false;
    id("stage-title").textContent = "Cases unavailable";
  }
}

id("start").addEventListener("click", run);
id("retry").addEventListener("click", load);
id("explain-tab").addEventListener("click", () => setView("explanation"));
id("votes-tab").addEventListener("click", () => setView("votes"));
load();
