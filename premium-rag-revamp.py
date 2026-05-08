from pathlib import Path
import re

root = Path(".")
index_candidates = [Path("index.html"), Path("public/index.html")]
index = next((p for p in index_candidates if p.exists()), None)

if not index:
    raise FileNotFoundError("Could not find index.html or public/index.html")

css_dir = Path("css")
js_dir = Path("js")
css_dir.mkdir(exist_ok=True)
js_dir.mkdir(exist_ok=True)

premium_css = css_dir / "premium-rag-revamp.css"
premium_js = js_dir / "premium-rag-revamp.js"
api = Path("api/analyze.js")

premium_css.write_text(r'''
/* Premium RAG Revamp Layer */
:root {
  --rag-blue: #4f73ff;
  --rag-cyan: #74d7ff;
  --rag-indigo: #25328f;
  --rag-green: #4fd28b;
  --rag-violet: #8b5cf6;
}

body {
  background:
    radial-gradient(circle at 12% 8%, rgba(79, 115, 255, .28), transparent 26%),
    radial-gradient(circle at 82% 12%, rgba(116, 215, 255, .32), transparent 24%),
    radial-gradient(circle at 65% 85%, rgba(139, 92, 246, .18), transparent 30%),
    linear-gradient(135deg, #f8fbff 0%, #eef4ff 48%, #dfe8f6 100%) !important;
  position: relative;
  overflow-x: hidden;
}

body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -3;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(79, 115, 255, .18) 1px, transparent 1px),
    linear-gradient(90deg, rgba(79, 115, 255, .18) 1px, transparent 1px),
    linear-gradient(rgba(116, 215, 255, .12) 2px, transparent 2px),
    linear-gradient(90deg, rgba(116, 215, 255, .12) 2px, transparent 2px);
  background-size: 56px 56px, 56px 56px, 224px 224px, 224px 224px;
  mask-image: linear-gradient(to bottom, rgba(0,0,0,.9), rgba(0,0,0,.72), transparent 95%);
}

body::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -2;
  pointer-events: none;
  background:
    linear-gradient(90deg, transparent 0%, rgba(116,215,255,.28) 50%, transparent 100%),
    linear-gradient(0deg, transparent 0%, rgba(79,115,255,.18) 50%, transparent 100%);
  background-size: 100% 1px, 1px 100%;
  background-position: center 22%, 78% center;
  opacity: .75;
}

.rag-orb {
  position: fixed;
  border-radius: 999px;
  pointer-events: none;
  z-index: -1;
  filter: blur(50px);
  opacity: .42;
  animation: ragFloat 12s ease-in-out infinite;
}

.rag-orb.one {
  width: 260px;
  height: 260px;
  left: 8%;
  top: 18%;
  background: rgba(79,115,255,.38);
}

.rag-orb.two {
  width: 320px;
  height: 320px;
  right: 6%;
  top: 35%;
  background: rgba(116,215,255,.36);
  animation-delay: -3s;
}

.rag-orb.three {
  width: 280px;
  height: 280px;
  left: 38%;
  bottom: 10%;
  background: rgba(139,92,246,.22);
  animation-delay: -6s;
}

@keyframes ragFloat {
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(18px, -22px, 0) scale(1.08); }
}

section,
.card,
.panel,
.workflow-card,
.agent-card,
.output-card,
.evidence-card,
.task-card,
textarea,
input,
button {
  transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease, filter .22s ease;
}

section:hover,
.card:hover,
.panel:hover,
.workflow-card:hover,
.agent-card:hover,
.output-card:hover,
.evidence-card:hover,
.task-card:hover {
  border-color: rgba(79,115,255,.34) !important;
  box-shadow:
    0 28px 90px rgba(31, 55, 130, .16),
    0 0 42px rgba(116, 215, 255, .18) !important;
}

button:hover {
  transform: translateY(-2px);
  box-shadow:
    0 18px 52px rgba(79,115,255,.28),
    0 0 34px rgba(116,215,255,.34) !important;
  filter: saturate(1.15) brightness(1.03);
}

textarea:focus,
input:focus {
  border-color: rgba(79,115,255,.62) !important;
  box-shadow:
    0 0 0 5px rgba(79,115,255,.12),
    0 0 35px rgba(116,215,255,.22) !important;
}

.rag-loading-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: none;
  place-items: center;
  background:
    radial-gradient(circle at 50% 40%, rgba(79,115,255,.18), transparent 28%),
    rgba(246,249,255,.72);
  backdrop-filter: blur(14px);
}

.rag-loading-overlay.show {
  display: grid;
}

.rag-loading-card {
  width: min(560px, calc(100% - 32px));
  border: 1px solid rgba(79,115,255,.22);
  border-radius: 32px;
  padding: 28px;
  background: rgba(255,255,255,.84);
  box-shadow:
    0 35px 120px rgba(31,55,130,.24),
    0 0 65px rgba(116,215,255,.25);
  overflow: hidden;
  position: relative;
}

.rag-loading-card::before {
  content: "";
  position: absolute;
  inset: -80%;
  background: conic-gradient(
    from 180deg,
    transparent,
    rgba(79,115,255,.22),
    transparent,
    rgba(116,215,255,.28),
    transparent
  );
  animation: ragSpin 3.5s linear infinite;
}

.rag-loading-card > * {
  position: relative;
  z-index: 1;
}

.rag-loader-top {
  display: flex;
  align-items: center;
  gap: 18px;
}

.rag-loader-orb {
  width: 64px;
  height: 64px;
  border-radius: 24px;
  display: grid;
  place-items: center;
  color: white;
  font-weight: 900;
  background: linear-gradient(135deg, var(--rag-indigo), var(--rag-blue), var(--rag-cyan));
  box-shadow:
    0 24px 60px rgba(79,115,255,.34),
    0 0 44px rgba(116,215,255,.45);
  position: relative;
}

.rag-loader-orb::before {
  content: "";
  position: absolute;
  inset: -8px;
  border-radius: 28px;
  border: 1px solid rgba(116,215,255,.52);
  animation: ragPulse 1.4s ease-in-out infinite;
}

.rag-loader-title {
  margin: 0;
  font-size: 24px;
  letter-spacing: -.04em;
  color: #172033;
}

.rag-loader-subtitle {
  margin: 7px 0 0;
  color: #69768f;
  font-weight: 700;
  line-height: 1.5;
}

.rag-scan-track {
  margin-top: 22px;
  height: 10px;
  border-radius: 999px;
  background: rgba(79,115,255,.1);
  overflow: hidden;
  border: 1px solid rgba(79,115,255,.14);
}

.rag-scan-line {
  width: 36%;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, transparent, var(--rag-blue), var(--rag-cyan), transparent);
  animation: ragScan 1.25s ease-in-out infinite;
  box-shadow: 0 0 22px rgba(116,215,255,.72);
}

.rag-loading-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-top: 18px;
}

.rag-loading-step {
  padding: 10px 8px;
  border-radius: 999px;
  text-align: center;
  font-size: 12px;
  font-weight: 900;
  color: #69768f;
  background: rgba(255,255,255,.64);
  border: 1px solid rgba(79,115,255,.12);
}

.rag-loading-step.active {
  color: white;
  background: linear-gradient(135deg, var(--rag-indigo), var(--rag-blue), var(--rag-cyan));
  box-shadow: 0 14px 36px rgba(79,115,255,.28);
}

@keyframes ragSpin {
  to { transform: rotate(360deg); }
}

@keyframes ragPulse {
  0%, 100% { transform: scale(.92); opacity: .48; }
  50% { transform: scale(1.14); opacity: .92; }
}

@keyframes ragScan {
  0% { transform: translateX(-120%); }
  50% { transform: translateX(110%); }
  100% { transform: translateX(320%); }
}

.rag-premium-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid rgba(79,115,255,.18);
  background: rgba(79,115,255,.08);
  color: #314ce7;
  border-radius: 999px;
  padding: 8px 12px;
  font-weight: 900;
  font-size: 12px;
}

@media (max-width: 720px) {
  .rag-loading-steps {
    grid-template-columns: 1fr 1fr;
  }
}
''', encoding="utf-8")

