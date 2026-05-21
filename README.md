# MindSprint Math - Framework Proof of Concept (PoC)

A React + Tailwind CSS academic demo of modern frontend engineering patterns: structured state management, client-side data persistence, and computational performance optimization via native React Hooks.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Objectives](#objectives)
- [Key Features](#key-features)
- [React Hooks Architecture](#react-hooks-architecture)
- [Project Structure](#project-structure)
- [Component Communication & Lifecycle](#component-communication--lifecycle)
- [Math Generation Engine](#math-generation-engine)
- [Installation & Local Execution](#installation--local-execution)
- [Evaluation Telemetry Dashboard](#evaluation-telemetry-dashboard)
- [Advantages of the Approach](#advantages-of-the-approach)
- [Future Improvements](#future-improvements)

---

## Project Overview

MindSprint Math is an interactive **Math Drill Generator** that dynamically computes arithmetic expressions across three difficulty tiers - Easy, Medium, and Hard. The engine strictly adheres to standard algebraic order of operations and incorporates real-time client-side validation.


---

## Objectives

- Demonstrate granular usage of primary React Hooks lifecycle mechanisms.
- Show efficient state synchronization across decoupled component layers.
- Abstract arithmetic generation into isolated state machines via Custom Hooks.
- Optimize rendering via explicit value and dependency caching (`useMemo`).
- Leverage `localStorage` to persist performance metrics across context resets.

---

## Key Features

| Feature | Description |
| :--- | :--- |
| **Dynamic Arithmetic Generation** | Algorithmic compilation of multi-token expression strings based on active difficulty parameters. |
| **Algebraic Precedence Validation** | Parsing engine that correctly respects operator hierarchy (× ÷ before + −). |
| **Multi-Tier Difficulty Controller** | Programmable configuration state regulating token counts and operator types. |
| **Persistence Layer Synchronization** | Transparent serialization of performance metrics to the browser's `localStorage`. |
| **Evaluation Telemetry Panel** | Live execution log showing active hook mutations - designed for evaluator visibility. |

---

## React Hooks Architecture

| Hook | Purpose | Implementation Detail |
| :--- | :--- | :--- |
| `useState` | Local component state synchronization | Encapsulates user inputs, evaluation matrices, active difficulty settings, and the generated expression token array. |
| `useEffect` | Lifecycle side-effect management | (1) Handles post-mount DOM input focus. (2) Monitors execution log mutations to serialize data to `localStorage`. |
| `useRef` | Imperative DOM node reference | Binds to the primary text input, re-allocating focus on form submission to prevent input dropout. |
| `useMemo` | Performance optimization via caching | Memoizes the lexical evaluation engine so typing does not trigger redundant algebraic operations - re-evaluates only when a new token string is generated. |
| **Custom Hook** `useMathQuiz()` | Business logic abstraction | Encapsulates all state machines and functional logic, decoupling core algorithms from view components. |

---

## Project Structure

```
set-tracker/
├── public/
├── src/
│   ├── hooks/
│   │   └── useMathQuiz.js       # Encapsulated state machines & operational algorithms
│   ├── App.jsx                  # Declarative UI view layout & presentation component
│   ├── index.css                # Tailwind CSS directive configuration layer
│   └── main.jsx                 # Application bootstrapping entry-point
├── index.html                   # Core DOM element mounting template
├── package.json                 # Dependency manifest and scripts
├── postcss.config.js            # PostCSS plugin configuration
└── tailwind.config.js           # Tailwind compile-time parameters
```

---

## Component Communication & Lifecycle

### State Abstraction via `useMathQuiz`

`App.jsx` does not handle data workflows directly inside the rendering loop. Instead, it consumes state tokens exposed by the custom hook. This mirrors production-ready micro-frontend patterns and cleanly isolates side effects from presentation.

### Computational Pipeline

1. **User Interaction** - Input shifts or form submissions dispatch actions into the state engine.
2. **Hook Logging** - The hook mutates `lastHookTriggered`, cascading the update to the telemetry panel.
3. **Optimized Recalculation** - The evaluation handler processes the expression token payload using `useMemo`-protected logic, blocking unnecessary re-renders.
4. **Serialization** - State changes on the execution history array trigger a `useEffect` interceptor that pipes clean JSON into `localStorage`.

---

## Math Generation Engine

The engine is configured programmatically based on the active difficulty setting:

| Difficulty | Tokens | Operators | Notes |
| :--- | :---: | :--- | :--- |
| **Easy** | 2 | `+`, `−` | Simple two-operand expressions. |
| **Medium** | 3 | `+`, `−`, `×`, `÷` | Adds multiplication and exact-integer division. |
| **Hard** | 3 – 6 (random) | All operators | Mixed-precedence expressions validated through an isolated lexical parser respecting full operator hierarchy. |

---

## Installation & Local Execution

### Prerequisites

- Node.js **v18.0.0** or higher
- npm

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/popabrenda/mindsprint-math-poc.git

# 2. Navigate to the project root
cd set-tracker

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open your browser at:

```
http://localhost:5173
```

---

## Evaluation Telemetry Dashboard

The application header includes a **Framework PoC Dashboard** designed for academic review. It functions as a runtime visualizer, logging and displaying the exact state setters or effect hooks triggered by each user interaction - giving evaluators full visibility into the reactive lifecycle of the framework.

---

## Advantages of the Approach

- **Granular Modularity** - Extracting algorithms to external hook layers improves unit-testability and maintainability.
- **Computational Efficiency** - Strategic caching via `useMemo` preserves resources and stabilizes the render loop.
- **Serverless Architecture** - Full client-side execution eliminates server latency during real-time evaluations.

---

## Future Improvements

- Integration of a persistent multi-user ranking database using cloud synchronization.
- Expansion of expression tokens to include parenthetical grouping and square roots.
- Implementation of automated unit testing suites to formally map custom hook state outputs.
