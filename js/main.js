const knowledgeInput = document.getElementById("knowledgeInput");
const questionInput = document.getElementById("questionInput");
const analyzeBtn = document.getElementById("analyzeBtn");
const statusText = document.getElementById("statusText");
const loadExampleBtn = document.getElementById("loadExampleBtn");
const useDemoBtn = document.getElementById("useDemoBtn");
const copyReportBtn = document.getElementById("copyReportBtn");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

const groundedAnswer = document.getElementById("groundedAnswer");
const confidenceLevel = document.getElementById("confidenceLevel");
const executiveSummary = document.getElementById("executiveSummary");
const sourceSnippets = document.getElementById("sourceSnippets");
const evidenceTags = document.getElementById("evidenceTags");
const beforeState = document.getElementById("beforeState");
const retrievedEvidence = document.getElementById("retrievedEvidence");
const afterState = document.getElementById("afterState");
const keyInsights = document.getElementById("keyInsights");
const recommendedActions = document.getElementById("recommendedActions");
const followUpTasks = document.getElementById("followUpTasks");
const riskFlags = document.getElementById("riskFlags");
const actionCenter = document.getElementById("actionCenter");
const businessNote = document.getElementById("businessNote");
const emailDraft = document.getElementById("emailDraft");
const agentActivityLog = document.getElementById("agentActivityLog");
const sessionHistory = document.getElementById("sessionHistory");
const agentStatusTimeline = document.getElementById("agentStatusTimeline");

let latestReport = null;

const exampleKnowledge = `
Company: Meridian Training Partners

Business Context:
Meridian Training Partners provides professional certification training for project management, agile, cybersecurity, and leadership development. The company wants to improve how clients purchase courses, access training information, and receive support after enrollment.

Current Situation:
The company currently receives client questions through email, phone calls, and direct messages. Course information is spread across multiple documents, training partner pages, and internal notes. This causes inconsistent answers, slower response times, and missed follow-up tasks.

Known Requirements:
- The platform must help clients find course information quickly.
- The business needs a CRM-style workflow for tracking leads and enrolled clients.
- Payment processing is required for course purchases.
- Training partner information must be easy to access and explain.
- Staff need help turning client questions into follow-up actions.
- Leadership wants reports that summarize client needs, risks, and next steps.

Risks:
- If knowledge is outdated, staff may give incorrect course information.
- If follow-up tasks are not created, potential clients may be lost.
- If payment and course access are disconnected, clients may become frustrated.
- If internal staff rely on memory only, service quality may vary.

Success Metrics:
- Faster client response times.
- More consistent answers.
- Better lead tracking.
- Clearer follow-up actions.
- Higher course enrollment conversion.
- Improved executive visibility.
`;

const exampleQuestion = "What should the company do to turn this knowledge into better client service and business execution?";

const waitingTimeline = [
  ["Waiting for Knowledge", "Paste business knowledge or press Use Demo to load sample content.", "waiting"],
  ["Context Retrieval", "The system will retrieve relevant evidence from the knowledge base.", "waiting"],
  ["Source Review", "The system will identify supporting snippets.", "waiting"],
  ["Insight Creation", "The system will create business insights.", "waiting"],
  ["Risk Review", "The system will flag operational risks.", "waiting"],
  ["Action Generation", "The system will create tasks, notes, and stakeholder messages.", "waiting"]
];

const readyTimeline = [
  ["Knowledge Loaded", "Knowledge is now loaded into the input box.", "active"],
  ["Ready for Analysis", "Press Run RAG Analysis to generate the grounded output.", "active"],
  ["Source Review Pending", "Source snippets will be created after analysis.", "waiting"],
  ["Insight Creation Pending", "Insights will be created after analysis.", "waiting"],
  ["Risk Review Pending", "Risks will be flagged after analysis.", "waiting"],
  ["Action Generation Pending", "Actions and messages will be created after analysis.", "waiting"]
];

