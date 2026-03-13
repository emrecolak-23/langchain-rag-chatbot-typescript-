import dotenv from "dotenv";
dotenv.config();
import { Chroma } from "@langchain/community/vectorstores/chroma";
import { ChatOpenAI, OpenAIEmbeddings } from "@langchain/openai";
import { RetrievalQAChain } from "@langchain/classic/chains";
import { OpenAIAgent } from "@langchain/classic/agents";

const embedings = new OpenAIEmbeddings({
  model: "text-embedding-3-small",
});

const db = new Chroma(embedings, {
  collectionName: "facts",
  url: "http://localhost:8000",
});

const retriever = db.asRetriever();
// const docs = await retriever.invoke(
//   "What is an interesting fact about the English?",
// );
// console.log("Docs:", docs);

const llm = new ChatOpenAI();

const chain = RetrievalQAChain.fromLLM(llm, retriever, {
  // returnSourceDocuments: true,
  // verbose: true,
});

const result = await chain.invoke({
  query: "What is an interesting fact about the English?",
});

console.log(result.text);
// console.log(result.sourceDocuments);
