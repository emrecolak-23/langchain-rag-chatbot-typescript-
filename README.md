# LangChain TypeScript Examples

RAG (Retrieval Augmented Generation), vector store ve conversational AI örnekleri. LangChain, ChromaDB ve OpenAI ile TypeScript/Node.js.

## Özellikler

- **RAG** – ChromaDB vector store ile doküman tabanlı soru-cevap
- **Custom Retriever** – Tekrarlayan sonuçları filtreleyen özel retriever
- **Chatbot** – Mesaj geçmişi ile konuşma (dosya tabanlı)
- **Sequential Chains** – Kod üretimi ve test yazımı

## Gereksinimler

- Node.js 18+
- pnpm
- Docker (ChromaDB için)
- OpenAI API anahtarı

## Kurulum

### 1. ChromaDB'yi Docker ile çalıştır

```bash
docker run -p 8000:8000 chromadb/chroma
```

ChromaDB `http://localhost:8000` adresinde çalışacak.

### 2. Bağımlılıkları yükle

```bash
pnpm install
```

### 3. Ortam değişkenlerini ayarla

Proje kökünde `.env` dosyası oluştur:

```env
OPENAI_API_KEY=your_api_key_here
```

## Kullanım

### RAG için veritabanını doldur

Önce `facts.txt` içeriğini ChromaDB'ye yükle:

```bash
pnpm exec ts-node chroma.ts
```

### RAG sorgusu (custom retriever ile)

```bash
pnpm start
# veya
pnpm exec ts-node app.ts
```

### RAG sorgusu (standart retriever)

```bash
pnpm exec ts-node retrieve-from-chroma.ts
```

### Chatbot (konuşma geçmişi ile)

```bash
pnpm exec ts-node chatbot.ts
```

Çıkmak için `exit` yaz.

### Kod üretimi ve test yazımı

```bash
pnpm exec ts-node chain.ts [dil] [görev]
```

Örnek:

```bash
pnpm exec ts-node chain.ts JavaScript "return a list of numbers from 1 to 10"
```

## Proje yapısı

| Dosya | Açıklama |
|-------|----------|
| `chroma.ts` | Doküman yükleme, bölme, embedding ve ChromaDB'ye kaydetme |
| `app.ts` | RAG + custom retriever (tekrar filtreleme) |
| `retrieve-from-chroma.ts` | RAG + standart retriever |
| `custom-retriever.ts` | Tekrarlayan dokümanları filtreleyen özel retriever |
| `chatbot.ts` | Mesaj geçmişi ile interaktif chat |
| `chain.ts` | Sequential chain: kod üretimi → test yazımı |
| `facts.txt` | RAG için kullanılan örnek veri |

## Lisans

ISC
