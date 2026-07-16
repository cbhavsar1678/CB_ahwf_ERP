import type { Config } from '@netlify/functions';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({});

export default async (req: Request) => {
  const { transcript, technicianName, jobNo } = await req.json();

  if (!transcript) {
    return Response.json({ error: 'Transcript text is required' }, { status: 400 });
  }

  const localAnalysis = {
    summary: 'Technician finished filter flush and pressure check on-site.',
    actionItems: [
      'Flush system for 5 minutes to clear sediment',
      'Verify system operating pressure is under 500 kPa',
      'Schedule follow-up cartridge replace in 6 months',
    ],
    followUpInDays: 180,
    materialsUsed: ['10-inch 5-Micron Sediment Cartridge', 'Nitrile O-ring seal'],
  };

  try {
    const prompt = `You are a field service operations manager for Aussie Home Water (AHWF).
Analyze this plumber/technician's spoken voice memo transcript:
- Technician: ${technicianName || 'Liam Walker'}
- Job ID: ${jobNo || 'JOB-092'}
- Transcript of notes: "${transcript}"

Please process this memo and generate a structured JSON report with these exact keys:
- "summary": A 1-sentence clean summary of what the technician accomplished.
- "actionItems": An array of 2-4 concrete technical next steps or action items.
- "followUpInDays": Recommended days to schedule the next routine checkup (number).
- "materialsUsed": An array of water filtration parts or materials mentioned.

Respond ONLY with valid JSON. No conversational text or markdown codeblocks outside JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    return Response.json(JSON.parse(response.text?.trim() || '{}'));
  } catch (error: any) {
    console.error('Gemini Transcribe Analysis Error:', error);
    return Response.json({ ...localAnalysis, error: error.message });
  }
};

export const config: Config = {
  path: '/api/ai/transcribe-memo',
};
