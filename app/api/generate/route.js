import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const body = await request.json();

    const product = String(body.product || "").trim();
    const rawMaterial = String(body.rawMaterial || "").trim();
    const scale = String(body.scale || "").trim();
    const objective = String(body.objective || "").trim();

    if (!product || !rawMaterial || !scale) {
      return NextResponse.json(
        { error: "Please enter the product, raw material and production scale." },
        { status: 400 }
      );
    }

    if (
      product.length > 100 ||
      rawMaterial.length > 200 ||
      scale.length > 100 ||
      objective.length > 500
    ) {
      return NextResponse.json(
        { error: "One or more fields are too long." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (!apiKey) {
      console.error("GEMINI_API_KEY is missing.");

      return NextResponse.json(
        { error: "Gemini API key is missing. Check your .env.local file." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
You are FoodFlow AI, an educational food-processing assistant.

Generate an educational food-processing workflow for:

Product: ${product}
Main raw material: ${rawMaterial}
Production scale: ${scale}
Objective: ${objective || "General process understanding"}

Return valid JSON only, using this structure:

{
  "productName": "string",
  "introduction": "2-3 sentence overview",
  "stages": [
    {
      "stage": "stage name",
      "purpose": "purpose of the stage",
      "equipment": "equipment and its function",
      "qualityCheck": "educational quality checks"
    }
  ],
  "wasteUtilization": ["idea"],
  "sustainabilityTips": ["idea"]
}

Requirements:
- Include 5 to 8 logically ordered stages.
- Explain the function of equipment.
- Use clear language suitable for food engineering students.
- Make the workflow specific to the product.
- Do not invent legal requirements or validated safety limits.
- Do not claim that the workflow is commercially validated.
- Mention uncertainty if the input is ambiguous.
`;

    console.log("FoodFlow: Sending request to Gemini...");

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const responseText = response.text;

    if (!responseText) {
      throw new Error("Gemini returned an empty response.");
    }

    const result = JSON.parse(responseText);

    if (
      !result ||
      typeof result !== "object" ||
      !Array.isArray(result.stages) ||
      result.stages.length === 0
    ) {
      throw new Error("Invalid workflow structure returned by Gemini.");
    }

    console.log("FoodFlow: Workflow generated successfully.");

    return NextResponse.json(result);

  } catch (error) {
    console.error("FoodFlow Gemini API Error:", {
      message: error?.message,
      status: error?.status,
      code: error?.code
    });

    const isDevelopment = process.env.NODE_ENV === "development";

    return NextResponse.json(
      {
        error: "Workflow generation failed.",
        details: isDevelopment
          ? error?.message || "Unknown server error."
          : "Please check the server configuration and try again."
      },
      { status: 500 }
    );
  }
}
