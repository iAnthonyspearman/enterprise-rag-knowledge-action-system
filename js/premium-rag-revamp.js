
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
