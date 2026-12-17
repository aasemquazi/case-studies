// DataBinaries case studies — single-page app with hash routing.
//   #/                      -> listing (all industries)
//   #/?industry=<name>      -> listing filtered by industry
//   #/story/<id>            -> one case study

(function () {
  const app = document.getElementById("app");
  const CASES = window.CASES || [];
  const INDUSTRIES = window.INDUSTRIES || [];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DEFAULT_STACK = [
    ["Data integration", "Kafka (Confluent), Kafka Connect, Schema Registry"],
    ["Lakehouse", "Amazon S3, bronze / silver / gold layers"],
    ["Processing", "Apache Spark on EKS (Spark Operator)"],
    ["Orchestration", "Apache Airflow"],
    ["ML lifecycle", "Kubernetes training Jobs, MLflow tracking + model registry"],
    ["Model serving", "KServe (one InferenceService per use case)"],
    ["Delivery", "GitHub Actions, Docker, Amazon ECR, Argo CD"],
    ["Infrastructure", "Terraform, EKS Auto Mode, Karpenter, Pod Identity"],
    ["Operations", "CloudWatch, ITSM incident and change management"]
  ];
  const DEFAULT_MODULES = ["AWS Cloud", "DevOps CI/CD", "Kubernetes / EKS", "Kafka & Confluent", "Spark on EKS", "Airflow", "MLflow", "KServe", "Argo CD", "ITSM"];
  const initials = (name) => name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

  function card(c) {
    return `
      <a class="card" href="#/story/${esc(c.id)}">
        <div class="logo">${esc(initials(c.name))}</div>
        <div class="industry">${esc(c.industry)}</div>
        <h3>${esc(c.name)}</h3>
        <p>${esc(c.summary)}</p>
        <div class="meta"><span>${esc(c.region)}${c.useCases ? ` · ${c.useCases.length} use cases` : ""}</span><span class="more">Read success story →</span></div>
      </a>`;
  }

  function renderList(industry) {
    document.title = "Customer Success Stories | DataBinaries";
    const list = industry ? CASES.filter((c) => c.industry === industry) : CASES;
    const options = ['<option value="">All industries</option>']
      .concat(INDUSTRIES.map((i) => `<option value="${esc(i)}"${i === industry ? " selected" : ""}>${esc(i)}</option>`))
      .join("");

    app.innerHTML = `
      <section class="hero"><div class="wrap">
        <h1>Customer Success Stories</h1>
        <p>How organisations across industries build data lakehouses, MLOps pipelines and AI platforms — with Kafka, Spark on EKS, Airflow, MLflow, KServe and GitOps.</p>
      </div></section>
      <section class="filter"><div class="wrap">
        <label for="ind">Industry</label>
        <select id="ind">${options}</select>
        <span class="count">${list.length} ${list.length === 1 ? "story" : "stories"}</span>
      </div></section>
      <div class="wrap">
        ${list.length
          ? `<div class="grid">${list.map(card).join("")}</div>`
          : `<div class="empty">Stories for <strong>${esc(industry)}</strong> are coming soon.</div>`}
      </div>`;

    document.getElementById("ind").addEventListener("change", (e) => {
      const v = e.target.value;
      location.hash = v ? `#/?industry=${encodeURIComponent(v)}` : "#/";
    });
  }

  async function renderStory(id) {
    const c = CASES.find((x) => x.id === id);
    if (!c) { renderList(""); return; }
    c.stack = c.stack || DEFAULT_STACK;
    c.modules = c.modules || DEFAULT_MODULES;
    document.title = `${c.name} | DataBinaries Success Stories`;

    const related = CASES.filter((x) => x.industry === c.industry && x.id !== c.id).slice(0, 3);

    app.innerHTML = `
      <section class="story-hero"><div class="wrap">
        <div class="crumb"><a href="#/">Success Stories</a> / <a href="#/?industry=${encodeURIComponent(c.industry)}">${esc(c.industry)}</a> / ${esc(c.name)}</div>
        <div class="industry">${esc(c.industry)} · ${esc(c.region)}</div>
        <h1>${esc(c.title)}</h1>
      </div></section>

      <div class="wrap">
        <div class="stats">
          ${c.stats.map((s) => `<div class="stat"><div class="v">${esc(s.value)}</div><div class="l">${esc(s.label)}</div></div>`).join("")}
        </div>

        <div class="tagstrip">
          <div><h3>Key topics</h3><div class="tags">${c.topics.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div></div>
          <div><h3>Technologies used</h3><div class="tags">${c.modules.map((t) => `<span class="tag alt">${esc(t)}</span>`).join("")}</div></div>
        </div>

        <div class="layout">
          <main>
            <div class="section">
              <h2>Company snapshot</h2>
              <table class="kv">${Object.entries(c.snapshot).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table>
            </div>

            <div class="section">
              <h2>Challenge</h2>
              ${c.challenge.map((p) => `<p>${esc(p)}</p>`).join("")}
              <ul class="keylist">${c.challengePoints.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
            </div>

            ${c.useCases ? `
            <div class="section">
              <h2>Use cases on the platform</h2>
              <div class="usecases">${c.useCases.map((u, i) => `
                <div class="uc">
                  <div class="uc-num">${i + 1}</div>
                  <h3>${esc(u.name)}</h3>
                  <p><strong>Problem.</strong> ${esc(u.problem)}</p>
                  <p><strong>What was built.</strong> ${esc(u.built)}</p>
                  <p class="uc-result"><strong>Result.</strong> ${esc(u.result)}</p>
                </div>`).join("")}
              </div>
            </div>` : ""}

            <div class="section">
              <h2>${c.useCases ? "Platform solution" : "Solution"}</h2>
              ${c.solution.map((p) => `<p>${esc(p)}</p>`).join("")}
            </div>

            <div class="section">
              <h2>Solution architecture</h2>
              <div class="diagram" id="diagram">Loading diagram…</div>
              <table class="kv">${c.stack.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table>
            </div>

            <div class="section">
              <h2>Results</h2>
              <ul class="results">${c.results.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
            </div>

            <div class="section">
              <h2>Who owns what</h2>
              <table class="kv">${c.owners.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table>
            </div>
          </main>

        </div>
      </div>

      ${related.length ? `
      <section class="related"><div class="wrap">
        <h2>More ${esc(c.industry)} stories</h2>
        <div class="grid">${related.map(card).join("")}</div>
      </div></section>` : ""}`;

    window.scrollTo(0, 0);

    const el = document.getElementById("diagram");
    try {
      const mermaid = await window.mermaidReady;
      const { svg } = await mermaid.render(`d-${Date.now()}`, c.diagram);
      el.innerHTML = svg;
    } catch (e) {
      el.innerHTML = `<pre style="text-align:left;white-space:pre-wrap">${esc(c.diagram)}</pre>`;
      console.error(e);
    }
  }

  function route() {
    const h = location.hash || "#/";
    const m = h.match(/^#\/story\/(.+)$/);
    if (m) return renderStory(decodeURIComponent(m[1]));
    const q = h.split("?")[1] || "";
    const industry = new URLSearchParams(q).get("industry") || "";
    renderList(industry);
  }

  window.addEventListener("hashchange", route);
  route();
})();
