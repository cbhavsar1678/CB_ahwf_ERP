import type { Config } from '@netlify/functions';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({});

export default async (req: Request) => {
  const { suburb, state, tds, ph, chlorine, hardness } = await req.json();

  const localReport = {
    status: ph < 6.5 || ph > 8.5 ? 'Attention Required' : 'Balanced',
    tdsAssessment: tds > 500 ? 'High Total Dissolved Solids detected. Reverse Osmosis (RO) filtration strongly advised.' : 'TDS is within acceptable municipal limits.',
    phAssessment: ph < 7.0 ? 'Slightly acidic. Copper piping erosion risk. Consider Alkaline stabilizer.' : 'Balanced pH.',
    chlorineAssessment: chlorine > 1.5 ? 'Elevated chlorine taste/odor. Carbon block filter mandatory.' : 'Standard chlorination.',
    hardnessAssessment: hardness > 120 ? 'Hard water. Scale buildup in kettles & boilers. Water softener recommended.' : 'Soft/moderate water.',
    systemRecommendation: 'AHWF OXY RICH RO or UV Sterilizer system for complete safety.',
    maintenanceSchedule: 'Change primary sediment filters every 6 months; replace reverse osmosis membrane every 24 months.',
  };

  try {
    const prompt = `You are a certified senior Water Quality Chemist for Aussie Home Water (AHWF).
Analyze these water telemetry parameters for Suburb: ${suburb || 'Generic'}, State: ${state || 'AU'}:
- Total Dissolved Solids (TDS): ${tds || 150} ppm
- pH level: ${ph || 7.2}
- Free Chlorine: ${chlorine || 0.8} mg/L
- Hardness (CaCO3): ${hardness || 80} mg/L

Please generate a localized water analysis report in JSON format with these exact keys:
- "status": Overall status rating ("Perfect", "Optimal", "Attention Required", "Critical Action Needed")
- "tdsAssessment": Evaluation of dissolved solids.
- "phAssessment": Evaluation of pH balance and corrosive risks.
- "chlorineAssessment": Evaluation of chemical taste and odor.
- "hardnessAssessment": Evaluation of scaling or lathering qualities.
- "systemRecommendation": Recommended Aussie Home Water filtration configuration (e.g. OXY RICH RO, UV Sterilizer, Alkaline RO).
- "maintenanceSchedule": Specific cartridge change interval recommendations.

Respond ONLY with valid JSON. No conversational text outside JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    return Response.json(JSON.parse(response.text?.trim() || '{}'));
  } catch (error: any) {
    console.error('Gemini Water Report Error:', error);
    return Response.json({ ...localReport, error: error.message });
  }
};

export const config: Config = {
  path: '/api/ai/water-report',
};
