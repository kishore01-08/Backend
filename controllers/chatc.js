import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export const chatAssistant = async (req, res) => {
  const { message } = req.body;
  try {
    const prompt = `You are ProjectPath's AI Learning Assistant. Respond in a simple 2-3 lines, educational tone:
    User: ${message}`;
    const result = await model.generateContent(prompt);
    res.json({ reply: result.response.text() });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to get Gemini chat response" });
  }
};