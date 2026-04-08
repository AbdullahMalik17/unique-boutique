import { NextResponse } from 'next/server';
import { google } from '@ai-sdk/google';
import { generateText } from 'ai';

// Initialize the Gemini model
const model = google('gemini-1.5-flash');

export async function POST(request: Request) {
  try {
    const { products, marketData } = await request.json();

    const prompt = `
      You are an expert E-commerce Strategy Agent specializing in the Pakistani Luxury Fashion market (specifically Gota and Mukesh work).
      
      Your task is to analyze the following product inventory and compare it against the latest 2026 market trends and benchmarks.
      
      ### MARKET BENCHMARKS (2026):
      - Mukesh Work (Luxury): ${marketData.mukesh.luxury} PKR
      - Mukesh Work (Boutique/Semi-Formal): ${marketData.mukesh.boutique} PKR
      - Gota Work (Luxury): ${marketData.gota.luxury} PKR
      - Gota Work (Boutique): ${marketData.gota.boutique} PKR
      - Gota Ghararas: ${marketData.gota.ghararas} PKR
      
      ### CURRENT TRENDS:
      ${marketData.trends_2026.join('\n- ')}
      
      ### YOUR INVENTORY:
      ${products.map((p: any) => `- ${p.name}: ${p.price} PKR (Fabric: ${p.fabric}, Category: ${p.category})`).join('\n')}
      
      ### ANALYSIS REQUIREMENTS:
      1. Overall Competitive Score (0-100).
      2. Identify "Underpriced" gems that could be sold for more.
      3. Identify "Overpriced" items that might not sell well.
      4. Suggest 2 new product ideas based on the 2026 trends provided.
      5. Provide a summary of how to attract more customers based on this data.
      
      Format the response professionally with clear sections. Use a confident, senior consultant tone.
    `;

    const { text } = await generateText({
      model: model,
      prompt: prompt,
    });

    return NextResponse.json({ report: text });
  } catch (error: any) {
    console.error('Trend Analysis Error:', error);
    return NextResponse.json({ 
      error: 'Failed to generate analysis', 
      report: "The AI Agent is currently recalibrating. Please try again in a moment. (Error: " + error.message + ")" 
    }, { status: 500 });
  }
}
