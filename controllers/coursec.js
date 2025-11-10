import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// ✅ 1️⃣ Base static courses
export const getCourses = (req, res) => {
  const courses = [
    { name: "Web Development", description: "Build websites and web apps using HTML, CSS, JavaScript, and frameworks like React." },
    { name: "Python", description: "Explore Python-based projects including automation, data analysis, and AI tools." },
    { name: "Artificial Intelligence", description: "Dive into projects that involve machine learning, deep learning, and neural networks." },
    { name: "Cybersecurity", description: "Learn to build tools that secure systems, detect threats, and manage digital protection." },
    { name: "SQL", description: "Master the language of data to structure information, uncover patterns, and drive smarter decisions." },
    { name: "Cloud Computing", description: "Power innovation by hosting, scaling, and securing applications across dynamic cloud environments." }
  ];
  res.json(courses);
};

// ✅ 2️⃣ Generate course introduction dynamically
export const getCourseIntro = async (req, res) => {
  const { courseName } = req.params;
  try {
    const prompt = `Write a 4-5 lined educational introduction for the course "${courseName}". 
    Include its importance, real-world applications, and key skills learners will develop.`;
    const result = await model.generateContent(prompt);
    res.json({ intro: result.response.text() });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to generate course intro using Gemini" });
  }
};

// ✅ 3️⃣ Generate AI-based project ideas dynamically
export const getCourseProjects = async (req, res) => {
  const { courseName } = req.params;
  try {
    const prompt = `List 5 creative project ideas for the course "${courseName}". 
    Each project should include:
    - Project Title
    - Description
    - Technologies Used
    - Real-world Use Case.`;
    const result = await model.generateContent(prompt);
    res.json({ projects: result.response.text() });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to generate projects using Gemini" });
  }
};