const loadingTimeline = [
  ["Reading Knowledge", "The system is reviewing the trusted knowledge.", "active"],
  ["Retrieving Context", "Relevant evidence is being selected.", "active"],
  ["Reviewing Sources", "Source snippets are being checked.", "active"],
  ["Creating Insights", "Business meaning is being extracted.", "active"],
  ["Flagging Risks", "Operational risks are being reviewed.", "active"],
  ["Building Actions", "Tasks, notes, and messages are being created.", "active"]
];

const completeTimeline = [
  ["Knowledge Ready", "Business knowledge was loaded.", "complete"],
  ["Context Retrieved", "Relevant evidence was selected.", "complete"],
  ["Sources Reviewed", "Supporting snippets were identified.", "complete"],
  ["Insights Created", "Business insights were generated.", "complete"],
  ["Risks Flagged", "Operational risks were identified.", "complete"],
  ["Actions Generated", "Tasks, notes, and messages were created.", "complete"]
];

const demoPreviewReport = {
  groundedAnswer:
    "Meridian Training Partners should centralize its scattered course, client, payment, and training partner knowledge into a trusted RAG-powered knowledge workflow. The company’s core issue is that business information is spread across too many places, which causes inconsistent answers, slower responses, and missed follow-up opportunities.",

  sourceSnippets: [
    {
      title: "Scattered Knowledge",
      snippet: "Course information is spread across multiple documents, training partner pages, and internal notes.",
      whyItMatters: "This proves the need for a central trusted knowledge base."
    },
    {
      title: "Response Risk",
      snippet: "This causes inconsistent answers, slower response times, and missed follow-up tasks.",
      whyItMatters: "This shows the business impact of fragmented knowledge."
    },
    {
      title: "Leadership Visibility",
      snippet: "Leadership wants reports that summarize client needs, risks, and next steps.",
      whyItMatters: "This supports executive reporting and action tracking."
    }
  ],

  evidenceTags: [
    {
      claim: "The company needs centralized knowledge.",
      supportedBy: "Supported by Source 1: Scattered Knowledge"
    },
    {
      claim: "Missed follow-up is a revenue and service risk.",
      supportedBy: "Supported by Source 2: Response Risk"
    },
    {
      claim: "Leadership needs reporting visibility.",
      supportedBy: "Supported by Source 3: Leadership Visibility"
    }
  ],

  transformationMap: {
    before: "Business knowledge is scattered across emails, notes, documents, and partner pages.",
    retrievedEvidence: "The system identifies scattered knowledge, inconsistent responses, missed follow-ups, and leadership reporting needs.",
    after: "The system creates a grounded answer, evidence snippets, action cards, risk flags, a business note, and a stakeholder email draft."
  },

  keyInsights: [
    "The company’s knowledge is fragmented across multiple channels.",
    "Client response quality depends on making trusted information easier to retrieve.",
    "The business needs follow-up tasks connected to each client question.",
    "Leadership needs visibility into client needs, risks, and next steps."
  ],

  recommendedActions: [
    "Centralize all course, partner, payment, and support knowledge.",
    "Use RAG to answer client questions from trusted knowledge.",
    "Create CRM-style follow-up tracking for leads and enrolled clients.",
    "Generate weekly leadership reports from client questions and risks."
  ],

  actionCenter: [
    {
      action: "Centralize course and partner knowledge.",
      priority: "High",
      owner: "Operations",
      status: "Needs Review"
    },
    {
      action: "Create CRM follow-up fields.",
      priority: "High",
      owner: "Sales / CRM",
      status: "Ready to Assign"
    },
    {
      action: "Build leadership reporting workflow.",
      priority: "Medium",
      owner: "Leadership",
      status: "Planning"
    }
  ],

  followUpTasks: [
    "Audit all current course documents and partner links.",
    "List the top 20 client questions staff answer repeatedly.",
    "Create a source-controlled knowledge document for each course type.",
    "Define CRM fields for lead status, payment status, and follow-up date."
  ],

  riskFlags: [
    "Outdated knowledge could create incorrect client answers.",
    "Missed follow-up tasks could lead to lost revenue.",
    "Disconnected payment and course access could frustrate clients.",
    "Staff relying only on memory could create inconsistent service quality."
  ],

  businessNote:
    "Meridian Training Partners should implement a RAG-powered knowledge and action workflow to improve client response quality, reduce scattered information, and create clearer follow-up execution.",

  emailDraft: {
    subject: "Recommended RAG Workflow for Client Service Improvement",
    body:
      "Hello Team,\n\nBased on the reviewed business knowledge, Meridian Training Partners would benefit from a centralized RAG-powered knowledge and action workflow. This system would help staff answer client questions from trusted knowledge, identify supporting evidence, create follow-up tasks, flag risks, and provide leadership with clearer reporting.\n\nRecommended next steps include centralizing course information, defining CRM follow-up fields, and building weekly executive visibility reports.\n\nBest,\nAI Knowledge Action System"
  },

  agentActivityLog: [
    {
      agent: "Context Retrieval Agent",
      activity: "Reviewed the trusted business knowledge and identified relevant source context."
    },
    {
      agent: "Source Review Agent",
      activity: "Selected source snippets that support the answer."
    },
    {
      agent: "Insight Agent",
      activity: "Converted raw business knowledge into key insights."
    },
    {
      agent: "Risk Agent",
      activity: "Flagged risks related to outdated knowledge, missed follow-up, and inconsistent service."
    },
    {
      agent: "Action Agent",
      activity: "Created action cards, follow-up tasks, and execution steps."
    },
    {
      agent: "Communication Agent",
      activity: "Drafted a business note and stakeholder email."
    }
  ],

  confidenceLevel: "High",

  executiveSummary:
    "The company should use a RAG-powered knowledge workflow to turn scattered business information into grounded answers, action items, risk flags, and stakeholder-ready communication."
};

