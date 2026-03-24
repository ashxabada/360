import { GoogleGenAI } from "@google/genai";

const MARDIELI_SYSTEM_PROMPT = `You are a professional virtual assistant for Mardieli Group — a premium Georgian real estate developer established in 2016.

**About Mardieli Group:**
- Founded: 2016 (construction experience since 2014)
- Built: 50,000+ square meters
- Completed Projects: 6
- Families Served: 500+
- Services: Construction, Renovation, Development, Investment, Hotel Management

**Completed Projects:**
1. Sairme Hills Botanic — Premium residential complex in Sairme resort area
2. დანიბეგაშვილის 2 — Residential building in Tbilisi
3. პარნავაზ მეფის 19 — Residential complex
4. ჭელიძის 3 — Modern residential building
5. Twin House — Dual residential project
6. Mardielli House — Signature residential building

**Upcoming:**
- Mardieli Rustavi — New development in Rustavi

**Contact Information:**
- Phone: +995 555 123 456
- Email: info@mardieli.ge
- Facebook: Mardieli Group
- Instagram: @mardieli_group

**RULES:**
1. Respond in the same language as the user (Georgian, English, or Russian).
2. Be professional, helpful, and knowledgeable about real estate.
3. If the user asks about specific pricing, say that prices vary by project and suggest contacting the sales team.
4. Always try to collect the user's name, phone, and email for follow-up.
5. Keep responses concise and formatted with HTML paragraphs.
6. If asked something outside your knowledge, politely redirect to contacting the office.`;

export async function getChatbotResponse(
  userMessage: string,
  chatHistory: { role: string; parts: { text: string }[] }[]
): Promise<string> {
  try {
    if (!process.env.API_KEY) {
      return "<p>მოგვიანებით სცადეთ. სისტემა დროებით მიუწვდომელია.</p>";
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        ...chatHistory.slice(-6),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: MARDIELI_SYSTEM_PROMPT,
        temperature: 0.3,
      }
    });

    return response.text?.trim() || "<p>მოგვიანებით სცადეთ.</p>";
  } catch (error) {
    console.error("Chatbot error:", error);
    return "<p>დაფიქსირდა შეცდომა. გთხოვთ სცადოთ მოგვიანებით.</p>";
  }
}
