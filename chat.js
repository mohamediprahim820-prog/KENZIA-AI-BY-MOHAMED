export default async function handler(req, res) {
  try {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    const { message } = req.body || {};
    if (!message) return res.status(400).json({ error: 'message is required' });

    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "أنت مساعد ذكي ودود، تجاوب بالعربية والإنجليزية وتلتزم بالإيجاز والوضوح." },
          { role: "user", content: message }
        ],
        max_tokens: 700,
        temperature: 0.7
      })
    });

    const data = await resp.json();
    const content = data?.choices?.[0]?.message?.content ?? data?.error?.message ?? "No response from OpenAI";
    return res.status(200).json({ reply: content });
  } catch (err) {
    console.error("API error:", err);
    return res.status(500).json({ error: "Server error" });
  }
}
