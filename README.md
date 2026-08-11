# Professional Portfolio + Resume

A modern, light, recruiter-friendly portfolio built with Next.js, TypeScript, and Tailwind CSS.  
The portfolio includes an ATS-friendly PDF resume generated from the same data source.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- `@react-pdf/renderer` for resume PDF

## Project Structure

- `src/data/profile.ts`: single source of truth for your personal content
- `src/components/*`: portfolio sections
- `src/resume/ResumeDocument.tsx`: PDF resume layout
- `scripts/generate-pdf.ts`: generates `public/resume.pdf`
- `.github/workflows/deploy.yml`: GitHub Pages deployment

## Local Development

1. Install Node.js 20+
2. Install dependencies:
   - `npm install`
3. Start dev server:
   - `npm run dev`

## Build

- `npm run build`

This runs PDF generation first, then static export build.

## GitHub Pages Deployment

1. Push repository to GitHub (branch: `main`)
2. GitHub Actions workflow deploys `out/` to `gh-pages`
3. In GitHub repository settings:
   - Pages source should be `gh-pages` branch
4. Your site URL will be:
   - `https://<github-username>.github.io/<repo-name>/`

## Personalization Checklist

Update `src/data/profile.ts` with:

- Name and title
- Contact info
- Skills
- Experience bullets
- Projects and links
- Education

Then rebuild to regenerate the PDF resume.
