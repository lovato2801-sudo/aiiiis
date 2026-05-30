export async function onRequestPost(context) {
  try {
    const { message } = await context.request.json();

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${context.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "gpt-5",
          messages: [{ role: "user", content: message }]
        })
      }
    );

    const data = await response.json();

    return Response.json({
      reply: data.choices?.[0]?.message?.content || "Нет ответа"
    });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
