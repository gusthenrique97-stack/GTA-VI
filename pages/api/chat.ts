import type { NextApiRequest, NextApiResponse } from "next";

type Data = {
  answer?: string;
  error?: string;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse<Data>) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { prompt } = req.body;
  if (!prompt || typeof prompt !== "string") {
    return res.status(400).json({ error: "Prompt inválido" });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Chave OPENAI_API_KEY não configurada" });
  }

  try {
    const completion = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "Você é um assistente amigável focado em GTA VI, ofertas e comunidade." },
          { role: "user", content: prompt },
        ],
        temperature: 0.9,
        max_tokens: 300,
      }),
    });

    if (!completion.ok) {
      const errorText = await completion.text();
      return res.status(502).json({ error: `Erro da API: ${errorText}` });
    }

    const data = await completion.json();
    const answer = data.choices?.[0]?.message?.content || "Desculpe, não consegui responder.";
    return res.status(200).json({ answer });
  } catch (error) {
    return res.status(500).json({ error: "Falha ao gerar resposta IA." });
  }
}
