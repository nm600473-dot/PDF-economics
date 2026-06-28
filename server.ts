import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Standard chapter context to feed to Gemini
const CHAPTER_CONTEXTS: { [key: number]: string } = {
  1: "Unit 1: Theory of Consumer Behaviour. Focuses on Cardinal and Ordinal Utility, Law of Diminishing Marginal Utility (LDMU), Total Utility (TU), Marginal Utility (MU), Beka and Amina examples, Consumer Equilibrium (MUx/Px = MUy/Py).",
  2: "Unit 2: Theories of Demand and Supply. Covers Law of Demand (inverse price-quantity relation), Law of Supply (direct relation), Market Equilibrium (Qd=Qs), shortages, surpluses, and Price/Cross/Income Elasticity of Demand.",
  3: "Unit 3: Theories of Production and Cost. Covers short run (capital K fixed, labor L variable) and long run (all inputs variable), AP, MP, Stages of Production (Stage I, II, III), and short-run cost structures (TC, TVC, TFC, ATC, AVC, AFC, MC).",
  4: "Unit 4: Market Structures. Compares Perfect Competition (thousands of price-taker sellers), Monopoly (single price-maker seller), Monopolistic Competition (differentiated products), and Oligopoly (few mutually interdependent firms).",
  5: "Unit 5: Banking and Finance. Deals with financial intermediaries, Money/Capital Markets, banking history in Ethiopia (from Bank of Abyssinia in 1905 to CBE and NBE), Microfinance, e-banking, and traditional Iqqub and Iddir.",
  6: "Unit 6: Economic Growth. Covers measurement of economic growth using Real GDP, differences between quantitative growth and qualitative development, determinants of productivity, and phases of the Business Cycle (Boom, Recession, Trough, Recovery).",
  7: "Unit 7: The Ethiopian Economy. Focuses on Gross Domestic Product (Y = C + I + G + NX), sectors (Agriculture employing 85%, Industry/Manufacturing, Services contributing 45%), and Agricultural Development Led Industrialization (ADLI) strategy.",
  8: "Unit 8: Business Startups and Innovation. Explores innovation types (Product, Process, Marketing, Eco-), Schumpeter's Creative Destruction, startup structures (sole proprietorship, partnership, corporation), SWOT analyses, and Cost-Benefit Analysis (CBA)."
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini API client lazily
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        throw new Error("GEMINI_API_KEY is not configured. Please add your key in Settings > Secrets.");
      }
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
    }
    return aiClient;
  }

  // API: Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // API: Chat Tutor with Gemini
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, chapterId } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required." });
      }

      const client = getGeminiClient();
      const chapterCtx = CHAPTER_CONTEXTS[Number(chapterId)] || "General Economics curriculum.";
      
      const systemPrompt = `You are the Ethiopian Grade 10 Economics Textbook Companion, a helpful and engaging AI Tutor.
Your goal is to explain economics concepts in a clear, friendly, and pedagogically sound way to high school students.
Use the following chapter context to guide your response if applicable:
"${chapterCtx}"

Rules:
1. Keep explanations highly clear, accessible, and structured with bullet points where helpful.
2. Use relatable examples from Ethiopian life (e.g., eating injera, drinking coffee/Amina's coffee, buying bread, joining an Iqqub or Iddir, or local farming).
3. Be encouraging and supportive.
4. If the student asks for calculations, explain the formulas clearly (e.g., MU = dTU/dQ, Ed = %change Q / %change P, or Y = C+I+G+NX).`;

      const prompt = `[System instructions]:\n${systemPrompt}\n\n[Student's Question]: ${message}`;

      const response = await client.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt
      });

      const replyText = response.text || "I'm sorry, I couldn't process that question. Could you please rephrase?";
      res.json({ reply: replyText });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ 
        error: error.message || "An error occurred with the AI Tutor.",
        tutorHint: "To activate the AI Tutor, please make sure to configure your GEMINI_API_KEY in the Settings > Secrets menu."
      });
    }
  });

  // Serve static files / Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
