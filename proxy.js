/**
 * Vercel 서버리스 함수: Claude API 호출을 중개합니다.
 * 브라우저에서 /api/proxy로 요청하면, 서버에서 Claude API를 호출하고 결과를 돌려줍니다.
 * (브라우저에서 직접 API 키를 노출하지 않도록 보호)
 */

export default async function handler(req, res) {
  // 1. 요청 방식 검증 (POST만 허용)
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  // 2. API 키 검증 (Vercel 환경변수에서 읽음)
  const apiKey = process.env.CLAUDE_API_KEY;
  if (!apiKey) {
    console.error("CLAUDE_API_KEY environment variable is not set");
    return res.status(500).json({ error: "Server not configured" });
  }

  try {
    // 3. 브라우저에서 보낸 요청 본문 (system prompt, messages 등)을 받아서
    const { system, messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid request format" });
    }

    // 4. Claude API 호출
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1000,
        system: system,
        messages: messages
      })
    });

    // 5. Claude 응답 처리
    if (!response.ok) {
      const errorData = await response.json();
      console.error("Claude API error:", errorData);
      return res.status(response.status).json({
        error: errorData.error?.message || "Claude API error"
      });
    }

    const data = await response.json();
    // 6. Claude 응답을 브라우저에 그대로 돌려줌
    return res.status(200).json(data);
  } catch (error) {
    console.error("Proxy error:", error.message);
    return res.status(500).json({ error: error.message });
  }
}
