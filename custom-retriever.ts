import { BaseRetriever } from "@langchain/core/retrievers";
import { Document } from "@langchain/core/documents";
import { CallbackManagerForRetrieverRun } from "@langchain/core/callbacks/manager";
import { Chroma } from "@langchain/community/vectorstores/chroma";

class RedundantFilterRetriever extends BaseRetriever {
  lc_namespace: string[];
  db: Chroma;

  constructor(db: Chroma) {
    super();
    this.lc_namespace = ["custom", "retriever"];
    this.db = db;
  }

  async _getRelevantDocuments(
    query: string,
    _callbacks?: CallbackManagerForRetrieverRun,
  ): Promise<Document[]> {
    const results = await this.db.similaritySearchWithScore(query, 10);

    const seen = new Set<string>();
    const filtered: Document[] = [];

    for (const [doc, score] of results) {
      if (!seen.has(doc.pageContent)) {
        seen.add(doc.pageContent);
        filtered.push(doc);
      }
      if (filtered.length >= 3) break;
    }

    return filtered;
  }
}

export default RedundantFilterRetriever;
