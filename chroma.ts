import dotenv from "dotenv";
dotenv.config();
import { TextLoader } from "@langchain/classic/document_loaders/fs/text";
import { RecursiveCharacterTextSplitter } from "@langchain/classic/text_splitter";
import { OpenAIEmbeddings } from "@langchain/openai";
import { Chroma } from "@langchain/community/vectorstores/chroma";

const loader = new TextLoader("./facts.txt");
const docs = await loader.load();

const textSplitter = new RecursiveCharacterTextSplitter({
  separators: ["\n\n", "\n", " ", ""],
  chunkSize: 200,
  chunkOverlap: 0,
});

const allSplits = await textSplitter.splitDocuments(docs);

const embeddings = new OpenAIEmbeddings({
  model: "text-embedding-3-small",
});

const db = await Chroma.fromDocuments(allSplits, embeddings, {
  collectionName: "facts",
  url: "http://localhost:8000",
});
