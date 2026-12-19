# LEVELUP — My Four-Year Career Roadmap OS

> *"Learn one skill. Build something real. Become employable. Specialize with purpose."*

**LEVELUP** is a complete personal career-management and career operating system for a second-year BTech Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning (AI/ML).

---

## Project scope and development

The main problem is scheduling. When a task moves, the planner needs to preserve dependencies, update dates and recalculate progress. The initial study plan and research milestones are editable planning records. A topic in the plan describes a learning goal, and a research milestone records planned work.

AI-assisted development included the React and TypeScript interface, Tailwind styling and Recharts views. The scheduling logic, data structures and JSON persistence can be reviewed separately from those interface tools.

## 🎯 Architecture & Design Highlights

1. **Strategic Single Focus**:
   - Strictly enforces the rule: **One Major Skill At A Time** (e.g. Python → Python Project → C++ → DSA I → DSA II → DSA III → OOP).
   - Prevents stacking multiple unrelated major skills simultaneously.
   - Immediate dashboard answers to:
     - *What is my current phase?*
     - *What is the one skill to focus on right now?*
     - *Which subtopic should I study today?*
     - *Why am I learning this skill?*
     - *What project unlocks after this course?*
     - *How close am I to placement readiness?*
     - *Am I maintaining a realistic balance between college and career?*

2. **College Academic Protection Mode**:
   - Tailored for the student's October 2026 Mid-Semester and November 2026 End-Semester exams.
   - Freezes non-essential career project deadlines safely without marking them overdue.
   - Highlights college examination subjects (`DSA in C`, `Discrete Math`, `Computer Organization`, `Probability & Statistics`).
   - Limits career work to light 20-30 min maintenance (e.g. Angela Yu Turtle graphics code retention).

3. **Dynamic Schedule Cascading**:
   - If mastery of any skill takes longer than expected, the schedule shift utility cascades subsequent milestones forward without creating panic or false completions.

4. **12 Comprehensive Navigation Sections**:
   - **Dashboard**: High-level command center with immediate answers, hero focus, readiness gauge, deadlines, and balance meter.
   - **Master Roadmap**: Complete breakdown across Phases 0 through 8 (from 2nd-year semester 3 through graduation and post-placement).
   - **Skill Tree**: Interactive dependency chains with curated syllabus checklists, prerequisites, and target projects.
   - **Weekly Planner**: 7-day study time budgeting with exam-protection mode balance.
   - **Daily Tracker**: Daily focus micro-task checklist, Pomodoro focus timer, and retrospective log.
   - **Projects**: 3 core software engineering projects + optional post-placement AI system with verification checklists. (Excludes Java and college job-matching/crop-disease papers as personal projects per rules).
   - **Placement Preparation**: DSA Pattern Tracker with interactive problem solved counters, Core CS revision cards (OS, DBMS, CN, OOP), and STAR behavioral pitch guide.
   - **Research Tracker**: Dedicated academic tracker for the student's Crop Disease Detection research paper with stages and advisor notes.
   - **Calendar**: Interactive calendar with exam highlights, genuine `.ics` export, and Google Calendar links.
   - **Analytics**: Real charts powered by Recharts (Placement Competency Radar, DSA Solved vs Target, Category weights, and Study time allocation).
   - **Notes & Revision**: Spaced repetition flashcards with mastery rating (1-5 stars) and tags.
   - **Settings**: Student profile customization, exam date adjustments, JSON backup export, and restore.

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18 or newer; tested on Node v25.8.0)
- npm (v9 or newer; tested on npm 11.11.0)

### 1. Navigate to Project Directory
```powershell
cd levelup-career-os
```

### 2. Install Dependencies
```powershell
npm install
```

### 3. Start the Local Development Server
```powershell
npm run dev
```
Use the local address printed by the development server.

### 4. Build for Production
```powershell
npm run build
```
Generates production-optimized static files in the `dist/` directory.

### 5. Preview Production Build
```powershell
npm run preview
```

---

## 🛠️ Tech Stack
- **Framework**: React 19 + TypeScript
- **Bundler & Tooling**: Vite
- **Styling**: Tailwind CSS with dark-first design palette
- **Icons**: Lucide React
- **Charts**: Recharts
- **Celebration**: Canvas Confetti
- **Storage**: Continuous local persistence (`localStorage`) with JSON export/import

---

## 🎨 Design System & Accessibility
- **Must-Have Placement Skills**: Emerald / Green (`#10b981`)
- **Useful Practical Dev Skills**: Amber (`#f59e0b`)
- **Optional AI/ML Specialization**: Violet / Purple (`#8b5cf6`)
- **Academic Exams & Neutral Tasks**: Slate (`#64748b`)
- **Warning & Overdue Indicators**: Rose / Red (`#ef4444`)
- Support for Dark and Light mode toggling.
