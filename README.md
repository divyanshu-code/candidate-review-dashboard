# Candidate Review Dashboard

A modern, high-performance web application designed for engineering hiring teams to efficiently evaluate, rank, and compare software engineering candidates. 

Built with an emphasis on a premium, frosted-glassmorphism UI and real-time reactive state.

## 🚀 Features

- **Live Priority Scoring Engine**: Automatically re-calculates candidate priority (P0 to P3 bands) in real-time as you tweak their evaluation scores (Assignment, Video, ATS, GitHub, Communication).
- **Advanced Filtering & Sorting**: Instantly filter the candidate roster by name, specific score thresholds, or review status, with debounced search functionality.
- **Side-by-Side Comparison**: Select up to 3 candidates to compare their metrics side-by-side in a responsive, full-screen comparison modal. Highlights top performers in each category automatically.
- **Off-Canvas Evaluation Drawer**: Slide-in panel for deep-dive evaluations with interactive sliders that instantly dispatch state updates.
- **Premium Aesthetics**: Built with an elegant, enterprise-grade UI featuring frosted glassmorphism (`backdrop-blur`), subtle mesh gradients, and buttery-smooth layout transitions.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) (Global normalized state)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)

## 📂 Project Structure

```text
/candidate-review-dashboard
├── app/
│   ├── globals.css          # Core Tailwind imports & custom variables
│   ├── layout.js            # HTML skeleton and Redux Provider wrapper
│   └── page.js              # Root dashboard assembly
├── components/
│   ├── common/
│   │   └── PriorityBadge.jsx         # Shared animated pill badge for P0-P3
│   ├── dashboard/
│   │   └── SummaryPanel.jsx          # Top-level dynamic metric cards
│   ├── candidates/
│   │   ├── CandidateListPanel.jsx    # Filters, search, sorting & roster layout
│   │   ├── CandidateCard.jsx         # Individual candidate row/card
│   │   └── CandidateDetailPanel.jsx  # Slide-in evaluation drawer
│   ├── comparison/
│   │   └── ComparisonMode.jsx        # Floating action button + Side-by-side modal
│   └── evaluation/
│       ├── AssignmentEvaluationPanel.jsx 
│       └── VideoEvaluationPanel.jsx      
├── data/
│   └── candidates.json      # Mocked candidate dataset
├── lib/
│   └── constants.js         # Unified thresholds and metadata
├── redux/
│   ├── store.js             # Unified store composition
│   └── slices/              # Complex mutation and UI state logic
└── utils/
    └── priorityEngine.js    # Pure function calculating unified P0-P3 weighting
```

## 🏁 Getting Started

First, install the dependencies:

```bash
npm install
# or
yarn install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. All mock candidate data is loaded locally from `/data/candidates.json`.

## 🧠 Architecture Notes

This application relies on a **"Source of Truth" model** in Redux. 
`candidatesSlice.js` manages the core dataset. Whenever an evaluation score is updated via a component dispatcher, the slice synchronously re-runs the `priorityEngine.js` calculation to ensure the candidate's Priority Score and Level are always perfectly synced across the dashboard without the need for scattered `useEffect` hooks or stale state bugs.
