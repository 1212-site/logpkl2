import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK lazily to avoid crashing on start if the key is missing
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!ai && process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return ai;
}

// REST route for AI formalized conversion
app.post("/api/gemini/formalize", async (req, res) => {
  const { slangText, studentDivision } = req.body;

  if (!slangText) {
    return res.status(400).json({ error: "slangText is required" });
  }

  const client = getGeminiClient();

  if (!client) {
    // If no API key is provided, we return a flag indicating fallback is needed
    // The client can use the state-of-the-art offline/client fallback
    return res.json({
      fallback: true,
      message: "No GEMINI_API_KEY set on the server"
    });
  }

  try {
    const prompt = `Ubah teks santai (curhat) pengerjaan magang siswa berikut menjadi formulasi laporan logbook kegiatan harian yang formal, profesional, teknis, padat, dan representatif untuk iklim kerja Pertamina EP. 
    
    Analisis juga kategori kegiatan yang paling cocok sesuai dengan opsi berikut: "Troubleshooting", "Networking", "Database", "Development", "Administration", "Documentation".

    Divisi siswa: ${studentDivision || "IT Infrastructure"}
    Input siswa: "${slangText}"

    Berikan hasil dalam bentuk JSON terstruktur dengan properti berikut:
    - title: Judul kegiatan formal pendek (panjang sekitar 4-8 kata)
    - category: Kategori kegiatan terpilih (pilih salah satu dari opsi di atas)
    - description: Paragraf deskripsi formal pengerjaan tugas dalam bahasa baku, profesional, dan berbobot teknis (gunakan kalimat aktif/pasif profesional seperti "Melakukan perbaikan...", "Mengonfigurasikan...", "Memverifikasi...").`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "Judul kegiatan yang formal, padat, representatif."
            },
            category: {
              type: Type.STRING,
              description: "Kategori terdekat dari opsi yang diberikan."
            },
            description: {
              type: Type.STRING,
              description: "Deskripsi teknis formal lengkap tentang pengerjaan tugas."
            }
          },
          required: ["title", "category", "description"]
        }
      }
    });

    const textOutput = response.text || "";
    try {
      const parsed = JSON.parse(textOutput.trim());
      return res.json({ fallback: false, result: parsed });
    } catch (e) {
      return res.json({ fallback: true, error: "Malformed JSON from Gemini model", raw: textOutput });
    }

  } catch (error: any) {
    console.error("Gemini API server error:", error);
    return res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// Serve frontend assets
async function startServer() {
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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
