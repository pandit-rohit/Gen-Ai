import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";

function sum(num1, num2) {
  return num1 + num2;
}


function prime( num) {
  if (num <= 1) return false;
    for (let i = 2; i < num; i++) {
      if (num % i === 0) return false;
    }
    return true;
}

async function main() {
  const userProblem = readlineSync.question(" Ask me anything: =>  ");
  await Chatting(userProblem);

  main();
}

main();