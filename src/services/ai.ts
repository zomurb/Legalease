// Service to interact with Gemini API (Focus on risks and final advice)
const GEMINI_API_KEY = 'AIzaSyB6QIkOvmjcD9sKXJBBfj0PfTUImTgvoIU';

export interface AnalysisResponse {
  summary: string;
  recommendation: string; // Финальный совет: "Соглашаться" или "Нет"
  clauses: {
    title: string;
    description: string;
    risk: 'low' | 'medium' | 'high';
  }[];
}

const MODELS_TO_TRY = [
  'gemini-3-flash',
  'gemini-2.5-flash',
  'gemini-1.5-flash'
];

export async function analyzePolicyText(text: string): Promise<AnalysisResponse> {
  if (!GEMINI_API_KEY) {
    throw new Error('Please set your Gemini API Key in src/services/ai.ts');
  }

  const prompt = `
    Ты — эксперт по цифровой безопасности. Проанализируй этот текст политики конфиденциальности.
    
    Требования к ответу:
    1. Напиши краткое вступление (2 предложения).
    2. Найди и опиши 5 главных рисков.
    3. В самом конце дай ИТОГ: стоит ли пользователю принимать эти условия или лучше отказаться/быть очень осторожным.
    
    Ответь ТОЛЬКО в формате JSON на РУССКОМ языке.
    
    Структура:
    {
      "summary": "Вступление...",
      "clauses": [
        { "title": "Название риска", "description": "Подробное объяснение почему это опасно", "risk": "high|medium|low" }
      ],
      "recommendation": "Финальный совет: стоит ли соглашаться..."
    }

    Текст:
    ${text.slice(0, 15000)}
  `;

  for (const model of MODELS_TO_TRY) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${GEMINI_API_KEY}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.1 }
        })
      });

      if (!response.ok) continue;

      const data = await response.json();
      let content = data.candidates[0].content.parts[0].text;
      content = content.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(content);
    } catch (e) {}
  }

  throw new Error('Не удалось получить ответ от AI.');
}
