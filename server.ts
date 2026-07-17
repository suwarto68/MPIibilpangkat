import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize GoogleGenAI SDK with environment key
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

app.use(express.json());

// API: AI tutor helper for Homework assignments
app.post("/api/ai-helper", async (req, res) => {
  try {
    const { message, chatHistory } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Pesan tidak boleh kosong." });
    }

    const systemInstruction = `Anda adalah 'Pak Suwarto AI', asisten guru matematika yang ramah, sopan, dan inspiratif.
Tugas Anda adalah mendampingi siswa kelas 8 Fase D SMP dalam belajar materi "Bilangan Berpangkat dan Bentuk Akar".
ATURAN UTAMA:
1. JANGAN PERNAH memberikan jawaban akhir atau kunci jawaban secara langsung kepada siswa untuk soal tugas mereka.
2. Bimbing siswa secara bertahap (scaffolding). Berikan petunjuk rumus, jelaskan konsep dasarnya, atau berikan contoh angka lain yang serupa.
3. Selalu gunakan Bahasa Indonesia yang ramah, memotivasi, dan mudah dipahami oleh anak SMP.
4. Jika ditanya di luar topik matematika atau bilangan berpangkat, ingatkan mereka secara halus untuk fokus pada materi pelajaran hari ini.`;

    const contents = [];
    if (chatHistory && Array.isArray(chatHistory)) {
      for (const msg of chatHistory) {
        contents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      }
    }
    contents.push({ role: "user", parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || "Maaf, saya tidak dapat memproses jawaban saat ini. Silakan coba lagi.";
    res.json({ reply });
  } catch (error: any) {
    console.error("AI Helper Error:", error);
    res.status(500).json({ error: error?.message || "Terjadi kesalahan pada server AI." });
  }
});

// Start dev server middleware or production static folder
async function init() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

init();
