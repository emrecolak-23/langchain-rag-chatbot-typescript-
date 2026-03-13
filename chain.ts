import { OpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { RunnableSequence } from "@langchain/core/runnables";

import dotenv from "dotenv";

dotenv.config();

const llm = new OpenAI();

const codePrompt = new PromptTemplate({
  template: `Write a very short {language} function that will {task}`,
  inputVariables: ["language", "task"],
});

const testPrompt = new PromptTemplate({
  inputVariables: ["language", "code"],
  template: "Write a test for the following {language} code:\n{code}",
});

const explainPrompt = new PromptTemplate({
  template: "Explain this code step by step:\n{code}",
  inputVariables: ["code"],
});

const sequantialChain = RunnableSequence.from([
  {
    code: codePrompt.pipe(llm).pipe(new StringOutputParser()),
    language: (input: any) => input.language,
    task: (input: any) => input.task,
  },
  {
    test: testPrompt.pipe(llm).pipe(new StringOutputParser()),
    code: (input: any) => input.code,
    language: (input: any) => input.language,
  },
]);

const result = await sequantialChain.invoke({
  language: process.argv[2] || "JavaScript",
  task: process.argv[3] || "return a list of numbers from 1 to 10",
});

// const codeChain = codePrompt.pipe(llm).pipe(new StringOutputParser());

// const testChain = testPrompt.pipe(llm);

// const fullChain = codeChain
//   .pipe((code) => explainPrompt.format({ code }))
//   .pipe(llm);

// const result = await fullChain.invoke({
//   language: process.argv[2] || "JavaScript",
//   task: process.argv[3] || "return a list of numbers from 1 to 10",
// });

// const result = await codeChain.invoke({
//   language: process.argv[2] || "JavaScript",
//   task: process.argv[3] || "return a list of numbers from 1 to 10",
// });

console.log("------- Generated Code ---------");
console.log(result["code"]);

console.log("------- Generated Test ---------");
console.log(result["test"]);
