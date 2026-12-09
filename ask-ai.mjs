export default async (request) => {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "POST request qofa eeyyamama." }), {
      status: 405, headers: { "Content-Type": "application/json" }
    });
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({
      error: "AI amma hin qindaa'in. Abbootiin website Netlify keessatti GEMINI_API_KEY galchuu qabu."
    }), { status: 503, headers: { "Content-Type": "application/json" } });
  }
  let body;
  try { body = await request.json(); } catch {
    return new Response(JSON.stringify({ error: "Gaaffii sirrii galchi." }), {
      status: 400, headers: { "Content-Type": "application/json" }
    });
  }
  const question = String(body.question || "").trim();
  if (!question || question.length > 2000) {
    return new Response(JSON.stringify({ error: "Gaaffiin duwwaa ta'uu hin qabu; jechoota 2000 caaluu hin qabu." }), {
      status: 400, headers: { "Content-Type": "application/json" }
    });
  }
  const systemPrompt = `Ati gargaaraa AI website ABRIHAM DIDA – OFFICIAL WEBSITE ti. Afaan Oromoo sirrii fi salphaa fayyadami; yoo gaafatame Englishiin deebisi. Gaaffiiwwan Macaafa Qulqulluu, ti'ooloojii Kiristaanaa, lallaba, barumsa amantii fi beekumsa waliigalaa irratti kabajaan deebisi. Caqasoota Macaafa Qulqulluu yeroo sirriitti beekdu qofa eeri; caqasa ykn seenaa hin uumin. Yaada waldaa ykn amantii adda addaa yoo jiraate garaagarummaa ibsi. Deebii kee ifa, madaalawaa fi gargaaraa godhi. Ati AI dha; dogoggoruu dandeessa, kanaaf murtii dhumaa bakka nama ogeessaa hin bu'in.`;
  try {
    const apiResponse = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: "user", parts: [{ text: question }] }],
        generationConfig: { temperature: 0.5, maxOutputTokens: 1200 }
      })
    });
    const result = await apiResponse.json();
    if (!apiResponse.ok) {
      return new Response(JSON.stringify({ error: "Tajaajilli AI yeroo ammaa deebii kennuu hin dandeenye. API key ykn quota ilaali." }), {
        status: 502, headers: { "Content-Type": "application/json" }
      });
    }
    const answer = result.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("\n").trim();
    return new Response(JSON.stringify({ answer: answer || "Deebii argachuu hin dandeenye." }), {
      status: 200, headers: { "Content-Type": "application/json" }
    });
  } catch {
    return new Response(JSON.stringify({ error: "Walqunnamtiin AI irratti rakkoon uumame." }), {
      status: 502, headers: { "Content-Type": "application/json" }
    });
  }
};
