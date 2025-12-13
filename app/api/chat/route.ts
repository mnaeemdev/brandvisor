import { siteContent } from "@/config/site-content"

export const maxDuration = 30

interface Message {
  role: "user" | "assistant" | "system"
  content: string
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()

    const groqMessages = [
      { role: "system" as const, content: siteContent.chatbot.systemPrompt },
      ...messages.map((m: Message) => ({
        role: m.role,
        content: m.content,
      })),
    ]

    // Call Groq API directly
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: groqMessages,
        temperature: 0.7,
        max_tokens: 500,
        stream: false,
      }),
    })

    if (!response.ok) {
      throw new Error(`Groq API error: ${response.statusText}`)
    }

    const data = await response.json()
    const assistantMessage = data.choices[0]?.message?.content || "I'm sorry, I couldn't process that request."

    return new Response(
      JSON.stringify({
        id: Date.now().toString(),
        role: "assistant",
        content: assistantMessage,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    )
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return new Response(
      JSON.stringify({
        error: "Failed to process chat request. Please try again.",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    )
  }
}
