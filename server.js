
import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("CARLOS AI SERVER ONLINE");
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message) {
      return res.status(400).json({ error: "اكتب رسالة أولاً" });
    }

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          input: message
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(502).json({ error: "AI service error" });
    }

    const reply = data.output
      ?.flatMap(item => item.content || [])
      .find(item => item.type === "output_text")?.text;

    res.json({ reply: reply || "ما قدرت أجهز الرد." });

  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("CARLOS AI ONLINE"));

