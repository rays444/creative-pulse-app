# Africa's Creative Pulse — Campaign Portfolio

A portfolio platform for the Africa's Creative Pulse campaign developed by Creative Pulse Advertising Agency for the Department of Creative Arts, Theatre, Film and Media Studies at Kenyatta University.

---

## What It Does

- Upload campaign videos, audio files, images, and documents
- Browse all uploaded media in a gallery (filtered by type)
- The lecturer can view, play, and download all campaign files
- About section covering the developer and the full team

---

## Deploying to Vercel (Step by Step)

### 1. Push to GitHub
Create a new GitHub repository and push this project to it.

### 2. Import to Vercel
- Go to [vercel.com](https://vercel.com)
- Click **Add New → Project**
- Import your GitHub repo
- Framework will be detected as **Next.js** automatically

### 3. Set Up Vercel Blob Storage
- In your Vercel project dashboard, go to **Storage**
- Click **Create → Blob Store**
- Name it (e.g. `creative-pulse-media`)
- Connect it to your project — Vercel will automatically add the `BLOB_READ_WRITE_TOKEN` environment variable

### 4. Deploy
- Click **Deploy** in Vercel
- Your app will be live at `your-project.vercel.app`

---

## Running Locally

```bash
npm install
cp .env.example .env.local
# Add your BLOB_READ_WRITE_TOKEN to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
app/
  page.tsx          → Gallery (home page)
  upload/page.tsx   → Upload page
  about/page.tsx    → About the developer
  api/
    upload/route.ts → Handles file uploads to Vercel Blob
    files/route.ts  → Lists all uploaded files
components/
  Navigation.tsx    → Top navigation bar
```

---

## Team

| Name | Role | Student ID |
|---|---|---|
| Ombati Orina | Account Manager & Developer | F109/8448/2025 |
| John Wainaina | Market Research Analyst | — |
| Samuel Maina | Media Planner | — |
| Evelyne Wanjiku | Finance & Budget Officer | F109S/21810/2025 |
| Evelyn Kanini | Copywriter & Content Strategist | — |

---

Built for **Africa's Creative Pulse** · Kenyatta University · 2026
