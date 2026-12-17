# Hey, I'm Piyush 👋

This is the repo behind [piyushchokker.in](https://piyushchokker.in) — my little corner of the internet. It's a React portfolio deployed on Vercel.

## Stuff I've built (the highlights)

These are the projects featured on the site.

### 💬 askoliie — production RAG chatbot

An AI-powered RAG chatbot serving ~8,000 monthly users, built with Next.js 16, FastAPI, Supabase Auth, Redis, Qdrant and SSE streaming. Custom retrieval orchestration, JWT auth, a metadata-filtered Qdrant pipeline and a 3-layer cache bring responses down to 700–1000 ms; quality is evaluated with RAGAS.

### 📞 Agentic Voice Orchestrator — multi-tenant SaaS

A multi-tenant platform for creating, managing and monitoring AI outbound calling campaigns. FastAPI backend with LangGraph for agent orchestration, Twilio and Vapi AI for voice, PostgreSQL (Supabase), async processing and webhook-driven call lifecycle management.

### ⚡ Model deployment on NVIDIA DGX Spark

Set up DGX Spark AI infrastructure with Triton Inference Server and deployed a quantized model with vLLM for efficient inference. The same infrastructure was used to train a sports image classifier on 13,000 images.

### 🧠 Mistral 7B fine-tuning on Amazon SageMaker

Fine-tuned Mistral 7B with LoRA and QLoRA on SageMaker to balance training cost and model quality.

### 🖱️ PhantomPointer

An "invisible mouse": computer vision tracks hand movements on a flat surface, and OpenCV gesture recognition turns them into cursor movement and clicks.

Code for all of these lives at [github.com/piyushchokker](https://github.com/piyushchokker).

## This site itself

The portfolio is a React SPA.

**Frontend:** React 18 + Vite, Tailwind CSS, React Router for client-side routing. All content (home feed posts, status widget, daily updates, projects, experience, books) lives in a single hardcoded JSON file, `src/data/portfolio.json` — no backend, no CMS, no database. To update the site, edit that file and push. Boring on purpose.

**Deployment:** hosted on Vercel. Every push to `main` triggers a Vercel production deploy; `vercel.json` rewrites all paths to `index.html` so React Router handles deep links. A GitHub Actions workflow (`.github/workflows/ci.yml`) lints and builds on pushes and pull requests.

## Running it locally

```bash
npm install
npm run dev      # vite dev server
npm run build    # production build → dist/
npm run lint     # eslint
```

## Say hi

- 🌐 [piyushchokker.in](https://piyushchokker.in)
- 📧 [piyushchokker@gmail.com](mailto:piyushchokker@gmail.com)
- 💼 [LinkedIn](https://www.linkedin.com/in/piyush-chokker)
- 🐦 [@piyushchokker](https://twitter.com/piyushchokker)
- 🧑‍💻 [github.com/piyushchokker](https://github.com/piyushchokker)

Always up for talking systems design, AI agents, or why your side project also needs Kubernetes (it doesn't, but let's talk anyway).
