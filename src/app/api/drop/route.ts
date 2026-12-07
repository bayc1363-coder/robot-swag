import { inventDrop } from "@/lib/drop"

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { prompt?: string }
  const prompt = body.prompt?.slice(0, 400) ?? ""
  return Response.json({ source: "mock", concept: inventDrop(prompt) })
}