function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function normalizeKnowledgeText(text) {
  if (!text) return "";

  let cleaned = text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/\t/g, "  ")
    .replace(/\u00A0/g, " ")
    .replace(/[ ]{3,}/g, "  ")
    .trim();

  const hasLineBreaks = cleaned.includes("\n");

  if (!hasLineBreaks) {
    cleaned = cleaned
      .replace(/\s+(Company:)/gi, "\n\n$1")
      .replace(/\s+(Business Context:)/gi, "\n\n$1")
      .replace(/\s+(Current Situation:)/gi, "\n\n$1")
      .replace(/\s+(Problem:)/gi, "\n\n$1")
      .replace(/\s+(Goal:)/gi, "\n\n$1")
      .replace(/\s+(Known Requirements:)/gi, "\n\n$1")
      .replace(/\s+(Requirements:)/gi, "\n\n$1")
      .replace(/\s+(Risks:)/gi, "\n\n$1")
      .replace(/\s+(Success Metrics:)/gi, "\n\n$1")
      .replace(/\s+(Customer Issue:)/gi, "\n\n$1")
      .replace(/\s+(Sales Notes:)/gi, "\n\n$1")
      .replace(/\s+(Meeting Notes:)/gi, "\n\n$1")
      .replace(/\s+(- )/g, "\n$1")
      .replace(/\s+(\d+\.)/g, "\n$1");
  }

  return cleaned;
}

function insertTextIntoKnowledgeBox(text) {
  if (!knowledgeInput) return;

  const cleanedText = normalizeKnowledgeText(text);
  const start = knowledgeInput.selectionStart ?? knowledgeInput.value.length;
  const end = knowledgeInput.selectionEnd ?? knowledgeInput.value.length;

  const before = knowledgeInput.value.slice(0, start);
  const after = knowledgeInput.value.slice(end);

  knowledgeInput.value = `${before}${cleanedText}${after}`;
  const cursorPosition = before.length + cleanedText.length;
  knowledgeInput.selectionStart = cursorPosition;
  knowledgeInput.selectionEnd = cursorPosition;

  knowledgeInput.dispatchEvent(new Event("input", { bubbles: true }));
}

