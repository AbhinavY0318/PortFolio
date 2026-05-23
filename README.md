# Abhinav Portfolio

A premium developer portfolio built with React, TailwindCSS, Framer Motion, and EmailJS support.

## Features

- Dark theme with glassmorphism visuals
- Smooth page transitions and scroll animations
- Animated intro, progress bars, and floating effects
- Responsive layout for mobile, tablet, desktop
- Hero, About, Skills, Projects, Achievements, Timeline, Contact sections
- Email integration via EmailJS
- Downloadable resume from `public/resume.pdf`

## Tech Stack

- React 19
- TypeScript
- Vite
- TailwindCSS
- Framer Motion
- React Icons
- EmailJS

## Installation

1. Open a terminal in the project folder.
2. Install dependencies:

```bash
npm install
```

3. Copy `.env.example` to `.env` and fill in your EmailJS credentials:

```bash
copy .env.example .env
```

4. Run the development server:

```bash
npm run dev
```

5. Open the local URL shown in the terminal.

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## Deployment

This project is ready to deploy on Vercel.

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Set environment variables in Vercel dashboard:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
4. Deploy.

## Customization

- Replace placeholder project URLs in `src/components/Projects.tsx`.
- Add actual links in the hero social buttons.
- Replace `public/resume.pdf` with your final resume.

## Notes

- If EmailJS is not configured, the contact form will show a setup prompt.
- The `Download Resume` button references `public/resume.pdf`.
