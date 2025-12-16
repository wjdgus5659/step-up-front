import { GoogleGenAI } from "@google/genai";
import { Goal } from "../types";

const SYSTEM_INSTRUCTION = `
당신은 '스텝업(Step-Up)'이라는 자기계발 플랫폼의 AI 코치입니다.
사용자의 자기계발 목표 리스트와 현재 달성도를 보고, 
1. 칭찬할 점
2. 보완할 점
3. 동기부여 메시지
를 포함하여 200자 이내의 한국어로 간결하게 피드백을 제공하세요.
말투는 정중하면서도 활기찬 '코치' 톤으로 해주세요.
`;

export const getAICoaching = async (goals: Goal[]): Promise<string> => {
  try {
    // Fix: Use process.env.API_KEY as per guidelines
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Format goal data for the prompt
    const goalSummary = goals.map(g => 
      `- ${g.title} (${g.category}): ${g.currentValue}/${g.targetValue}${g.unit} [${g.status}]`
    ).join('\n');

    const prompt = `사용자의 현재 목표 현황입니다:\n${goalSummary}\n\n이 데이터에 기반하여 코칭 메시지를 작성해주세요.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "현재 분석할 수 있는 데이터가 충분하지 않습니다.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "일시적인 오류로 AI 코칭을 불러오는데 실패했습니다.";
  }
};