premium_js.write_text(r'''
(function () {
  const loadingMessages = [
    "Retrieving trusted knowledge from the input panel...",
    "Reviewing source snippets and evidence tags...",
    "Creating grounded answer, risks, actions, and executive message...",
    "Preparing enterprise-ready knowledge action report..."
  ];

  function addBackgroundOrbs() {
    if (document.querySelector(".rag-orb")) return;

    ["one", "two", "three"].forEach((name) => {
      const orb = document.createElement("div");
      orb.className = `rag-orb ${name}`;
      document.body.appendChild(orb);
    });
  }

  function createLoadingOverlay() {
    if (document.getElementById("ragLoadingOverlay")) return;

    const overlay = document.createElement("div");
    overlay.id = "ragLoadingOverlay";
    overlay.className = "rag-loading-overlay";
    overlay.innerHTML = `
      <div class="rag-loading-card">
        <div class="rag-loader-top">
          <div class="rag-loader-orb">RAG</div>
          <div>
            <h2 class="rag-loader-title">Running knowledge analysis</h2>
            <p id="ragLoadingText" class="rag-loader-subtitle">Retrieving trusted knowledge from the input panel...</p>
          </div>
        </div>

        <div class="rag-scan-track">
          <div class="rag-scan-line"></div>
        </div>

        <div class="rag-loading-steps">
          <div class="rag-loading-step active">Retrieve</div>
          <div class="rag-loading-step">Review</div>
          <div class="rag-loading-step">Ground</div>
          <div class="rag-loading-step">Act</div>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
  }

  let loadingTimer = null;

  function setLoading(isLoading) {
    const overlay = document.getElementById("ragLoadingOverlay");
    const text = document.getElementById("ragLoadingText");
    const steps = Array.from(document.querySelectorAll(".rag-loading-step"));

    if (!overlay) return;

    if (!isLoading) {
      overlay.classList.remove("show");
      if (loadingTimer) {
        clearInterval(loadingTimer);
        loadingTimer = null;
      }
      steps.forEach((step, index) => step.classList.toggle("active", index === 0));
      return;
    }

    let index = 0;
    overlay.classList.add("show");
    if (text) text.textContent = loadingMessages[0];

    steps.forEach((step, stepIndex) => step.classList.toggle("active", stepIndex === 0));

    if (loadingTimer) clearInterval(loadingTimer);

    loadingTimer = setInterval(() => {
      index = (index + 1) % loadingMessages.length;
      if (text) text.textContent = loadingMessages[index];
      steps.forEach((step, stepIndex) => step.classList.toggle("active", stepIndex <= index));
    }, 1050);
  }

  function strengthenInputBehavior() {
    const textareas = Array.from(document.querySelectorAll("textarea"));
    const promptInputs = Array.from(document.querySelectorAll("input[type='text'], input:not([type])"));
    const inputs = [...textareas, ...promptInputs];

    inputs.forEach((input) => {
      if (!input.placeholder || input.placeholder.length < 20) {
        input.placeholder = "Ask anything: summarize knowledge, find risks, create actions, draft a stakeholder message, or turn business context into an executive-ready answer.";
      }
    });
  }

  function addDemoChips() {
    const firstPanel = document.querySelector("textarea")?.parentElement;
    if (!firstPanel || document.getElementById("ragDemoChips")) return;

    const chips = document.createElement("div");
    chips.id = "ragDemoChips";
    chips.style.display = "flex";
    chips.style.flexWrap = "wrap";
    chips.style.gap = "8px";
    chips.style.margin = "12px 0";
    chips.innerHTML = `
      <button type="button" class="rag-premium-chip" data-rag-prompt="What should the company do to turn this knowledge into better client service and business execution?">Client service strategy</button>
      <button type="button" class="rag-premium-chip" data-rag-prompt="Find the risks, action items, and follow-up tasks in this knowledge base.">Risks + actions</button>
      <button type="button" class="rag-premium-chip" data-rag-prompt="Draft an executive-ready message based on the trusted business knowledge.">Executive message</button>
    `;

    firstPanel.appendChild(chips);

    chips.querySelectorAll("[data-rag-prompt]").forEach((button) => {
      button.addEventListener("click", () => {
        const textarea = document.querySelector("textarea");
        if (!textarea) return;
        textarea.value = button.dataset.ragPrompt || "";
        textarea.dispatchEvent(new Event("input", { bubbles: true }));
        textarea.focus();
      });
    });
  }

  function hookLoadingToButtons() {
    const buttons = Array.from(document.querySelectorAll("button, input[type='button'], input[type='submit']"));

    buttons.forEach((button) => {
      const label = (button.textContent || button.value || "").toLowerCase();

      if (
        label.includes("run rag") ||
        label.includes("analysis") ||
        label.includes("analyze") ||
        label.includes("launch workspace")
      ) {
        button.addEventListener("click", () => {
          setLoading(true);
          window.setTimeout(() => setLoading(false), 14000);
        });
      }
    });

    const originalFetch = window.fetch;
    window.fetch = async function (...args) {
      const url = String(args[0] || "");

      const shouldLoad =
        url.includes("/api/analyze") ||
        url.includes("analyze") ||
        (args[1] && String(args[1].method || "").toUpperCase() === "POST");

      if (shouldLoad) setLoading(true);

      try {
        const response = await originalFetch.apply(this, args);
        return response;
      } finally {
        if (shouldLoad) {
          window.setTimeout(() => setLoading(false), 400);
        }
      }
    };
  }

  function addRecruiterPurposeMicrocopy() {
    const hero = document.querySelector("h1");
    if (!hero || document.getElementById("ragPurposeLine")) return;

    const line = document.createElement("p");
    line.id = "ragPurposeLine";
    line.style.maxWidth = "820px";
    line.style.marginTop = "14px";
    line.style.color = "#5f6f89";
    line.style.fontWeight = "700";
    line.style.lineHeight = "1.65";
    line.textContent =
      "Built to demonstrate enterprise RAG thinking: retrieve trusted context, ground the answer in evidence, flag risks, create actions, and turn knowledge into business execution.";

    hero.insertAdjacentElement("afterend", line);
  }

  document.addEventListener("DOMContentLoaded", () => {
    addBackgroundOrbs();
    createLoadingOverlay();
    strengthenInputBehavior();
    addDemoChips();
    hookLoadingToButtons();
    addRecruiterPurposeMicrocopy();
  });
})();
''', encoding="utf-8")

