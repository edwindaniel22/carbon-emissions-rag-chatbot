# IMPAICTA — ESG Compliance Copilot & Carbon Dashboard

An AI compliance copilot and carbon-emissions dashboard for Spanish and European public-sector and enterprise organizations. Built as an early product demo and shown to investors in late 2025.

**Live demo:** https://impaicta-carbon.vercel.app

## What it does
- **ESG compliance copilot ("Asistente IA").** A Spanish-first assistant that answers ESG and climate-regulation questions with structured guidance: the relevant obligation, a checklist of next steps, and citations to specific articles. It is grounded in a curated regulatory knowledge base covering Ley 7/2021 (Spain's Climate Change and Energy Transition Act), the EU Corporate Sustainability Reporting Directive (CSRD), the EU Taxonomy, and the GRI Standards, and it adapts to the user's context (municipality or enterprise, and location). When a rule is ambiguous it says so and recommends professional legal review.
- **Carbon dashboard.** Scope 1, 2 and 3 emissions analysis across categories relevant to Spanish organizations such as buildings, logistics, public works, waste management, water, public lighting and travel, with filtering, alerts and export.

## How the AI works
Requests run through a Supabase Edge Function (`esg-chat`) that calls Google Gemini 2.5 Flash via the Lovable AI Gateway, with the model key held server-side and never in the client. The assistant is grounded in the curated regulatory knowledge base above, maintained as a structured system prompt that directs the model to cite specific articles, answer in Spanish, return checklists, and flag legal uncertainty. Responses stream to the UI.

## Stack
- **Frontend:** Vite, React, TypeScript, shadcn/ui, Tailwind CSS
- **Backend:** Supabase (data and auth) with a Deno edge function for the chat endpoint
- **Model:** Google Gemini 2.5 Flash via the Lovable AI Gateway
- **Hosting:** Vercel

## Status
A working product prototype, built solo and demoed to investors in late 2025. Not a production service. The Supabase key in this repo is the public publishable (anon) key, protected by row-level security; the model key is held server-side in the edge function.
