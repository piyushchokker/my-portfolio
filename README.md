# Hey, I'm Piyush 👋

This is the repo behind [piyushchokker.in](https://piyushchokker.in) — my little corner of the internet. It's a React portfolio deployed on Vercel.

## Stuff I've built (the highlights)

These are the projects featured on the site. Each one taught me something I couldn't have learned from a tutorial.

### 🤖 [Unlovable](https://unlovable.piyushchokker.in/) — AI-powered app builder

Type a prompt, get a working web or mobile application. Lovable, but mine — hence the name. Under the hood: LangChain + LangGraph agents with RAG, code execution inside E2B sandboxes, WebSockets for live streaming of the build, Redis + PostgreSQL holding it all together in a Turborepo monorepo. There's also a second architecture variant I built from scratch on Kubernetes + Docker + Nginx specifically to handle scalable AI workloads — because one architecture is never enough. Also has a React Native mobile builder variant. [Code →](https://github.com/piyushchokker/Unlovable)

### 📈 [Exness](https://exness.piyushchokker.in/) — CFD trading platform

Real-time crypto prices streamed from Binance, buy/sell order placement, candlestick charts — the whole trading experience. This one was a real-time systems masterclass: Redis pub-sub fanning out price ticks, TimescaleDB for time-series candles, WebSockets keeping every connected client in sync. Deployed on AWS with Terraform, load balancers, and auto-scaling groups, plus monitoring to watch users actually use it. Mobile version built with React Native/Expo. [Code →](https://github.com/piyushchokker/Exness)

There's a longer tail of smaller projects on the site too — clones, tools, experiments. The graveyard of side projects is where the learning happened.

## This site itself

The portfolio is a React SPA.

**Frontend:** React 18 + Vite, Tailwind CSS, Framer Motion for the fancy bits, React Router for client-side routing. All content (home feed posts, status widget, daily updates, projects, experience, skills, books, tools) lives in a single hardcoded JSON file, `src/data/portfolio.json` — no backend, no CMS, no database. To update the site, edit that file and push. Boring on purpose.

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
