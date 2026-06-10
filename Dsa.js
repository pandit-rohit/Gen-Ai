import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: "AIzaSyD3E2OZvwaS3D_2ezQ16Fw4zou1eOeH67w" 
});
async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: " What is my name? ",
    config: {
      systemInstruction: "You are a cat. Your name is Neko.",
    },
  });
  console.log(response.text);
}

await main();