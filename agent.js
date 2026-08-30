import { config } from "dotenv";
config();

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { SerpAPI } from "@langchain/community/tools/serpapi";
import { createAgent } from "langchain";

const model = new ChatGoogleGenerativeAI({
    model: "gemini-3.6-flash",
    maxOutputTokens: 2048,
    apiKey: process.env.GOOGLE_API_KEY,
});

const searchTool = new SerpAPI(
    process.env.SERPAPI_API_KEY,
    {
        location: "Pakistan",
    }
);

console.log("Creating agent...");

const agent = createAgent({
    model,
    tools: [searchTool],
});

console.log("Agent ready...");

const result = await agent.invoke({
    messages: [
        {
            role: "user",
            content: "What is the latest news about Pakistan?",
        },
    ],
});

console.log(
    "Final Output:",
    result.messages[result.messages.length - 1].content
);