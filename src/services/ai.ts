// Service to interact with Gemini API
const GEMINI_API_KEY = ''; // User will need to provide this

export interface AnalysisResponse {
  summary: string;
  clauses: {
    title: string;
    description: string;
    risk: 'low' | 'medium' | 'high';
  }[];
}

export async function analyzePolicyText(text: string): Promise<AnalysisResponse> {
  if (!GEMINI_API_KEY) {
    throw new Error('Please set your Gemini API Key in src/services/ai.ts');
  }

  const prompt = `
    Analyze the following Terms and Conditions / Privacy Policy text.
    Identify potential risks for the user. 
    Return a JSON object with:
    1. "summary": A brief 2-sentence overview of the policy.
    2. "clauses": An array of at most 5 important points. Each point has:
       - "title": Short title (e.g., "Data Retention")
       - "description": 1-sentence explanation.
       - "risk": One of "low", "medium", or "high".

    Text:
    ${text.slice(0, 10000)} // Limit text size
  `;

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        response_mime_type: "application/json"
      }
    })
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error?.message || 'AI Analysis failed');
  }

  const data = await response.json();
  const content = data.candidates[0].content.parts[0].text;
  
  return JSON.parse(content);
}
