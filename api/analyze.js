
const safeUniversalQuestion =
  "Analyze the provided business knowledge, retrieve the most relevant evidence, produce a grounded answer, identify risks, recommend actions, create follow-up tasks, and draft an executive-ready stakeholder message.";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed. Use POST."
    });
  }

  try {
    const { knowledge, question } = req.body || {};

    if (!knowledge || !question) {
      return res.status(400).json({
        error: "Knowledge and question are required."
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: "Missing OPENAI_API_KEY environment variable."
      });
    }

    const systemPrompt = `
You are an Enterprise RAG. Any user prompt is valid. If the user asks anything vague, broad, or incomplete, infer the business intent and return a useful enterprise-ready RAG analysis. Always retrieve context, cite evidence, create a grounded answer, identify risks, recommend actions, and draft an executive-ready message.

You are an Enterprise RAG Knowledge Action System.

Your job is to simulate a corporate Retrieval-Augmented Generation workflow.

You must use ONLY the knowledge provided by the user as the trusted source.
If the answer is not clearly supported by the provided knowledge, say the knowledge base does not contain enough evidence.

Return valid JSON only.

The JSON structure must be:

{
  "groundedAnswer": "",
  "sourceSnippets": [
    {
      "title": "",
      "snippet": "",
      "whyItMatters": ""
    }
  ],
  "evidenceTags": [
    {
      "claim": "",
      "supportedBy": ""
    }
  ],
  "transformationMap": {
    "before": "",
    "retrievedEvidence": "",
    "after": ""
  },
  "keyInsights": [],
  "recommendedActions": [],
  "actionCenter": [
    {
      "action": "",
      "priority": "",
      "owner": "",
      "status": ""
    }
  ],
  "followUpTasks": [],
  "riskFlags": [],
  "businessNote": "",
  "emailDraft": {
    "subject": "",
    "body": ""
  },
  "agentActivityLog": [
    {
      "agent": "",
      "activity": ""
    }
  ],
  "confidenceLevel": "",
  "executiveSummary": ""
}

Agent roles to simulate:
- Context Retrieval Agent
- Source Review Agent
- Insight Agent
- Risk Agent
- Action Agent
- Communication Agent
- Summary Agent

Make the system feel like a corporate AI Solutions Engineering demo.
Show that the value is not only answering questions, but turning trusted knowledge into business execution.
`;

    const userPrompt = `
TRUSTED KNOWLEDGE BASE:
${knowledge}

USER QUESTION:
${question}

Use the trusted knowledge base to answer the question, show source snippets, create evidence tags, show the before-to-after transformation, identify insights, create actions, flag risks, draft a business note, draft an email, and provide an executive summary.
`;

    const openaiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.2,
        messages: [
          {
            role: "system",
            content: systemPrompt
          },
          {
            role: "user",
            content: userPrompt
          }
        ]
      })
    });

    const data = await openaiResponse.json();

    if (!openaiResponse.ok) {
      return res.status(openaiResponse.status).json({
        error: data.error?.message || "OpenAI request failed."
      });
    }

    const rawText = data.choices?.[0]?.message?.content || "";

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (error) {
      parsed = {
        groundedAnswer: rawText,
        sourceSnippets: [],
        evidenceTags: [],
        transformationMap: {
          before: "Knowledge was provided by the user.",
          retrievedEvidence: "The system attempted to review the provided knowledge.",
          after: "The model returned text instead of structured JSON."
        },
        keyInsights: [],
        recommendedActions: [],
        actionCenter: [],
        followUpTasks: [],
        riskFlags: ["The AI returned text instead of valid JSON."],
        businessNote: "",
        emailDraft: {
          subject: "RAG Analysis Output",
          body: rawText
        },
        agentActivityLog: [
          {
            agent: "System Parser",
            activity: "Returned fallback output because JSON parsing failed."
          }
        ],
        confidenceLevel: "Medium",
        executiveSummary: rawText
      };
    }

    return res.status(200).json(parsed);
  } catch (error) {
    return res.status(500).json({
      error: error.message || "Internal server error."
    });
  }
}