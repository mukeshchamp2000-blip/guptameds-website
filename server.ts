import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

import { apiRouter } from "./server/api.js";
import { adminApiRouter } from "./server/admin-api.js";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mount API Routes
  app.use("/api/admin", adminApiRouter);
  app.use("/api", apiRouter);

  // API routes FIRST
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      const ai = new GoogleGenAI({ 
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
      
      const chat = ai.chats.create({
        model: "gemini-3.6-flash",
        config: {
          systemInstruction: "You are a helpful virtual pharmacist and health assistant for GuptaMeds, an online pharmacy. You can answer basic questions about medications, health advice, and pharmacy services. Do not provide formal medical diagnoses. Advise users to consult a real doctor for serious issues.",
        },
      });

      // Send the history (if any) and the latest message
      // Wait, we need to send history to chat...
      // Actually, `@google/genai` chat accepts `history`.
      
      // Let's format the history correctly.
      let history = [];
      if (messages.length > 1) {
        history = messages.slice(0, -1).map((m: any) => ({
          role: m.role, // 'user' or 'model'
          parts: [{ text: m.text }]
        }));
      }
      
      const aiWithHistory = ai.chats.create({
        model: "gemini-3.6-flash",
        config: {
          systemInstruction: "You are a helpful virtual pharmacist and health assistant for GuptaMeds, an online pharmacy. You can answer basic questions about medications, health advice, and pharmacy services. Do not provide formal medical diagnoses. Advise users to consult a real doctor for serious issues.",
        },
        history: history
      });

      const latestMessage = messages[messages.length - 1].text;
      const response = await aiWithHistory.sendMessage({ message: latestMessage });

      res.json({ text: response.text });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to generate response." });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
