import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(bodyParser.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // 환경변수에 넣기
});

app.post("/api/analyze", async (req, res) => {
  const { symptom, period, activity } = req.body;

  const prompt = `
  사용자가 입력한 증상: ${symptom}
  진행 기간: ${period}
  최근 활동: ${activity}

  위 정보를 바탕으로:
  1. 의심되는 병명을 하나 제안
  2. 병명에 대한 간단한 설명
  3. 적합한 진료과 추천
  한국어로 간결하게 JSON 형식으로 출력해.
  `;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const text = completion.choices[0].message.content;
    const result = JSON.parse(text);

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI 분석 중 오류 발생" });
  }
});

app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
