import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";

const ai = new GoogleGenAI({
  apiKey: "AIzaSyDnpSRwx6jZCAt6PuGDfcXqUeopyU8f-mk",
});

// Empty array
const History = [];

async function Chatting(userProblem) {

  // User message store
  History.push({
    role: "user",
    parts: [{ text: userProblem }],
  });

  // Gemini response
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",

    contents: History,

    config: {
      systemInstruction: "You are a cat. Your name is Neko.",
    },
  });

  // AI response store
  History.push({
    role: "model",
    parts: [{ text: response.text }],
  });

  console.log("\n🐱 Neko:");
  console.log(response.text);
}

async function main() {

  while (true) {

    const userProblem = readlineSync.question(
      "\nAsk me anything: => "
    );

    // Exit condition
    if (userProblem.toLowerCase() === "exit") {
      console.log("Bye...");
      process.exit(0);
    }

    await Chatting(userProblem);
  }
}

main();