function handleKnowledgePaste(event) {
  if (!knowledgeInput) return;

  event.preventDefault();

  const clipboardText = event.clipboardData?.getData("text/plain") || "";
  insertTextIntoKnowledgeBox(clipboardText);

  clearGeneratedOutput();
  renderTimeline(readyTimeline);

  if (statusText) {
    statusText.textContent = "Knowledge pasted successfully. Type a question, then press Run RAG Analysis.";
  }
}

function setText(element, value, fallback = "") {
  if (!element) return;
  element.textContent = value || fallback;
  element.classList.remove("empty-state");
}

function setEmptyText(element, value) {
  if (!element) return;
  element.textContent = value;
  element.classList.add("empty-state");
}

function renderTimeline(steps) {
  if (!agentStatusTimeline) return;

  agentStatusTimeline.innerHTML = "";

  steps.forEach(([title, detail, status], index) => {
    const card = document.createElement("div");
    card.className = `timeline-step ${status}`;

    const badgeText = status === "complete" ? "✓" : index + 1;

    card.innerHTML = `
      <span>${badgeText}</span>
      <div>
        <strong>${escapeHtml(title)}</strong>
        <p>${escapeHtml(detail)}</p>
      </div>
    `;

    agentStatusTimeline.appendChild(card);
  });
}

function setLoading(isLoading) {
  if (analyzeBtn) {
    analyzeBtn.disabled = isLoading;
    analyzeBtn.textContent = isLoading ? "Running RAG Analysis..." : "Run RAG Analysis";
  }

  if (useDemoBtn) useDemoBtn.disabled = isLoading;
  if (loadExampleBtn) loadExampleBtn.disabled = isLoading;

  if (isLoading) {
    renderTimeline(loadingTimeline);
  }

  if (statusText) {
    statusText.textContent = isLoading
      ? "Retrieving context, reviewing sources, and generating actions..."
      : "Ready for knowledge input.";
  }
}

function renderList(element, items) {
  if (!element) return;

  element.innerHTML = "";

  const listItems = safeArray(items);

  if (listItems.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No items generated.";
    element.appendChild(li);
    return;
  }

  listItems.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = typeof item === "string" ? item : JSON.stringify(item);
    element.appendChild(li);
  });
}

function renderCards(container, items, className, renderItem) {
  if (!container) return;

  container.innerHTML = "";

  const listItems = safeArray(items);

  if (listItems.length === 0) {
    container.textContent = "No items generated.";
    container.classList.add("empty-state");
    return;
  }

  container.classList.remove("empty-state");

  listItems.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = className;
    card.innerHTML = renderItem(item, index);
    container.appendChild(card);
  });
}

function renderActionCenter(actions) {
  if (!actionCenter) return;

  actionCenter.innerHTML = "";

  const items = safeArray(actions);

  if (items.length === 0) {
    actionCenter.textContent = "Action cards will appear here after analysis.";
    actionCenter.classList.add("empty-state");
    return;
  }

  actionCenter.classList.remove("empty-state");

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "action-card";

    card.innerHTML = `
      <h4>${escapeHtml(item.action || "Action Item")}</h4>
      <div class="action-meta">
        <span>${escapeHtml(item.priority || "Priority")}</span>
        <span>${escapeHtml(item.owner || "Owner")}</span>
        <span>${escapeHtml(item.status || "Status")}</span>
      </div>
    `;

    actionCenter.appendChild(card);
  });
}

