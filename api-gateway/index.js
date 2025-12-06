#!/usr/bin/env node
/*
  Simple AI Gateway for local development.
  Endpoints:
    POST /generate-questions  -> { subject, desiredCount }
    POST /analyze             -> { answers, questions }
    POST /recommend           -> { analysis }

  This gateway uses DeepSeek for generation and analysis.
  Put your server-side keys in environment variables (see .env.local placeholders).

  Run: `npm run ai:gateway`
*/

import express from "express";
import bodyParser from "body-parser";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Load .env.local manually for development
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.join(__dirname, "..", ".env.local");
if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, "utf-8");
    envContent.split("\n").forEach((line) => {
        const [key, ...valueParts] = line.split("=");
        const cleanKey = key.trim();
        if (cleanKey && !cleanKey.startsWith("#") && !process.env[cleanKey]) {
            const value = valueParts.join("=").trim().replace(/^['"]|['"]$/g, "");
            process.env[cleanKey] = value;
        }
    });
}

// Use global `fetch` (Node 18+). If running on an older Node that lacks fetch,
// install a fetch polyfill (e.g., node-fetch) or run on Node 18+.
if (typeof fetch === "undefined") {
    console.warn("Global fetch is not available in this Node runtime. Please use Node 18+ or install a fetch polyfill.");
}

const app = express();

// Enable CORS for all routes (allow requests from React app on localhost:8080)
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    if (req.method === "OPTIONS") {
        return res.sendStatus(200);
    }
    next();
});

app.use(bodyParser.json());

const DEEPSEEK_KEY = process.env.DEEPSEEK_API_KEY;
const GROQ_KEY = process.env.GROQ_API_KEY;
const GATEWAY_SECRET = process.env.AI_GATEWAY_SECRET;

function assertKey(key, name) {
    if (!key) console.warn(`Warning: ${name} is not set in environment.`);
}

assertKey(GROQ_KEY, "GROQ_API_KEY");

