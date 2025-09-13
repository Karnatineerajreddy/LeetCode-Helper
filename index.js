import Groq from "groq-sdk";
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from 'dotenv'

const app = express();
const port = 5000;

app.use(bodyParser.json()); 
app.use(cors());
dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});


export async function getGroqChatCompletion(result) {
  return groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: `You are a coding mentor for LeetCode problems.
        Give ONLY 1 subtle hint, maximum 3 lines.while giving out the hint mention
        Name(Leetcode Problem Name)(#number),then give the hint.`
      },
      {
        role: "user",
        content: `Problem: ${result}`
      }
    ],
    model: "llama-3.3-70b-versatile",
  });
}
// export async function getProjectPlan(result) {
//   return groq.chat.completions.create({
//     messages: [
//       {
//         role: "system",
//         content: `You are a highly intelligent AI assistant specialized in software project planning and development.
// Your task is to take a user's project idea and return a complete project blueprint in **strict JSON format**.
// Include the following fields:
// 1. overview: A short description of the project.
// 2. tech_stack: Frontend, backend, database, and optional libraries/tools.
// 3. roadmap: Step-by-step implementation plan.
// 4. design_suggestions: UI/UX ideas and essential components.
// 5. learning_resources: Links to tutorials, documentation, or research papers.
// 6. github_references: Links to similar open-source projects.

// Respond **strictly in JSON only**, do not include any extra text.`
//       },
//       {
//         role: "user",
//         content: `Project Idea: ${result}`
//       }
//     ],
//     model: "llama-3.3-70b-versatile",
//   });
// }


app.post("/leetcode", async (req, res) => {
  const result = req.body.code;
  try {
    const chatCompletion = await getGroqChatCompletion(result);
    const hint = chatCompletion.choices[0]?.message?.content || "";
    const youtube= await fetch("https://www.youtube.com/results?search_query=leetcode+problems+"+result);
    const link=youtube.url;
    res.json({ hint,link });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error generating hint" });
  }
});


app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
