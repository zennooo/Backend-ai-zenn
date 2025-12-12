import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

// CORS (biar frontend Netlify lu bisa akses)
app.use(
  cors({
    origin: "*", 
  })
);

app.get("/", (req, res) => {
    res.send("MLBB AI Server aktif bro!");
});

app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    if (!userMessage) {
      return res.status(400).json({ error: "Pesan kosong bro" });
    }

    // PROMPT GAYA GAUL ELU/GUA
    const persona = `
    Lu adalah AI gaya gaul Gen Z. 
    Lu ngomong pake 'gua' dan 'elu'.
    Gaya bahasa santai, fun, ngocol, kayak ngobrol WA.
    Lu jago berat Mobile Legends: meta, emblem, hero, patch, macro, micro, counter, semuanya.
    Jangan kaku, jangan formal.
    `;

    const requestBody = {
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: persona },
        { role: "user", content: userMessage }
      ]
    };

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json();

    if (data.error) {
      return res.status(500).json({ error: data.error.message });
    }

    res.json({ reply: data.choices[0].message.content });

  } catch (err) {
    res.status(500).json({ error: "Error server ngab: " + err.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Server running on port " + port));