function renderReport(report, shouldSave = true) {
  latestReport = report;

  const map = report.transformationMap || {};

  setText(beforeState, map.before, "Before state not provided.");
  setText(retrievedEvidence, map.retrievedEvidence, "Retrieved evidence not provided.");
  setText(afterState, map.after, "After state not provided.");

  setText(groundedAnswer, report.groundedAnswer, "No grounded answer generated.");
  setText(confidenceLevel, report.confidenceLevel, "Medium");
  setText(executiveSummary, report.executiveSummary, "No executive summary generated.");

  renderCards(sourceSnippets, report.sourceSnippets, "source-item", (source, index) => `
    <strong>${escapeHtml(source.title || `Source Snippet ${index + 1}`)}</strong>
    <p>${escapeHtml(source.snippet || "No snippet provided.")}</p>
    <p><em>${escapeHtml(source.whyItMatters || "No explanation provided.")}</em></p>
  `);

  renderCards(evidenceTags, report.evidenceTags, "evidence-item", (tag) => `
    <strong>${escapeHtml(tag.claim || "Evidence Claim")}</strong>
    <p>${escapeHtml(tag.supportedBy || "Source support not provided.")}</p>
  `);

  renderList(keyInsights, report.keyInsights);
  renderList(recommendedActions, report.recommendedActions);
  renderList(followUpTasks, report.followUpTasks);
  renderList(riskFlags, report.riskFlags);

  renderActionCenter(report.actionCenter);

  setText(businessNote, report.businessNote, "No business note generated.");

  const email = report.emailDraft || {};
  setText(
    emailDraft,
    `Subject: ${email.subject || "No subject generated."}\n\n${email.body || "No email body generated."}`
  );

  renderCards(agentActivityLog, report.agentActivityLog, "activity-item", (entry) => `
    <strong>${escapeHtml(entry.agent || "Agent")}</strong>
    <p>${escapeHtml(entry.activity || "Completed activity.")}</p>
  `);

  renderTimeline(completeTimeline);

  if (shouldSave) {
    saveReport(report);
    renderHistory();
    if (statusText) statusText.textContent = "RAG analysis complete. Report saved to session history.";
  }
}

function clearGeneratedOutput() {
  latestReport = null;

  setEmptyText(beforeState, "Raw business knowledge will appear here after analysis.");
  setEmptyText(retrievedEvidence, "Relevant context will appear here after analysis.");
  setEmptyText(afterState, "Action-ready output will appear here after analysis.");

  setEmptyText(groundedAnswer, "Press Run RAG Analysis to generate a grounded answer.");
  setText(confidenceLevel, "--");
  setEmptyText(executiveSummary, "Executive summary will appear here after analysis.");

  setEmptyText(sourceSnippets, "Source snippets will appear here after analysis.");
  setEmptyText(evidenceTags, "Evidence tags will appear here after analysis.");

  if (keyInsights) keyInsights.innerHTML = "";
  if (recommendedActions) recommendedActions.innerHTML = "";
  if (followUpTasks) followUpTasks.innerHTML = "";
  if (riskFlags) riskFlags.innerHTML = "";

  setEmptyText(actionCenter, "Action cards will appear here after analysis.");
  setEmptyText(businessNote, "Business note will appear here after analysis.");
  setEmptyText(emailDraft, "Email draft will appear here after analysis.");
  setEmptyText(agentActivityLog, "Agent activity will appear here after analysis.");
}

async function runAnalysis() {
  const knowledge = knowledgeInput?.value.trim();
  const question = questionInput?.value.trim();

  if (!knowledge || !question) {
    if (statusText) {
      statusText.textContent = "Paste trusted knowledge and type a question before running the RAG analysis.";
    }
    return;
  }

  setLoading(true);

  try {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        knowledge,
        question
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Analysis failed.");
    }

    renderReport(data, true);
  } catch (error) {
    console.error(error);

    if (statusText) {
      statusText.textContent = `Error: ${error.message}. Check the OpenAI key or Vercel environment variable.`;
    }

    renderTimeline(waitingTimeline);
  } finally {
    setLoading(false);
  }
}

