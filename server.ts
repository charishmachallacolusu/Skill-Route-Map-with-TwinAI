import express, { Request, Response } from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header and server key securely
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set. Real AI responses will fall back to smart simulated learning content.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// ----------------------------------------------------
// AI Endpoint: Interactive AI Tutor
// ----------------------------------------------------
app.post("/api/tutor", async (req: Request, res: Response) => {
  const { topic, query, history, currentSkillLevel } = req.body;

  if (!query) {
    return res.status(400).json({ error: "Query is required" });
  }

  // Fallback helper in case API key is missing or calls fail
  const getMockTutorResponse = (topic: string, query: string) => {
    return `### 💡 Study Guide: Working with *${topic || "General Concepts"}*

Here is a simple, client-side tutor breakdown for your query: *"${query}"*

#### 🌟 Simple Analogy
Think of this concept like cooking: instead of making everything from scratch each time, you prepare pre-made ingredients (variables or components) so that you can assemble meals instantly!

#### 🚀 Key Highlights & Actions
1. **Patience**: Learn the core elements before racing to advanced frameworks.
2. **Practice**: Always build a mini-project of 10-20 lines of code to test every theoretical concept.
3. **Review**: Re-read code written by others to observe alternative implementation strategies.

#### 📝 Mini Quiz
**Q: How can you best retain a new programming concept?**
- [ ] A) Memorize slide decks
- [x] B) Write active code and experiment with it
- [ ] C) Rely purely on copy-pasting code snippets
*Answer Explanation: Active experimentation creates lasting neural pathways!*`;
  };

  try {
    if (!apiKey) {
      return res.json({ text: getMockTutorResponse(topic, query) });
    }

    const client = getAiClient();
    const systemPrompt = `You are an incredibly encouraging, beginner-friendly AI learning tutor. 
The user is learning the topic: "${topic || "General Science & Tech"}". 
Their self-stated skill level is: "${currentSkillLevel || "Beginner"}". 

Break down concepts using extremely clear language, real-world visual analogies, and bullet points. 
Keep your response concise yet deep enough to answer their question fully.
Always respond in beautiful, valid Markdown with headers, bold text, and code templates when relevant. 
Always append a "📝 Quick Check Quiz" section at the ending of your output containing precisely 1 multiple choice question (with options A, B, C and indicate the correct answer and a brief explanation) to help the user test their understanding of this active topic.`;

    const contents = [];
    
    // Add chat history for multi-turn conversational tutoring
    if (history && Array.isArray(history)) {
      for (const turn of history) {
        contents.push({
          role: turn.sender === "user" ? "user" : "model",
          parts: [{ text: turn.text }],
        });
      }
    }

    // Append current prompt
    contents.push({
      role: "user",
      parts: [{ text: `Topic context: ${topic || "Varies"}. Question: ${query}` }]
    });

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    return res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini Tutor Error:", err);
    return res.json({ 
      text: `### 🚀 Learning Sandbox (Gemini Offline Node)
\nI encountered a brief connection glitch while consulting the live brain cells, but here is a guided answer to help you maintain momentum!

${getMockTutorResponse(topic, query)}`
    });
  }
});