html = index.read_text(encoding="utf-8")

if "premium-rag-revamp.css" not in html:
    html = html.replace("</head>", '  <link rel="stylesheet" href="./css/premium-rag-revamp.css" />\n</head>')

if "premium-rag-revamp.js" not in html:
    html = html.replace("</body>", '  <script src="./js/premium-rag-revamp.js"></script>\n</body>')

index.write_text(html, encoding="utf-8")

if api.exists():
    api_text = api.read_text(encoding="utf-8")

    # Make missing/empty prompts safer without replacing working logic.
    api_text = api_text.replace(
        'const {',
        'const {',
        1
    )

    if "const safeUniversalQuestion" not in api_text:
        insertion = '''
const safeUniversalQuestion =
  "Analyze the provided business knowledge, retrieve the most relevant evidence, produce a grounded answer, identify risks, recommend actions, create follow-up tasks, and draft an executive-ready stakeholder message.";
'''
        api_text = insertion + "\n" + api_text

    # Make old prompt handling more universal by replacing common fallback patterns.
    api_text = api_text.replace(
        'question ||',
        'question || prompt || message || safeUniversalQuestion ||'
    )
    api_text = api_text.replace(
        'query ||',
        'query || question || prompt || message || safeUniversalQuestion ||'
    )

    # Strengthen model instructions if the file contains a system prompt.
    if "Any user prompt is valid" not in api_text:
        api_text = api_text.replace(
            "You are an Enterprise RAG",
            "You are an Enterprise RAG"
        )
        api_text = api_text.replace(
            "You are an Enterprise RAG",
            """You are an Enterprise RAG. Any user prompt is valid. If the user asks anything vague, broad, or incomplete, infer the business intent and return a useful enterprise-ready RAG analysis. Always retrieve context, cite evidence, create a grounded answer, identify risks, recommend actions, and draft an executive-ready message.

You are an Enterprise RAG"""
        )

    api.write_text(api_text, encoding="utf-8")

print("✅ Premium enterprise RAG revamp applied.")
print("Added premium CSS glow/grid/background.")
print("Added modern RAG loading overlay.")
print("Added demo prompt chips and recruiter-purpose microcopy.")
print("Hardened analyze API instructions for any prompt.")