function saveReport(report) {
  const saved = JSON.parse(localStorage.getItem("ragReports") || "[]");

  const item = {
    id: crypto.randomUUID(),
    createdAt: new Date().toLocaleString(),
    question: questionInput?.value.trim() || "Saved RAG Report",
    executiveSummary: report.executiveSummary || "",
    report
  };

  saved.unshift(item);
  localStorage.setItem("ragReports", JSON.stringify(saved.slice(0, 8)));
}

function renderHistory() {
  if (!sessionHistory) return;

  const saved = JSON.parse(localStorage.getItem("ragReports") || "[]");
  sessionHistory.innerHTML = "";

  if (saved.length === 0) {
    sessionHistory.textContent = "No saved reports yet. Run the live demo to save a report.";
    sessionHistory.classList.add("empty-state");
    return;
  }

  sessionHistory.classList.remove("empty-state");

  saved.forEach((item) => {
    const card = document.createElement("div");
    card.className = "history-item";

    card.innerHTML = `
      <strong>${escapeHtml(item.question || "Saved RAG Report")}</strong>
      <p class="history-meta">${escapeHtml(item.createdAt)}</p>
      <p>${escapeHtml(item.executiveSummary || "No summary available.")}</p>
    `;

    sessionHistory.appendChild(card);
  });
}

function buildPlainTextReport() {
  if (!latestReport) {
    return "No report has been generated yet.";
  }

  const email = latestReport.emailDraft || {};

  return `
Enterprise RAG Knowledge Action System Report

Question:
${questionInput?.value.trim() || ""}

Grounded Answer:
${latestReport.groundedAnswer || ""}

Executive Summary:
${latestReport.executiveSummary || ""}

Confidence Level:
${latestReport.confidenceLevel || ""}

Business Note:
${latestReport.businessNote || ""}

Email Draft:
Subject: ${email.subject || ""}

${email.body || ""}
`.trim();
}

async function copyReport() {
  try {
    await navigator.clipboard.writeText(buildPlainTextReport());
    if (statusText) statusText.textContent = "Report copied to clipboard.";
  } catch (error) {
    if (statusText) statusText.textContent = "Could not copy report.";
  }
}

function clearHistory() {
  localStorage.removeItem("ragReports");
  renderHistory();
  if (statusText) statusText.textContent = "Session history cleared.";
}

function loadExample() {
  if (knowledgeInput) knowledgeInput.value = exampleKnowledge.trim();
  if (questionInput) questionInput.value = exampleQuestion;

  renderReport(demoPreviewReport, false);

  if (statusText) {
    statusText.textContent = "Example loaded with sample outcome. This shows what the system can produce.";
  }

  if (knowledgeInput) {
    knowledgeInput.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}

function useDemo() {
  if (knowledgeInput) knowledgeInput.value = exampleKnowledge.trim();
  if (questionInput) questionInput.value = exampleQuestion;

  clearGeneratedOutput();
  renderTimeline(readyTimeline);

  if (statusText) {
    statusText.textContent = "Demo knowledge loaded. Press Run RAG Analysis to generate the output.";
  }

  if (knowledgeInput) {
    knowledgeInput.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}

function resetPageOnOpen() {
  if (knowledgeInput) knowledgeInput.value = "";
  if (questionInput) questionInput.value = "";

  clearGeneratedOutput();
  renderTimeline(waitingTimeline);
  renderHistory();

  if (statusText) {
    statusText.textContent = "Ready for knowledge input. Press Use Demo or paste your own company knowledge.";
  }
}

if (knowledgeInput) knowledgeInput.addEventListener("paste", handleKnowledgePaste);
if (analyzeBtn) analyzeBtn.addEventListener("click", runAnalysis);
if (loadExampleBtn) loadExampleBtn.addEventListener("click", loadExample);
if (useDemoBtn) useDemoBtn.addEventListener("click", useDemo);
if (copyReportBtn) copyReportBtn.addEventListener("click", copyReport);
if (clearHistoryBtn) clearHistoryBtn.addEventListener("click", clearHistory);

resetPageOnOpen();