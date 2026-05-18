import { createOpenAI } from "@ai-sdk/openai";
import { streamText, LanguageModel } from "ai";

export const maxDuration = 30;

const groq = createOpenAI({
  baseURL: "https://api.groq.com/openai/v1", 
  apiKey: process.env.GROQ_API_KEY, 
});

export async function POST(req: Request) {
  const { messages } = await req.json();

  // التحويل المزدوج الذكي لتخطي فحص التايب سكريبت الصارم بنجاح
  const chatModel = groq("llama-3.3-70b-versatile") as unknown as LanguageModel;

  const result = await streamText({
    model: chatModel, 
    system: "You are a luxury property management AI assistant. Provide concise, professional responses regarding property data and market analytics.",
    messages,
  });

  return result.toDataStreamResponse();
}
