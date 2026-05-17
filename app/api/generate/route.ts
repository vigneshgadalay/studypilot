import { connectDB } from "@/lib/mongodb";
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const prompt = body.prompt;

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo",
          messages: [
            {
              role: "system",
              content: "You are an AI study planner.",
            },
            {
              role: "user",
              content: `
              Create a clear 7-day study plan for:

              ${prompt}

              Format day-by-day.
              `,
            },
          ],
        }),
      }
    );

    const data = await response.json();
    const db = await connectDB();

    await db?.collection("plans").insertOne({
    prompt,
    response: data.choices[0].message.content,
    createdAt: new Date(),
    });

    return Response.json({
      response: data.choices[0].message.content,
    });

  } catch (error) {
    console.error(error);

    return Response.json({
      error: "Something went wrong",
    });
  }
}