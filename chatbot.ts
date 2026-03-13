import dotenv from "dotenv";
import * as readline from "readline";
import { ChatOpenAI } from "@langchain/openai";
import {
  HumanMessagePromptTemplate,
  ChatPromptTemplate,
  MessagesPlaceholder,
} from "@langchain/core/prompts";
import { ChatMessageHistory } from "@langchain/community/stores/message/in_memory";
import { FileSystemChatMessageHistory } from "@langchain/community/stores/message/file_system";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { RunnableWithMessageHistory } from "@langchain/core/runnables";

dotenv.config();

const chat = new ChatOpenAI({
  verbose: true,
});

const messageHistory = new ChatMessageHistory();

const prompt = ChatPromptTemplate.fromMessages([
  new MessagesPlaceholder("history"),
  HumanMessagePromptTemplate.fromTemplate("{content}"),
]);

const chain = prompt.pipe(chat).pipe(new StringOutputParser());

const chainWithHistory = new RunnableWithMessageHistory({
  runnable: chain,
  // getMessageHistory: () => messageHistory,
  getMessageHistory: (sessionId) =>
    new FileSystemChatMessageHistory({
      sessionId,
      filePath: "./messages.json",
    }),
  inputMessagesKey: "content",
  historyMessagesKey: "history",
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

while (true) {
  const input = await new Promise((resolve) => {
    rl.question(">> ", resolve);
  });

  if (input === "exit") {
    break;
  }

  const result = await chainWithHistory.invoke(
    { content: input },
    {
      configurable: { sessionId: "my-session-id" },
    },
  );
  console.log(result);
}
