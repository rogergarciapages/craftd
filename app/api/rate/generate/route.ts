import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { skills, country } = body;

    // In a real implementation, we would call Anthropic here
    // const anthropicKey = process.env.ANTHROPIC_API_KEY;
    
    // Simulating API Latency
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Mock AI Response
    // Calibrate based on skills - higher years = higher rate
    const totalYears = skills.reduce((acc: number, s: any) => acc + s.years, 0);
    const avgYears = totalYears / skills.length;
    
    let baseRate = 35; // Entry level
    if (avgYears > 5) baseRate = 65;
    if (avgYears > 10) baseRate = 95;
    if (avgYears > 15) baseRate = 125;

    // Add some random variation
    const finalRate = Math.round(baseRate + (Math.random() * 20 - 10));

    const reasoning = `Your combination of ${skills.slice(0, 3).map((s: any) => s.name).join(", ")} with an average of ${avgYears.toFixed(1)} years of experience puts you in a strong position. ${country === 'ES' ? 'Given the Spanish remote market' : 'Based on global demand'}, your specialized profile commands a premium rate for expert engagements.`;

    return NextResponse.json({
      rate: finalRate,
      reasoning: reasoning,
      confidence: skills.length > 5 ? "high" : "medium",
    });
  } catch (error) {
    console.error("Rate generation error:", error);
    return NextResponse.json({ error: "Failed to generate rate" }, { status: 500 });
  }
}
