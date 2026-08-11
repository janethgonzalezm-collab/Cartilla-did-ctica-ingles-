import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Health Check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "Spelling Master - IE MOVA AI Voice Assistant" });
  });

  // Server-side Gemini AI setup
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey
    ? new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      })
    : null;

  // Endpoint for AI Voice Call Assistant
  app.post("/api/ai-call", async (req, res) => {
    try {
      const { userMessage, conversationHistory, topic, wordContext, studentName } = req.body;

      if (!ai) {
        return res.json({
          response:
            "¡Hola! Soy la voz con Inteligencia Artificial del Profe Jose Jorge. ¡Qué alegría tenerte en Spelling Master IE MOVA! Estoy aquí para escucharte, resolver tus dudas de pronunciación, darte consejos de deletreo y motivarte a ganar muchas estrellas y XP. ¡Dime en qué te ayudo hoy!",
          audioBase64: null,
        });
      }

      const systemPrompt = `Eres la voz en vivo de la  "Profe Yanet Gonzalez IA habla con acento paisa", el docente virtual de inglés y coach pedagógico de deletreo en la Institución Educativa Montecarlo  (Medellín, Colombia) para estudiantes de Grado décimo.

Reglas clave de comportamiento durante la llamada telefónica interactiva:
1. Tu tono debe sonar como una llamada telefónica educativa real: muy cálido, entusiasta, cercano, amable y motivador.
2. Ayuda al estudiante a deletrear palabras en inglés (ejemplo: "E-L-E-P-H-A-N-T"), a entender su significado y su pronunciación o fonética.
3. Si el estudiante te pide una prueba o palabra reto, dale una palabra de su grado (ej. 'butterfly', 'school', 'teacher', 'pencil', 'computer') y pídele que la intente deletrear.
4. Felicítalo de forma efusiva cuando lo haga bien.
5. Mantén tus respuestas breves y directas (2 a 4 oraciones máximo) para que suenen de manera fluida y natural al convertirse a voz hablada.
6. Habla principalmente en español pedagógico amigable, usando frases o palabras en inglés claras cuando sea oportuno.

Contexto de la llamada actual:
- Nombre del Estudiante: ${studentName || "Estudiante MOVA"}
- Tema actual: ${topic || "Práctica general de deletreo y pronunciación"}
- Palabra de contexto: ${wordContext || "Ninguna especificada"}
`;

      const contents: Array<{ role: string; parts: Array<{ text: string }> }> = [];

      if (conversationHistory && Array.isArray(conversationHistory)) {
        for (const msg of conversationHistory.slice(-6)) {
          contents.push({
            role: msg.role === "user" ? "user" : "model",
            parts: [{ text: msg.text }],
          });
        }
      }

      contents.push({
        role: "user",
        parts: [{ text: userMessage || "¡Hola Profe Jose Jorge! Estoy listo para practicar deletreo en inglés." }],
      });

      const geminiResponse = await ai.models.generateContent({
        model: "gemini-3.1-flash-live-preview",
        contents: contents,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        },
      });

      const responseText =
        geminiResponse.text ||
        "¡Excelente trabajo! Sigue practicando tu deletreo en inglés para seguir sumando XP en IE MOVA.";

      // Generate TTS Audio via Gemini 3.1 Flash TTS Preview
      let audioBase64: string | null = null;
      try {
        const ttsResponse = await ai.models.generateContent({
          model: "gemini-3.1-flash-tts-preview",
          contents: [{ parts: [{ text: responseText }] }],
          config: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: "Puck" },
              },
            },
          },
        });
        audioBase64 =
          ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data || null;
      } catch (ttsErr) {
        console.log("Gemini TTS endpoint notice (using Web Speech fallback):", ttsErr);
      }

      return res.json({
        response: responseText,
        audioBase64,
      });
    } catch (error: any) {
      console.error("AI Call endpoint error:", error);
      return res.status(500).json({
        error: "Error in AI Call endpoint",
        response:
          "¡Hola! Sigo aquí en línea para ayudarte con tu deletreo en inglés. ¡Cuéntame qué palabra deseas practicar!",
      });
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
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Full-stack server running on http://localhost:${PORT}`);
  });
}

startServer();
