<a id="readme-top"></a>

<div align="center">

# 진 국어 연구소

**한 페이지로 끝나는 반응형 국어 학원 홈페이지 퍼널입니다.**

![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite 6](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS 3](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)

[English](README.md) · **한국어**

</div>

---

## 📖 소개

진 국어 연구소의 홈페이지 퍼널입니다. 방문자는 한 페이지에서 학습법을 읽고, 짧은 자가진단을 하고, 과정을 고르고, 상담을 신청합니다.

상담 폼은 **프런트엔드 데모**입니다. 서버로 보내지 않고, 저장하지도 않습니다.

## ✨ 페이지 구성

`src/App.tsx`가 아래 순서로 섹션을 그립니다.

| # | 섹션 | 파일 |
| --- | --- | --- |
| 1 | 내비게이션 | [`src/components/Navbar.tsx`](src/components/Navbar.tsx) |
| 2 | 히어로 | [`src/components/HeroSection.tsx`](src/components/HeroSection.tsx) |
| 3 | 문제와 학습법 | [`src/components/ProblemAndMethod.tsx`](src/components/ProblemAndMethod.tsx) |
| 4 | 자가진단 퍼널 | [`src/components/DiagnosticFunnel.tsx`](src/components/DiagnosticFunnel.tsx) |
| 5 | 커리큘럼 | [`src/components/CurriculumSection.tsx`](src/components/CurriculumSection.tsx) |
| 6 | 후기와 FAQ | [`src/components/ProofAndFaq.tsx`](src/components/ProofAndFaq.tsx) |
| 7 | 상담 폼 | [`src/components/ConsultationForm.tsx`](src/components/ConsultationForm.tsx) |
| 8 | 푸터 | [`src/components/Footer.tsx`](src/components/Footer.tsx) |

## 🔄 동작 흐름

1. 방문자가 4문항짜리 30초 자가진단에 답합니다. 학년, 약한 영역, 증상, 목표를 묻습니다.
2. 답변이 상담 폼의 학년과 메모에 자동으로 들어갑니다.
3. 커리큘럼에서 "‘과정명’ 시간표 · 입학 상담 받기" 버튼을 누르면 메모에 그 과정이 들어갑니다.
4. 신청하면 입력값을 확인한 뒤 화면에 접수 코드를 보여 줍니다. 코드는 `진-1234` 모양이고, 브라우저 화면에서만 만듭니다. 어디로도 전송되지 않습니다.

문항은 [`src/data/funnelData.ts`](src/data/funnelData.ts)에 있습니다.

## 🚀 빠른 시작

```bash
npm install
npm run dev
```

| 명령어 | 하는 일 |
| --- | --- |
| `npm run dev` | Vite 개발 서버 실행 |
| `npm run build` | `tsc -b`로 타입 검사 후 Vite로 빌드 |
| `npm run preview` | 빌드 결과를 로컬에서 확인 |

테스트와 린트 스크립트는 없습니다.

## 🔐 환경 변수

필요 없습니다. 코드에서 환경 변수를 읽지 않습니다.

## ☁️ 배포

[`vercel.json`](vercel.json)이 들어 있습니다. Vite 프레임워크, 빌드 명령, 출력 폴더 `dist`, 단일 페이지용 rewrite가 설정돼 있습니다.

## 🛡️ 보안

폼 데이터는 전송하지도 저장하지도 않습니다. 폼을 실제 백엔드에 연결한다면 서버 쪽 검증을 넣고 개인정보를 제대로 다뤄야 합니다.

<details>
<summary>📁 프로젝트 구조 (추적 파일 기준)</summary>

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
├── public/assets/        # 로고, 파비콘, 아이콘, OG 배너
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── components/       # 페이지 섹션 8개
    └── data/
        └── funnelData.ts
```

</details>

<div align="center">

[⬆ 맨 위로](#readme-top)

</div>
