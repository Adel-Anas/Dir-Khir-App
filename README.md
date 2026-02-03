# 🏛️ Dir-Khir — Community Mutual Aid Platform (Vibe Coding Project)

**Dir-Khir** is a modern web application prototype designed to coordinate local community aid initiatives (neighborhood cleanups, educational support, urgent donations, etc.).  
The project was built as a **Vibe Coding** experiment, demonstrating how a complete full-stack application can be delivered by **orchestrating AI tools** rather than writing every line of code manually.

This repository showcases both a **working product** and a **new development workflow** powered by AI.

---

## 🎯 Project Goals

- Build a functional full-stack prototype using modern web technologies
- Learn and apply **Vibe Coding** in a real-world scenario
- Use AI to:
  - understand and navigate an existing codebase
  - generate UI and backend logic
  - connect authentication, database, and application logic
- Deliver a prototype suitable for **live demonstration to investors**

---

## 🧠 Vibe Coding Approach

This project was developed using an AI-assisted workflow instead of traditional manual coding.

The developer’s role focused on:
- defining constraints and architecture
- writing high-quality prompts
- validating AI-generated code and decisions
- resolving issues step by step

### AI Tools & Responsibilities

- **Claude Opus**  
  → Code generation (pages, logic, integrations)

- **Claude Sonnet**  
  → Codebase analysis and architectural understanding

- **Gemini 3 Pro**  
  → High-level architecture comprehension and project summarization

- **ChatGPT-5**  
  → Prompt engineering, workflow planning, and technical guidance

- **v0**  
  → UI generation (Home page, Profile page)

- **Antigravity**  
  → Project exploration, architecture analysis, and AI-assisted reasoning

This multi-agent approach mirrors how modern teams can leverage specialized AI models collaboratively.

---

## 🧱 Tech Stack

### Frontend
- **Next.js 16** (App Router)
- **React**
- **Tailwind CSS**
- Server Components & Client Components

### Backend
- **Better Auth** — secure and modern authentication
- **Drizzle ORM** — type-safe database queries
- **PostgreSQL**
- **Supabase** — database and backend services

### Tooling
- **Bun** — JavaScript runtime and package manager

---

## 🗂️ Project Architecture

The project is based on a **Next.js 16 starter boilerplate** that includes:

- Preconfigured authentication (Better Auth)
- Drizzle ORM setup
- PostgreSQL connection via Supabase
- Server Actions for backend logic

Architecture principles:
- Clear separation of concerns
- App Router-based routing
- Scalable and maintainable folder structure
- AI-friendly codebase for fast iteration

---

## 🔐 Authentication Flow

- User authentication handled by **Better Auth**
- Users are persisted in the PostgreSQL database
- Profile page is linked to the authenticated session
- Protected routes require an active session

This setup validates that authentication, sessions, and database persistence are correctly connected.

---

## 🧪 Implemented Features

- Home page
- User profile page
- Authentication (login/session handling)
- PostgreSQL database connection
- User persistence via Drizzle ORM
- Foundation ready for:
  - posting community needs
  - volunteering participation
  - user dashboards and activity tracking

git clone <repository-url>
cd dir-khir
