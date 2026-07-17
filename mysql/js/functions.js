let TOPICS = [];
let openId = null;

function table(out) {
  if (!out) return "";
  const head = "<tr>" + out.columns.map(c => `<th>${c}</th>`).join("") + "</tr>";
  const rows = out.rows.map(r => "<tr>" + r.map(c => `<td>${c}</td>`).join("") + "</tr>").join("");
  return `<table>${head}${rows}</table>`;
}

function renderLesson(t) {
  const more = (t.moreExamples || []).map(ex => `
    <h4>${ex.title}</h4>
    <pre><code>${ex.code}</code></pre>
    ${table(ex.output)}
  `).join("");

  const mistakes = (t.commonMistakes || []).map(m => `
    <p>❌</p><pre><code>${m.wrong}</code></pre>
    <p>✅</p><pre><code>${m.right}</code></pre>
  `).join("");

  const related = (t.relatedTopics || []).map(r => `<span class="related-tag">${r}</span>`).join(" ");

  return `
    <div class="lesson-inner">
      <h2>${t.title}</h2>
      <p class="lesson-desc">${t.description}</p>

      ${t.syntax ? `<h3>Syntax</h3><pre><code>${t.syntax}</code></pre>` : ""}
      ${t.basicExample ? `<h3>Basic Example</h3><pre><code>${t.basicExample}</code></pre>${table(t.basicOutput)}` : ""}
      ${t.codeExplanation ? `<h3>Code Explanation</h3><ul>${t.codeExplanation.map(c=>`<li>${c}</li>`).join("")}</ul>` : ""}
      ${t.visualFlow ? `<h3>Visual Flow</h3><pre class="flow">${t.visualFlow}</pre>` : ""}
      ${more ? `<h3>More Examples</h3>${more}` : ""}
      ${t.realWorldExample ? `<h3>Real-world Example</h3><p>${t.realWorldExample.description}</p><pre><code>${t.realWorldExample.code}</code></pre>${table(t.realWorldExample.output)}` : ""}
      ${mistakes ? `<h3>Common Mistakes</h3>${mistakes}` : ""}
      ${t.bestPractices ? `<h3>Best Practices</h3><ul>${t.bestPractices.map(b=>`<li>${b}</li>`).join("")}</ul>` : ""}
      ${t.practiceQuestion ? `<h3>Practice Question</h3><p>${t.practiceQuestion}</p>` : ""}
      ${t.solution ? `<h3>Solution</h3><pre><code>${t.solution.code}</code></pre>${table(t.solution.output)}` : ""}
      ${related ? `<h3>Related Topics</h3><div class="related-tags">${related}</div>` : ""}

      <div class="lesson-nav">
        <button class="nav-btn" data-nav="prev">&larr; Previous</button>
        <button class="nav-btn" data-nav="next">Next &rarr;</button>
      </div>
    </div>
  `;
}

function closeCard(id) {
  const card = document.querySelector(`.topic-card[data-id="${id}"]`);
  if (card) card.classList.remove("open");
}

function openCard(id) {
  if (openId && openId !== id) closeCard(openId);

  const t = TOPICS.find(x => x.id === id);
  const card = document.querySelector(`.topic-card[data-id="${id}"]`);
  const panel = document.getElementById("lesson-panel");
  if (!t || !card || !panel) return;

  panel.innerHTML = renderLesson(t);
  card.classList.add("open");
  openId = id;

  panel.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = TOPICS.findIndex(x => x.id === id);
      const dir = btn.dataset.nav === "next" ? 1 : -1;
      const next = TOPICS[idx + dir];
      if (next) openCard(next.id);
    });
  });

  panel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleCard(id) {
  if (openId === id) {
    closeCard(id);
    openId = null;
    document.getElementById("lesson-panel").innerHTML =
      '<p class="lesson-placeholder">Select a topic from the left to view its lesson.</p>';
  } else {
    openCard(id);
  }
}

function renderGrid(topics) {
  const grid = document.getElementById("topic-grid");
  grid.innerHTML = topics.map(t => `
    <div class="topic-card" data-id="${t.id}">
      <div>
        <h3>${t.title}</h3>
        <p>${t.description}</p>
      </div>
      <div class="card-bottom">
        <span class="difficulty-badge">${t.difficulty}</span>
        <span class="card-arrow">▼</span>
      </div>
    </div>
  `).join("");

  grid.querySelectorAll(".topic-card").forEach(card => {
    card.addEventListener("click", () => toggleCard(card.dataset.id));
  });
}

function initSearch() {
  const input = document.getElementById("search-input");
  if (!input) return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    document.querySelectorAll(".topic-card").forEach(card => {
      const id = card.dataset.id;
      const t = TOPICS.find(x => x.id === id);
      const match = t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
      card.classList.toggle("hidden", !match);
      const panel = document.querySelector(`.lesson-panel[data-id="${id}"]`);
      if (panel) panel.classList.toggle("hidden", !match);
    });
  });
}

async function initFunctionsPage() {
  const res = await fetch("data/topics.json");
  TOPICS = await res.json();
  renderGrid(TOPICS);
  initSearch();
}

document.addEventListener("DOMContentLoaded", initFunctionsPage);
