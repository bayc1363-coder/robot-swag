import { inventDrop, parseModelDrop } from "@/lib/drop"

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { prompt?: string }
  const prompt = body.prompt?.slice(0, 400) ?? ""

  const baseUrl = process.env.EXPLABS_BASE_URL?.replace(/\/$/, "")
  const apiKey = process.env.EXPLABS_API_KEY
  // Optional OpenAI-compatible model id from env only. Never hardcode Cursor IDE models.
  const model = process.env.EXPLABS_MODEL?.trim()

  if (baseUrl && apiKey && model) {
    try {
      const response = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          temperature: 0.9,
          messages: [
            {
              role: "system",
              content:
                "You invent robot-worn fashion and accessory concepts for a lab storefront named Robot Swag. These are pieces used by humanoid robots, not human merch with robot graphics. Return ONLY JSON with keys: name, category, platform, tagline, price (number AUD), colorway, print, why, sku. Use categories Essentials, Corporate, Hospitality, or Accessories and platforms Unitree G1, Unitree R1, or Universal. Witty, practical, sensor-aware, and clearly a demo concept.",
            },
            { role: "user", content: prompt || "Invent a limited chassis drop." },
          ],
        }),
      })
      if (response.ok) {
        const data = (await response.json()) as {
          choices?: { message?: { content?: string } }[]
        }
        const content = data.choices?.[0]?.message?.content ?? ""
        const parsed = parseModelDrop(content, prompt)
        if (parsed) {
          return Response.json({ source: "model", concept: parsed })
        }
      }
    } catch {
      // Fall through to mock so the storefront never hard-fails.
    }
  }

  return Response.json({ source: "mock", concept: inventDrop(prompt) })
}
