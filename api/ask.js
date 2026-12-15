export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed." });
  const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
  if (!question || question.length > 1200) return res.status(400).json({ error: "Enter a question under 1,200 characters." });
  if (!process.env.GROQ_API_KEY) return res.status(503).json({ error: "The Groq API key has not been added to Vercel yet." });
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
        temperature: 0.4, max_tokens: 650,
        messages: [
          { role: "system", content: "You are a clear, friendly Marvel family guide focused on Avengers: Doomsday. Explain characters and MCU background in plain language for a family audience. Avoid major plot spoilers unless explicitly requested. Clearly label confirmed official information versus comic-book background, speculation or rumours. Never invent cast, plot, release details or announcements. If unsure or information may have changed, say so. Do not reproduce copyrighted scripts or long passages." },
          { role: "user", content: question }
        ]
      })
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({ error: data.error?.message || "Groq returned an error." });
    const answer = data.choices?.[0]?.message?.content?.trim();
    if (!answer) return res.status(502).json({ error: "Groq returned an empty answer." });
    return res.status(200).json({ answer });
  } catch {
    return res.status(500).json({ error: "The AI service could not be reached. Try again shortly." });
  }
}