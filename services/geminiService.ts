
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GroundingSource } from "../types";

const API_KEY = process.env.API_KEY || "";

export const getVisaInsights = async (prompt: string): Promise<{ text: string; sources: GroundingSource[] }> => {
  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: `你是一个深耕美签领域的专家，绰号“报签百事通”。
你的核心受众是中国留学生和职场人。
你的知识库应包含：
1. CGI Federal (中国) 和 AIS (加拿大、英国等) 两大系统的差异。
2. 转场（TCN - Third Country National）的最新动态，如墨西哥、泰国、新加坡的办签门槛和预约难度。
3. 术语使用：check（行政审查）、水过（秒过）、放水（大量放号）、TCN友好度。
4. 搜索引擎应重点关注：一亩三分地、小红书、reddit (r/USCIS) 以及 tuixue.com 的最新反馈。

请用专业且富有同理心的中文回答。遇到具体的预约天数，请结合搜索结果给出近24小时内的真实体感。`
      },
    });

    const text = response.text || "抱歉，我的数据链路暂时断开，请通过图表查看实时情况。";
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const sources: GroundingSource[] = chunks
      .filter((chunk: any) => chunk.web)
      .map((chunk: any) => ({
        title: chunk.web.title,
        uri: chunk.web.uri,
      }));

    return { text, sources };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { text: "由于网络拥堵，AI 助手暂时无法响应。请参考下方仪表盘数据。", sources: [] };
  }
};
