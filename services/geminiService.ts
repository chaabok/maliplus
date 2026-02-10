import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

// Initialize the client if API key is present
if (process.env.API_KEY) {
  aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
}

export const sendMessageToGemini = async (message: string, context?: string): Promise<string> => {
  if (!aiClient) {
    return "لطفاً کلید API را تنظیم کنید تا بتوانم به شما کمک کنم.";
  }

  try {
    const model = 'gemini-3-flash-preview';
    const systemInstruction = `شما یک دستیار هوشمند حسابداری و مالی هستید.
    نام شما "دستیار مالی پلاس" است.
    پاسخ‌های شما باید کوتاه، حرفه‌ای و به زبان فارسی باشد.
    شما در مورد مفاهیم حسابداری، تحلیل داده‌های مالی، قوانین مالیاتی ایران و نحوه استفاده از نرم‌افزار راهنمایی می‌کنید.
    ${context ? `Context: ${context}` : ''}`;

    const response = await aiClient.models.generateContent({
      model: model,
      contents: message,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "متاسفانه پاسخی دریافت نشد.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "خطایی در ارتباط با هوش مصنوعی رخ داده است.";
  }
};