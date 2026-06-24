# AI Content Agent — YouTube Creator SaaS

> A production-style AI SaaS that helps YouTube creators analyze videos, generate titles and thumbnails, transcribe content, and chat with a context-aware agent — built with usage-based billing from day one.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Convex](https://img.shields.io/badge/Convex-Backend-FF6B6B)](https://convex.dev/)
[![Clerk](https://img.shields.io/badge/Clerk-Auth-6C47FF?logo=clerk)](https://clerk.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

## Overview

**AI Content Agent** is a full-stack SaaS application aimed at YouTube creators and content teams. Users paste a video URL, authenticate, and unlock an AI-powered workspace for video analysis, transcription, title suggestions, thumbnail generation, and conversational strategy — all metered behind subscription tiers.

This project demonstrates end-to-end product engineering: from AI agent orchestration and real-time data to authentication, file storage, and monetization infrastructure.

### What this project proves

| Area | Demonstrated capability |
|------|-------------------------|
| **AI / LLM engineering** | Streaming chat with Claude 3.7 Sonnet, multi-step tool calling, DALL-E 3 image generation, OpenAI title generation |
| **SaaS architecture** | Usage-based entitlements, feature flags, plan management, token metering |
| **Full-stack TypeScript** | Next.js App Router, Server Actions, API routes, Convex backend |
| **Real-time systems** | Reactive Convex queries for video history, transcripts, and generated assets |
| **Third-party integrations** | YouTube Data API, youtubei.js transcripts, Clerk auth, Schematic billing |
| **Product UX** | Responsive dashboard, streaming AI chat, usage progress indicators, cached transcript logic |

---

## Features

- **AI video analysis** — Analyze any YouTube video with an agent that understands video context and metadata
- **Smart transcription** — Fetch and store timestamped transcripts; reuse cached results to save API tokens
- **Title generation** — SEO-oriented title suggestions powered by OpenAI
- **Thumbnail generation** — DALL-E 3 images stored in Convex file storage and linked per video
- **Conversational AI agent** — Streamed chat with tool use (transcript fetch, image/title generation, video details)
- **Video history** — Per-user analysis history with real-time updates
- **Usage metering** — Per-feature token allocation with visual usage tracking
- **Subscription management** — Schematic-powered plan upgrades and billing portal
- **Protected routes** — Clerk middleware guarding authenticated analysis pages

---

## Architecture

```mermaid
flowchart TB
    subgraph Client["Next.js 15 (App Router)"]
        UI[React 19 UI]
        Chat[AI Chat — Vercel AI SDK]
        Actions[Server Actions]
    end

    subgraph Auth["Authentication"]
        Clerk[Clerk]
    end

    subgraph Backend["Convex"]
        DB[(Database)]
        Storage[(File Storage)]
        Queries[Real-time Queries]
    end

    subgraph AI["AI Services"]
        Claude[Anthropic Claude 3.7]
        OpenAI[OpenAI GPT / DALL-E 3]
    end

    subgraph External["External APIs"]
        YT[YouTube Data API]
        YTi[youtubei.js]
    end

    subgraph Billing["Monetization"]
        Schematic[Schematic — entitlements & billing]
    end

    UI --> Clerk
    UI --> Queries
    Chat --> Claude
    Actions --> OpenAI
    Actions --> YT
    Actions --> YTi
    Actions --> DB
    Actions --> Storage
    Actions --> Schematic
    Clerk --> Backend
```

### AI agent tool chain

The chat API exposes a tool-augmented agent that can:

1. **`fetchTranscript`** — Pull or retrieve cached transcripts from Convex
2. **`generateTitle`** — Create optimized titles and persist them
3. **`generateImage`** — Generate thumbnails via DALL-E and upload to Convex storage
4. **`getVideoDetails`** — Fetch metadata from the YouTube Data API
5. **`extractVideoId`** — Parse video IDs from URLs

Tools are gated by Schematic feature flags and usage events are tracked server-side.

---

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router, Turbopack) |
| Language | TypeScript |
| UI | React 19, Tailwind CSS 4, Radix UI, shadcn/ui |
| Backend / DB | Convex (queries, mutations, file storage) |
| Auth | Clerk |
| AI | Vercel AI SDK, Anthropic Claude, OpenAI |
| YouTube | Google YouTube Data API, youtubei.js |
| Billing | Schematic (entitlements, usage tracking, Stripe) |
| Validation | Zod |

---

## Project structure

```
├── app/                    # Next.js routes & API
│   ├── api/chat/           # Streaming AI agent endpoint
│   ├── manage-plan/        # Subscription management
│   └── video/[videoId]/    # Video analysis workspace
├── actions/                # Server Actions (transcripts, images, titles)
├── components/             # UI components & AI chat
├── convex/                 # Backend schema, queries, mutations, storage
├── features/               # Feature flag definitions
├── lib/                    # Convex client, Schematic, utilities
├── tools/                  # AI SDK tool definitions
└── middleware.ts           # Clerk route protection
```

---

## Getting started

### Prerequisites

- Node.js 18+
- Accounts for [Clerk](https://clerk.com/), [Convex](https://convex.dev/), [Schematic](https://schematichq.com/), [Anthropic](https://anthropic.com/), [OpenAI](https://openai.com/), and [Google Cloud](https://console.cloud.google.com/) (YouTube Data API)

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/ai-saas-youtube-content.git
cd ai-saas-youtube-content
npm install
```

### Environment variables

Create a `.env.local` file in the project root:

```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
CLERK_ISSUE_URL=

# Convex
NEXT_PUBLIC_CONVEX_URL=
CONVEX_DEPLOYMENT=

# Schematic
NEXT_PUBLIC_SCHEMATIC_PUBLISHABLE_KEY=
SCHEMATIC_API_KEY=

# AI
CLAUD_API_KEY=
OPENAI_API_KEY=

# YouTube
YOUTUBE_API_KEY=
```

> **Note:** `CLAUD_API_KEY` and `CLERK_ISSUE_URL` match the variable names used in this codebase.

### Run locally

Start Convex and Next.js in separate terminals:

```bash
# Terminal 1 — Convex dev server
npx convex dev

# Terminal 2 — Next.js dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm start
```

---

## Key engineering decisions

**Cached transcripts reduce cost** — Transcripts are stored in Convex after the first fetch. Subsequent requests read from the database instead of re-calling YouTube, which lowers token usage and improves latency.

**Usage-based SaaS from the start** — Schematic entitlements gate features (transcription, image generation, video analysis, title generation) and track consumption per user, mirroring how real AI products monetize.

**Agent-first UX** — Instead of isolated buttons, the AI chat orchestrates tools in a multi-step flow (`maxSteps: 5`), giving users a natural interface while keeping business logic in typed server-side tools.

**Separation of concerns** — Server Actions handle side effects and third-party APIs; Convex owns persistence and real-time sync; the API route streams AI responses without blocking the UI.

---

## Skills highlighted for reviewers

- Designing and shipping a **monetized AI SaaS** with real billing integration
- Building **tool-calling AI agents** with streaming responses and structured outputs
- Integrating **multiple AI providers** (Anthropic + OpenAI) in one product
- Implementing **auth-protected, multi-tenant** data models with indexed Convex schemas
- Working with **file upload pipelines** (generate → download → store → serve)
- Creating **polished, responsive UI** with modern React patterns and design systems
- Wiring **feature flags and usage limits** into both UI and server logic

---

## Roadmap

- [ ] Shot-by-shot script generation for viral video recreation
- [ ] Team / organization workspaces
- [ ] Analytics dashboard for content performance insights
- [ ] Batch video analysis

---

## License

This project is available for portfolio and evaluation purposes. Contact the author for licensing or collaboration inquiries.

---

<p align="center">
  Built as a portfolio project demonstrating full-stack AI SaaS engineering.
</p>
