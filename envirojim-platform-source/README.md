# EnviroJim Platform v2.0

The centralized industrial platform for **EnviroJim**, designed to manage machine diagnostics, parts workflows, and service provider interventions.

## 🚀 production-grade Architecture
Built on **Next.js 14**, **PostgreSQL**, and **TypeScript**.

### Key Modules
*   **Secure Auth (RBAC)**: Strict isolation between `SUPER_ADMIN`, `CLIENT`, and `SERVICE_PROVIDER`.
*   **Machine Manager**: Complete asset tracking with 15+ technical fields (Engine, Shaft, Location).
*   **Voice Diagnosis**: Recursive decision tree engine (`/dashboard/diagnosis`) with voice-controlled Graph Traversal.
*   **Parts Workflow**: The "Red/Green Dot" visualizer tracking the 10-step lifecycle from Draft to Invoice.
*   **Predictive Maintenance**: Automated analysis of machine hours vs. schedules.

## 🛠️ Stack & Technologies
*   **Framework**: Next.js 14 (App Router, Server Actions)
*   **Language**: TypeScript (Strict Mode)
*   **Database**: PostgreSQL
*   **Styling**: TailwindCSS (Glassmorphism Design System)
*   **Validation**: Zod
*   **AI**: Google Gemini (PDF OCR & Voice Intent)

## 📦 Deployment (Vercel)
1.  Push to GitHub.
2.  Import to Vercel.
3.  Set Environment Variables:
    *   `POSTGRES_URL`: Connection string to your DB (e.g. Supabase).
    *   `GEMINI_API_KEY`: Google AI Key.

## 🔒 Security
*   **Middleware**: Protected Routes (`/dashboard`).
*   **RBAC**: Server-side permission checks on every Action.
*   **Sanitization**: Zod schema validation on all inputs.
