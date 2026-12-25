# Hey, I'm Piyush Chokker 👋

This is the repo behind [piyushchokker.in](https://www.piyushchokker.in) — the portfolio of an AI developer from Pataudi who spends his days teaching machines to read documents, answer questions, and occasionally behave. The machines are still in training. So am I.

## Stuff I've built

### 🤖 AskOllie / KChat — production RAG chatbot

A university registrar chatbot serving ~8,000 monthly users, built during my internship at KRMU. JWT auth with access-controlled retrieval, SSE streaming, and latency cut ~90% to 700–1,000 ms. Scored RAGAS 0.92 faithfulness and 0.89 answer relevancy. Live at [kchat.piyushchokker.in](https://kchat.piyushchokker.in/).

### 📞 AI Calling Agent — automated outbound calling

An AI system that phones sales leads, talks with them, and works out whether each person is ready to buy — then updates a live dashboard so a human can follow up. Multi-tenant, so each company runs its own campaigns. [Code →](https://github.com/piyushchokker/AI-Calling-Agent)

### 🌐 Kashmiri-to-English machine translation

A Transformer trained on 113,046 parallel sentence pairs, distributed across three NVIDIA DGX Spark systems with Ray. BLEU-1 62.92, BLEU-4 32.91 on held-out tests.

### 🦀 unstructuredio-rs — document processing in Rust

A native Rust port of the Unstructured library: PDFs, office documents and emails in, structured text out — no Python runtime. OCR, layout detection and table inference sit behind optional features. Still a work in progress. [Code →](https://github.com/piyushchokker/unstructuredio-rs)

### 🎛️ Mistral 7B fine-tuning on Amazon SageMaker

QLoRA fine-tuning of Mistral 7B (4-bit quantization, LoRA adapters) with managed GPU training and evaluation on SageMaker, deployed through Lambda and a chat UI. [Code →](https://github.com/piyushchokker/qlora)

### 🖐️ PhantomPointer — hand-tracking mouse

Move your hand in front of a camera to move the cursor, and click with gestures. An invisible mouse, no physical device needed. [Code →](https://github.com/piyushchokker/Phantom-Pointer)

## This site itself

A React 18 + Vite + Tailwind CSS single-page portfolio. All content — products, projects, experience, skills, books — lives in plain JSON under `src/store/data/`. No CMS, no database, just files. Deployed on Vercel at [piyushchokker.in](https://www.piyushchokker.in).

## Running it locally

```bash
npm install
npm run dev      # vite dev server
npm run build    # production build → dist/
npm run lint     # eslint
```

## Say hi

- 🌐 [piyushchokker.in](https://www.piyushchokker.in)
- 🧑‍💻 [github.com/piyushchokker](https://github.com/piyushchokker)

Always up for talking AI agents, retrieval, fine-tuning, or promising research results.
