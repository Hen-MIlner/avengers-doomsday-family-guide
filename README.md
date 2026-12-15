# Avengers: Doomsday — Family Guide

A mobile-friendly, spoiler-conscious family guide with a Groq-powered Q&A assistant.

## Connect to Vercel later

1. Import this repository into Vercel.
2. Open **Project Settings → Environment Variables**.
3. Add `GROQ_API_KEY` for Production, Preview and Development.
4. Optional: add `GROQ_MODEL` to override the default model (`llama-3.3-70b-versatile`).
5. Deploy or redeploy.

The key is used only by `api/ask.js`. Never put it in browser code or a `NEXT_PUBLIC_` variable.

## Local development

Install the Vercel CLI and run `vercel dev`.

## Notes

- No user accounts or database are required.
- The guide distinguishes confirmed information from speculation.
- Unofficial fan-made project; not affiliated with Marvel.
