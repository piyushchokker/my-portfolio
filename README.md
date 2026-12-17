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

**Frontend:** React 18 + Vite, Tailwind CSS, Framer Motion for the fancy bits, Zustand for state, React Router for client-side routing. All content (projects, experience, skills, books) lives in plain JSON under `src/store/data/` — no CMS, no database, just files. Boring on purpose.

**Deployment:** hosted on Vercel. Every push to `main` triggers a Vercel production deploy; `vercel.json` rewrites all paths to `index.html` so React Router handles deep links. A GitHub Actions workflow (`.github/workflows/ci.yml`) lints and builds on pushes and pull requests.

## Running it locally

```bash
npm install
npm run dev      # vite dev server
npm run build    # production build → dist/
npm run lint     # eslint
```

## Publishing backend

The admin dashboard uses a dedicated Express API backed by Supabase Auth and PostgreSQL.

1. Create a Supabase project and run `backend/supabase/001_initial_schema.sql` in the SQL editor.
2. Create your admin user in Supabase Authentication, then grant it the database admin role by running this in the SQL editor:

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'your-email@example.com';
```

3. Copy `backend/.env.example` to `backend/.env` and fill in the Supabase URL, publishable key, and admin email.
4. Copy `.env.example` to `.env` if the API is not running at `http://localhost:4000/api`.
5. Start the API with `npm run dev:backend`, then start the frontend with `npm run dev`.

Open `/admin` to log in. The frontend stores only the access token; database authorization is enforced by Supabase and the API.

After the admin user is created and its `app_metadata.role` is set to `admin`, add `SEED_ADMIN_PASSWORD` to `backend/.env` and run `npm run seed` from the `backend` directory. This uploads the existing home-page images to Supabase Storage and seeds the current posts, daily updates, and status widget.

## Say hi

- 🌐 [piyushchokker.in](https://piyushchokker.in)
- 📧 [piyushchokker@gmail.com](mailto:piyushchokker@gmail.com)
- 💼 [LinkedIn](https://www.linkedin.com/in/piyush-chokker)
- 🐦 [@piyushchokker](https://twitter.com/piyushchokker)
- 🧑‍💻 [github.com/piyushchokker](https://github.com/piyushchokker)

Always up for talking systems design, AI agents, or why your side project also needs Kubernetes (it doesn't, but let's talk anyway).