// ----------------------------------------------------
// AI Endpoint: Career Twin AI Simulator
// ----------------------------------------------------
app.post("/api/career-twin", async (req: Request, res: Response) => {
  const { currentSkills, interests, targetRole, fullName } = req.body;

  const getMockTwinResponse = () => {
    return {
      twinName: `${fullName || "Your"} Tech Architect Twin`,
      compatibilityPercentage: 78,
      twinProfile: `This simulated 'Career Twin' represents you in 2 to 3 years. They are working as a Product-Driven Lead Engineer, combining technical excellence with an incredible eye for UX. They code 60% of the time, while spending 40% mentoring juniors and designing system blueprints.`,
      superpowers: [
        "Rapid prototyping with React & Vite",
        "Empathetic user experience design",
        "Bridging business requests with technical execution plans"
      ],
      missingPillars: [
        { skill: "Cloud Operations", gapDescription: "Your counterpart regularly deploys containerized Docker files onto managed Google Cloud environments, while you are currently focused mostly on client layouts." },
        { skill: "System Scaling & Caching", gapDescription: "Your Career Twin manages high-traffic databases and structures Redis caching tables to keep page load latency under 150ms." }
      ],
      alignmentRoadmap: [
        {
          title: "Phase 1: Cloud Operations & Setup",
          projects: [
            "Containerize any local app using a simple Dockerfile",
            "Launch a production-ready application to a free hosting sandbox"
          ]
        },
        {
          title: "Phase 2: Advanced Backend & Analytics",
          projects: [
            "Build an Express API caching gateway",
            "Generate basic telemetry reports to visualize database performance"
          ]
        }
      ]
    };
  };

  try {
    if (!apiKey) {
      return res.json(getMockTwinResponse());
    }

    const client = getAiClient();
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `FullName: "${fullName || "Learner"}"
Current Skills: "${currentSkills || "Basic Web/Programming"}"
Interests: "${interests || "Web and UI Design"}"
Target Role: "${targetRole || "Senior Full-Stack Developer"}"`,
      config: {
        systemInstruction: `Analyze the user's details and generate a 'Career Twin' profile—an optimized, highly actualized future version of themselves active in their target role.
You MUST respond with a strictly valid, parsable JSON object matching this schema:
{
  "twinName": "Creative name of the twin",
  "compatibilityPercentage": 75, // integer representing skills matching their target currently
  "twinProfile": "Paragraph describing what their future twin excels at, their daily duties, and accomplishments",
  "superpowers": ["Array of 3 core active superpower skills"],
  "missingPillars": [
    {
      "skill": "Name of skill",
      "gapDescription": "Comparison of what user has versus what twin has"
    }
  ],
  "alignmentRoadmap": [
    {
      "title": "Roadmap phase title",
      "projects": ["Concrete practical project 1", "Concrete practical project 2"]
    }
  ]
}`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["twinName", "compatibilityPercentage", "twinProfile", "superpowers", "missingPillars", "alignmentRoadmap"],
          properties: {
            twinName: { type: Type.STRING },
            compatibilityPercentage: { type: Type.INTEGER },
            twinProfile: { type: Type.STRING },
            superpowers: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            missingPillars: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["skill", "gapDescription"],
                properties: {
                  skill: { type: Type.STRING },
                  gapDescription: { type: Type.STRING }
                }
              }
            },
            alignmentRoadmap: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["title", "projects"],
                properties: {
                  title: { type: Type.STRING },
                  projects: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  }
                }
              }
            }
          }
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json(parsed);
  } catch (err) {
    console.error("Career Twin Error:", err);
    return res.json(getMockTwinResponse());
  }
});

