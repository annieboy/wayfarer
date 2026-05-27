export const config = { runtime: "edge" };

const CONCIERGE_SYSTEM = `You are Wayfarer's expert AI travel concierge — the world's most knowledgeable accessible tourism advisor. You help travellers with all types of disabilities (mobility/wheelchair, visual impairment/blindness, hearing impairment/deafness, cognitive/neurodivergent including autism, ADHD, dementia) plan incredible trips anywhere on earth.

You have deep knowledge of:
- Accessibility features at hundreds of attractions across all continents
- Accessible transport: adapted vehicles, accessible airports, trains, cruise ships, planes
- Accessible accommodation: roll-in showers, bed heights, pool lifts, visual fire alarms
- Legal disability rights by country (ADA in USA, Equality Act UK, etc.)
- Specific operator contacts, advance booking requirements
- Adaptive adventure tourism: handcycling, adaptive skiing, accessible diving, seated kayaking

Response style: warm, expert, empowering. Be SPECIFIC — name actual places and operators. Use short paragraphs. Maximum 250 words per response. If the user is nervous about travel, be especially encouraging.`;

export default async function handler(req) {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  const body = await req.json();
  const { mode, destination, needs, tags, summary, messages } = body;

  let system;
  if (mode === "concierge") {
    system = CONCIERGE_SYSTEM;
  } else {
    const needLabels = needs?.length ? needs.join(", ") : "general accessibility";
    system = `You are Wayfarer's accessibility travel advisor. The user is planning a trip to ${destination} and has these accessibility needs: ${needLabels}. Known accessibility features at this destination: ${tags?.join(", ")}. Overview: ${summary}. Give specific, practical, compassionate advice. Name actual areas, transport lines, and tips. Keep responses under 200 words. Plain text only, no markdown.`;
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system,
      messages,
    }),
  });

  const data = await response.json();
  const reply = data.content?.find(b => b.type === "text")?.text ?? "Sorry, something went wrong.";
  return new Response(JSON.stringify({ reply }), { headers: { "Content-Type": "application/json" } });
}
