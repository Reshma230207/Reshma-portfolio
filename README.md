# Reshma T – Portfolio

A modern, interactive portfolio for **Reshma T** (B.Tech CSE – Artificial Intelligence & Data Analytics, **Sri Ramachandra Faculty of Engineering and Technology (SRET)**), built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Run Locally
```bash
npm install
npm run dev
```
Then open **http://localhost:8000**.

## Build for Production
```bash
npm run build
npm run preview
```
The production static bundle is generated in `dist/` and can be deployed directly to Vercel, Netlify, or GitHub Pages.

## Structure
- `src/data/portfolio.ts` – Verified academic, project, skills, experience, certification, and event data
- `src/components/HeroSection.tsx` & `NeuralCanvas.tsx` – Interactive neural backdrop, staggered typography, and integrated editorial portrait
- `src/components/AboutSection.tsx` – Editorial statement, animated metrics, SRET coursework, and bento cards
- `src/components/SkillsConstellation.tsx` – Interactive connected technology constellation map
- `src/components/ProjectsSection.tsx` & `ProjectArtwork.tsx` – Digital laboratory with custom visual illustrations and full-screen case study presentations
- `src/components/ExperienceSection.tsx` – Glowing expandable career timeline
- `src/components/CredentialsSection.tsx` – Curated certificates gallery (with enlargement modal), events, education, and resume preview
- `src/components/ContactSection.tsx` & `CommandPalette.tsx` – Contact workflow, IST clock, and `Ctrl K` / `Cmd K` quick navigation
- `public/assets/photo.jpeg`, `public/assets/resume.pdf` – Media and resume assets