async function callGroqLLM(prompt, maxTokens = 800) {
    if (!GROQ_KEY) {
        throw new Error("GROQ_API_KEY is not set in environment");
    }

    // Try one or more candidate models. Priority:
    // 1) model from GROQ_MODEL env var
    // 2) model explicitly passed via GROQ_MODEL env var (if any)
    // 3) common fallback model used in Groq examples: 'openai/gpt-oss-120b'
    // 4) generic 'groq-1'
    const envModel = process.env.GROQ_MODEL;
    const candidates = [];
    if (envModel) candidates.push(envModel);
    // include the community/open model commonly available on Groq
    candidates.push("openai/gpt-oss-120b");
    candidates.push("groq-1");

    let lastError = null;
    for (const modelName of candidates) {
        try {
            console.log(`[Groq] Trying model '${modelName}' (prompt preview: ${prompt.substring(0, 100)}...)`);
            const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${GROQ_KEY}`,
                },
                body: JSON.stringify({
                    model: modelName,
                    messages: [{ role: "user", content: prompt }],
                    max_tokens: maxTokens,
                    temperature: 0.7,
                }),
            });

            const data = await res.json().catch(() => null);
            if (!res.ok) {
                const errMsg = data?.error?.message || res.statusText || `status ${res.status}`;
                console.warn(`[Groq] Model '${modelName}' returned error:`, errMsg);
                lastError = new Error(`Groq API error (${modelName}): ${errMsg}`);
                // try next candidate
                continue;
            }

            const content = data.choices?.[0]?.message?.content || null;
            console.log(`[Groq] Model '${modelName}' success; response preview:`, content?.substring(0, 150) + "...");
            return content;
        } catch (e) {
            console.warn(`[Groq] Request with model '${modelName}' failed:`, e?.message || e);
            lastError = e;
            // try next candidate
            continue;
        }
    }

    // If we reach here no candidate worked
    throw lastError || new Error("Groq API call failed for all candidate models");
}

// Wrapper to call Groq with retries and small prompt adjustments.
async function callGroqLLMWithRetries(prompt, maxTokens = 800, attempts = 3) {
    let lastErr = null;
    for (let i = 0; i < attempts; i++) {
        try {
            // On retry, append a short clarifying instruction to force JSON-only output
            const attemptPrompt = i === 0 ? prompt : `${prompt}\n\nImportant: Return ONLY valid JSON with no surrounding text or markdown. Do not include backticks or commentary.`;
            const content = await callGroqLLM(attemptPrompt, maxTokens);
            // Save the raw content for debugging
            saveRawLLMResponse(`attempt-${i + 1}`, attemptPrompt, content);
            return content;
        } catch (e) {
            lastErr = e;
            console.warn(`[Groq:retry] Attempt ${i + 1} failed:`, e?.message || e);
            // small delay between attempts
            await new Promise((r) => setTimeout(r, 600));
        }
    }
    throw lastErr || new Error("LLM failed after retries");
}

// Save raw LLM responses to a file for easier debugging
function saveRawLLMResponse(tag, prompt, content) {
    try {
        const logsDir = path.join(__dirname, "logs");
        if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir, { recursive: true });
        const ts = new Date().toISOString().replace(/[:.]/g, "-");
        const filename = path.join(logsDir, `llm-${tag}-${ts}.log`);
        const txt = `--- PROMPT ---\n${prompt}\n\n--- RESPONSE ---\n${content}\n`;
        fs.writeFileSync(filename, txt, "utf-8");
        console.log(`[LLM-LOG] Saved raw response to ${filename}`);
    } catch (e) {
        console.warn("[LLM-LOG] Failed to write raw LLM response:", e?.message || e);
    }
}

async function fetchCoursesFromConvex() {
    // Try to fetch courses from a local Convex dev server or configured URL.
    const convexUrl = process.env.CONVEX_URL || "http://127.0.0.1:8888";
    const endpoint = `${convexUrl.replace(/\/$/, "")}/api/call/quizzes:getAllCourses`;
    try {
        console.log(`[Convex] Fetching courses from ${endpoint}`);
        const r = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({}),
        });
        const data = await r.json().catch(() => null);
        if (!r.ok) {
            console.warn("[Convex] fetch returned error:", data || r.statusText);
            return [];
        }
        // Expect an array of course objects
        if (Array.isArray(data)) return data;
        // Some Convex deployments wrap result: { result: [...] }
        if (data?.result && Array.isArray(data.result)) return data.result;
        return [];
    } catch (e) {
        console.warn("[Convex] Error fetching courses:", e?.message || e);
        return [];
    }
}

function extractJsonFragment(content, expect = "array") {
    if (!content || typeof content !== "string") return null;
    // Remove common markdown code fences like ```json or ```
    let cleaned = content.replace(/```\s*json\s*/gi, "").replace(/```/g, "").trim();
    // Try to extract from first '[' to last ']' for arrays, or first '{' to last '}' for objects
    if (expect === "array") {
        const first = cleaned.indexOf("[");
        const last = cleaned.lastIndexOf("]");
        if (first >= 0 && last > first) return cleaned.slice(first, last + 1);
    } else {
        const first = cleaned.indexOf("{");
        const last = cleaned.lastIndexOf("}");
        if (first >= 0 && last > first) return cleaned.slice(first, last + 1);
    }
    // Fallback: return cleaned string and let JSON.parse try
    return cleaned;
}

app.post("/generate-questions", async (req, res) => {
    const { subject = "general", desiredCount = 6, gatewaySecret } = req.body;
    // For local dev: skip secret check if not in production
    if (process.env.NODE_ENV === "production" && GATEWAY_SECRET && gatewaySecret !== GATEWAY_SECRET) return res.status(403).json({ error: "forbidden" });

    // Attempt to get available courses to guide the question generation so
    // questions help distinguish which course would fit the student best.
    const courses = await fetchCoursesFromConvex();
    const courseList = (courses || []).map((c) => `- ${c.title} (tags: ${(c.tags || []).join(", ")})`).join("\n");

    const prompt = `
You are a friendly educational diagnostician AI.
Your task is to generate simple beginner-level quiz questions for a student under age 15 about the subject: "${subject}".

Goal:
These questions will be used by an AI advisor to identify the student's strengths and interests and recommend the best-fit courses from the list below. Each question must help differentiate student interest or ability across the topics found inside the available courses.

Hard Requirements:
- Output ONLY a JSON array.
- Return exactly ${desiredCount} question objects.
- Every question must map to at least one topic tag present in the available courses.
- Language must be simple (10-year-old reading level), kid-friendly, and encouraging.
- Prefer "choice" questions whenever reasonable.
- If type = "choice", "choices" MUST be a non-empty array of 2–5 short answer options.
- If type = "short", "choices" MUST be an empty array.
- Tags MUST directly match existing course topic tags.
- No duplicate ids, questions, tags, or choices.
- No extra keys, comments, explanations, or markdown.

Output Format (strict):
[
  {
    "id": "Q1",
    "text": "question text",
    "type": "choice" or "short",
    "choices": ["Option A", "Option B"], 
    "tags": ["topic-tag-1"]
  }
]

Rules:
- IDs must be sequential: Q1, Q2, Q3...
- Questions must be simple, positive, and curious.
- Avoid advanced terminology.
- No assumptions about the student's knowledge.
- No multi-sentence questions.
- No course syllabus content.

Available Courses:
${courseList}
`;

    try {
        const content = await callGroqLLMWithRetries(prompt, 1200);
        console.log("[generate-questions] Raw LLM response:", content);
        saveRawLLMResponse('generate-questions', prompt, content);
        // Try to parse JSON from content (robust extraction in case the LLM wraps output in markdown/code fences)
        const jsonText = extractJsonFragment(content, "array");
        console.log("[generate-questions] Extracted JSON fragment:", (jsonText || "").substring(0, 400) + "...");
        let questions = JSON.parse(jsonText);

        // Validate and add fallbacks: ensure 'choices' exists for choice questions
        if (Array.isArray(questions)) {
            questions = questions.map((q, idx) => {
                if (!q.id) q.id = `q${idx + 1}`;
                if (!q.text) q.text = q.text || "";
                if (!q.type) q.type = "short";
                if (q.type === "choice") {
                    if (!Array.isArray(q.choices) || q.choices.length === 0) {
                        // Provide safe fallback choices so frontend can render
                        q.choices = ["Yes", "No"];
                        console.warn(`[generate-questions] Question ${q.id} was missing choices; added fallback choices.`);
                    }
                }
                if (!Array.isArray(q.tags)) q.tags = q.tags ? [q.tags] : [];
                return q;
            });
        }
        console.log("[generate-questions] Successfully parsed", questions.length, "questions");
        return res.json({ questions });
    } catch (e) {
        console.error("[generate-questions] Error calling LLM or parsing response:", e?.message || e);
        // Fallback: generate simple heuristic questions so frontend can continue development
        try {
            const fallback = generateFallbackQuestions(subject, desiredCount, courses);
            console.log("[generate-questions] Returning fallback questions (LLM unavailable)");
            return res.json({ questions: fallback, note: "fallback" });
        } catch (ee) {
            console.error("[generate-questions] Fallback generation also failed:", ee?.message || ee);
            return res.status(500).json({ error: "generation_failed", detail: String(e) });
        }
    }
});

function generateFallbackQuestions(subject, desiredCount = 6, courses = []) {
    const qs = [];
    // Use course tags to create targeted interest questions
    const allTags = Array.from(new Set((courses || []).flatMap((c) => c.tags || []))).slice(0, 6);
    for (let i = 0; i < desiredCount; i++) {
        if (i < allTags.length) {
            const tag = allTags[i];
            qs.push({
                id: `q${i + 1}`,
                text: `Are you interested in learning about ${tag}?`,
                type: "choice",
                choices: ["Yes, very", "A little", "Not really"],
                tags: [tag],
            });
        } else if (i % 2 === 0) {
            qs.push({
                id: `q${i + 1}`,
                text: `Which of these activities sounds fun to you?`,
                type: "choice",
                choices: ["Building projects", "Reading about ideas", "Playing with visuals"],
                tags: ["projects"],
            });
        } else {
            qs.push({
                id: `q${i + 1}`,
                text: `Tell us a little about what you like to do with computers or tech.`,
                type: "short",
                choices: [],
                tags: [],
            });
        }
    }
    return qs;
}

app.post("/analyze", async (req, res) => {
    const { answers = [], questions = [], gatewaySecret } = req.body;
    // For local dev: skip secret check if not in production
    if (process.env.NODE_ENV === "production" && GATEWAY_SECRET && gatewaySecret !== GATEWAY_SECRET) return res.status(403).json({ error: "forbidden" });

    // Build a concise analysis prompt with strict JSON schema
    const prompt = `You are an educational analyst. Produce a JSON object that matches this exact schema (no extra keys):\n\n{\n  "strengths": [ { "topic": "string", "score": 0.0 } ],\n  "weaknesses": [ { "topic": "string" } ],\n  "interestTags": ["tag1","tag2"],\n  "kidFriendlySummary": "short summary"\n}\n\nQuestions: ${JSON.stringify(questions)}\n\nAnswers: ${JSON.stringify(answers)}\n\nReturn ONLY valid JSON that exactly matches the schema above. If you cannot determine a value, use empty arrays or an empty string. Do NOT include any surrounding text or markdown.`;

    try {
        const content = await callGroqLLMWithRetries(prompt, 1200);
        console.log("[analyze] Raw LLM response:", content);
        saveRawLLMResponse('analyze', prompt, content);
        const jsonText = extractJsonFragment(content, "object");
        console.log("[analyze] Extracted JSON fragment:", (jsonText || "").substring(0, 400) + "...");
        const analysis = JSON.parse(jsonText);
        console.log("[analyze] Successfully parsed analysis");
        return res.json({ analysis });
    } catch (e) {
        console.error("[analyze] Error:", e.message);
        return res.status(500).json({ error: "analysis_failed", detail: String(e) });
    }
});

app.post("/recommend", async (req, res) => {
    const { analysis = {}, courses = [], gatewaySecret } = req.body;
    // For local dev: skip secret check if not in production
    if (process.env.NODE_ENV === "production" && GATEWAY_SECRET && gatewaySecret !== GATEWAY_SECRET) return res.status(403).json({ error: "forbidden" });

    // If frontend didn't pass courses, try to fetch from Convex so
    // the AI always sees the available offerings.
    const availableCourses = (Array.isArray(courses) && courses.length > 0) ? courses : await fetchCoursesFromConvex();
    const courseList = (availableCourses || []).map((c) => `- ${c.title} (tags: ${(c.tags || []).join(", ")}): ${c.description}`).join("\n");

    const prompt = `You are an educational advisor. Based on the student's quiz analysis profile below, rank the available courses from best to worst fit and return a JSON object that exactly matches this schema (no extra keys):\n\n{\n  "topRecommendations": [ { "courseTitle": "string", "reason": "string", "confidence": 0.0 } ],\n  "topThree": ["Course Title 1", "Course Title 2", "Course Title 3"]\n}\n\nStudent Profile:\n- Strengths: ${analysis.strengths?.map((s) => `${s.topic} (${Math.round(s.score * 100)}%)`).join(", ") || "N/A"}\n- Interest Tags: ${analysis.interestTags?.join(", ") || "N/A"}\n- Summary: ${analysis.kidFriendlySummary || "N/A"}\n\nAvailable Courses:\n${courseList}\n\nReturn ONLY valid JSON that matches the schema above. If you cannot compute values, return empty arrays and an empty topThree array. Do NOT include any surrounding text or markdown.`;

    try {
        const content = await callGroqLLMWithRetries(prompt, 1500);
        console.log("[recommend] Raw LLM response:", content);
        saveRawLLMResponse('recommend', prompt, content);
        const jsonText = extractJsonFragment(content, "object");
        console.log("[recommend] Extracted JSON fragment:", (jsonText || "").substring(0, 400) + "...");
        const recommendations = JSON.parse(jsonText);
        console.log("[recommend] Successfully parsed recommendations");
        return res.json({ recommendations });
    } catch (e) {
        console.error("[recommend] Error:", e.message);
        return res.status(500).json({ error: "recommendation_failed", detail: String(e) });
    }
});

const port = process.env.PORT || 8787;
app.listen(port, () => {
    console.log(`AI gateway running on http://localhost:${port}`);
});
