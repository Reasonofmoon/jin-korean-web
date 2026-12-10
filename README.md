<a id="readme-top"></a>

<div align="center">

# 진 국어 연구소

**A responsive Korean-language academy homepage built as a single-page funnel.**

![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite 6](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS 3](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)

**English** · [한국어](README.ko.md)

</div>

---

## 📖 About

This is the homepage funnel for 진 국어 연구소, a Korean-language academy. A visitor reads about the method, takes a short self-check, picks a course, and fills in a consultation request, all on one page.

The consultation form is a **front-end demo**. It makes no server calls and stores nothing.

## ✨ Page Sections

`src/App.tsx` renders these sections in order.

| # | Section | File |
| --- | --- | --- |
| 1 | Navbar | [`src/components/Navbar.tsx`](src/components/Navbar.tsx) |
| 2 | Hero | [`src/components/HeroSection.tsx`](src/components/HeroSection.tsx) |
| 3 | Problem and method | [`src/components/ProblemAndMethod.tsx`](src/components/ProblemAndMethod.tsx) |
| 4 | Diagnostic funnel | [`src/components/DiagnosticFunnel.tsx`](src/components/DiagnosticFunnel.tsx) |
| 5 | Curriculum | [`src/components/CurriculumSection.tsx`](src/components/CurriculumSection.tsx) |
| 6 | Proof and FAQ | [`src/components/ProofAndFaq.tsx`](src/components/ProofAndFaq.tsx) |
| 7 | Consultation form | [`src/components/ConsultationForm.tsx`](src/components/ConsultationForm.tsx) |
| 8 | Footer | [`src/components/Footer.tsx`](src/components/Footer.tsx) |

## 🔄 How it works

1. The visitor answers a 30-second self-check with 4 questions: grade, weak area, symptom, and goal.
2. The answers fill in the grade and memo fields of the consultation form.
3. In the curriculum section, pressing the "‘course name’ 시간표 · 입학 상담 받기" button puts that course into the memo.
4. On submit, the form checks the input and shows a receipt code on screen. The code looks like `진-1234` and is made in the browser only. Nothing is sent anywhere.

The questions are defined in [`src/data/funnelData.ts`](src/data/funnelData.ts).

## 🚀 Quick Start

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check with `tsc -b`, then build with Vite |
| `npm run preview` | Serve the built output locally |

There are no test or lint scripts.

## 🔐 Environment variables

None are needed. The code reads no environment variables.

## ☁️ Deployment

[`vercel.json`](vercel.json) is included. It sets the Vite framework, the build command, the `dist` output folder, and a single-page rewrite.

## 🛡️ Security

Form data is not sent or stored. If you connect the form to a real backend, add server-side validation and handle personal data properly.

<details>
<summary>📁 Project structure (tracked files)</summary>

```text
.
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── vercel.json
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── tsconfig.tsbuildinfo
├── public/assets/        # logos, favicons, icon, OG banner
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── components/       # the 8 page sections
    └── data/
        └── funnelData.ts
```

</details>

<div align="center">

[⬆ Back to top](#readme-top)

</div>