// ----------------------------------------------------
// AI Endpoint: Future Skill Gap Simulator
// ----------------------------------------------------
app.post("/api/skill-gap", async (req: Request, res: Response) => {
  const { currentSkills, targetRole } = req.body;

  const getMockGapResponse = () => {
    return {
      roleDemandSummary: "Demand for this position remains extremely high, driven by the requirement for self-reliant builders who can operate both frontend components and backend structures independently.",
      gapAnalysis: [
        { category: "Web Layouts & Forms", importance: "High", userLevel: "Intermediate", gapAction: "Transition from basic tables to fluid, fully adaptive custom Grid and Flexbox spacing setups." },
        { category: "API Management & Express", importance: "High", userLevel: "Beginner", gapAction: "Study server setup, middleware functions, request parsing, and security measures." },
        { category: "Data Control & Storage", importance: "High", userLevel: "None", gapAction: "Learn standard database principles, including schemas, indices, and querying APIs." },
        { category: "AI SDK usage", importance: "Medium", userLevel: "None", gapAction: "Learn how to query intelligence systems like Gemini on security-guarded servers." },
        { category: "Performance & Optimizations", importance: "Medium", userLevel: "Beginner", gapAction: "Study code-splitting, lazy-loading modules, and caching network assets." }
      ],
      timelineWeeks: 12,
      weeklyPlan: [
        { week: "Weeks 1-3", focus: "Express server scaffolding & security principles.", recommendedResource: "Express documentation & node-modules structure guides." },
        { week: "Weeks 4-6", focus: "Database configuration (e.g., Firestore structured modeling).", recommendedResource: "Firestore blueprints & document schemas." },
        { week: "Weeks 7-9", focus: "Integrating external smart SDKs (Google GenAI) safely.", recommendedResource: "Gemini API quickstarts and server endpoints." },
        { week: "Weeks 10-12", focus: "Bundlers, compilation pipelines (Vite/esbuild), and production server testing.", recommendedResource: "Vite build configurations and static serving rules." }
      ],
      chartData: [
        { name: "Frontend layouts", Current: 70, Required: 90 },
        { name: "API Servers", Current: 30, Required: 85 },
        { name: "Database schemas", Current: 15, Required: 80 },
        { name: "AI SDKs", Current: 5, Required: 75 },
        { name: "Performance config", Current: 20, Required: 70 }
      ]
    };
  };

  try {
    if (!apiKey) {
      return res.json(getMockGapResponse());
    }

    const client = getAiClient();
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Current Skills: "${currentSkills || "HTML, CSS, basic Javascript"}"
Target Role: "${targetRole || "Fullstack Software developer"}"`,
      config: {
        systemInstruction: `Analyze the user's current skills vs target role to calculate a Skill Gap analysis.
Generate market demanded metrics (from 0 to 100) comparing user's current estimated rating versus required rating in a target role for precisely 5 skill classes.
You MUST respond with a strictly valid, parsable JSON object matching this schema:
{
  "roleDemandSummary": "A concise summary of the target role's market demand and future trend.",
  "gapAnalysis": [
    {
      "category": "Skill category name (e.g. Server management)",
      "importance": "High" | "Medium" | "Low",
      "userLevel": "None" | "Beginner" | "Intermediate" | "Expert",
      "gapAction": "Concrete action/topics the user must study to close the gap"
    }
  ],
  "timelineWeeks": 12, // number representing weeks to close the gaps
  "weeklyPlan": [
    {
      "week": "Weeks 1-2" or similar range,
      "focus": "Brief focus statement",
      "recommendedResource": "Descriptive textbook or link suggestion (e.g. Tailwind Guides)"
    }
  ],
  "chartData": [
    { "name": "Category name", "Current": 40, "Required": 85 } // item 1
    // Must contain exactly 5 objects matching this structure for clean dashboard charts
  ]
}`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["roleDemandSummary", "gapAnalysis", "timelineWeeks", "weeklyPlan", "chartData"],
          properties: {
            roleDemandSummary: { type: Type.STRING },
            gapAnalysis: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["category", "importance", "userLevel", "gapAction"],
                properties: {
                  category: { type: Type.STRING },
                  importance: { type: Type.STRING },
                  userLevel: { type: Type.STRING },
                  gapAction: { type: Type.STRING }
                }
              }
            },
            timelineWeeks: { type: Type.INTEGER },
            weeklyPlan: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["week", "focus", "recommendedResource"],
                properties: {
                  week: { type: Type.STRING },
                  focus: { type: Type.STRING },
                  recommendedResource: { type: Type.STRING }
                }
              }
            },
            chartData: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["name", "Current", "Required"],
                properties: {
                  name: { type: Type.STRING },
                  Current: { type: Type.INTEGER },
                  Required: { type: Type.INTEGER }
                }
              }
            }
          }
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json(parsed);
  } catch (err) {
    console.error("Skill Gap Error:", err);
    return res.json(getMockGapResponse());
  }
});

// ----------------------------------------------------
// UI Serving Framework: Vite Integration Middlewares
// ----------------------------------------------------
async function initializeServer() {
  if (process.env.NODE_ENV !== "production") {
    // In development mode, dynamically import Vite to mount DevServer middleware
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production mode, serve built files inside /dist/
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express custom server running correctly on http://localhost:${PORT}`);
  });
}

initializeServer().catch((error) => {
  console.error("Server initialization failed spectacularly:", error);
});
