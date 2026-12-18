
import "dotenv/config";
import Groq from "groq-sdk";

const ai = {
    apiKey: process.env.GROQ_API_KEY,
    model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
    timeoutMs: Number(process.env.AI_TIMEOUT_MS) || 15000,
    maxInputLength: Number(process.env.MAX_INPUT_LENGTH) || 2000,
    corsOrigin: process.env.CORS_ORIGIN || "*",
    categories: ["Complaint", "Query", "Feedback", "Other"],
};

let client = null;

function getClient() {
    if (!ai.apiKey) {
        throw new Error("GROQ_API_KEY is not configured.");
    }

    if (!client) {
        client = new Groq({
            apiKey: ai.apiKey,
            timeout: ai.timeoutMs,
            maxRetries: 1,
        });
    }

    return client;
}

export async function aiResponse(messages) {
    const groq = getClient();

    const response = await groq.chat.completions.create({
        model: ai.model,
        messages,
        temperature: 0,
        response_format: {
            type: "json_object",
        },
    });

    const content = response?.choices?.[0]?.message?.content;

    if (!content) {
        throw new Error("Empty response received from Groq API.");
    }

    return content;
}

export default ai;
