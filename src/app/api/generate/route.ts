import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "sk-48987c1a1dc246ecb1b52a01647e8b16",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { pageChannel, currentMetrics, problemSolved, trafficVolume } = await req.json();

    const prompt = `You are an expert conversion rate optimization specialist. Generate 5 A/B test hypotheses based on:

- Page/Channel: ${pageChannel}
- Current Metrics: ${currentMetrics}
- Problem Being Solved: ${problemSolved}
- Traffic Volume: ${trafficVolume}

For each hypothesis, provide:
1. Hypothesis Statement (If/Then format)
2. Expected Impact (direction and estimated magnitude)
3. Statistical Significance Requirements (minimum sample size, test duration)
4. Test Duration Estimate (in days/weeks)
5. Winner Criteria (primary metric, secondary metric)
6. Implementation Notes

Also include:
- Test prioritization ranking
- Quick wins vs. longer-term tests breakdown
- Testing methodology recommendation (Bayesian vs. Frequentist)

Format as a well-structured markdown document. Be specific with numbers and parameters.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are an expert conversion rate optimization specialist. Create specific, actionable A/B test hypotheses.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.6,
      max_tokens: 2500,
    });

    const generatedContent =
      completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ result: generatedContent });
  } catch (error: unknown) {
    console.error("Error generating A/B test hypotheses:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate hypotheses" },
      { status: 500 }
    );
  }
}
