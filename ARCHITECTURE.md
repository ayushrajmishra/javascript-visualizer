# JS Visualizer Architecture & Code Flow

Welcome to the JS Visualizer codebase! This document outlines how the application works, how state is managed, and how the visualizing logic flows.

## 📁 Directory Structure

```text
src/
├── components/
│   ├── ConsolePanel.jsx       # Displays simulated console.log output
│   ├── ExplanationBox.jsx     # Shows contextual text explanations per step
│   ├── MemoryPanel.jsx        # Visualizes variables in the global memory/scope
│   ├── Navbar.jsx             # Top navigation bar
│   └── PhaseIndicator.jsx     # Shows current JS execution phase (Creation/Execution)
├── data/
│   └── hoistingExamples.js    # Core Data: Holds the code examples + step definitions
├── pages/
│   ├── HomePage.jsx           # Landing page with the concepts grid
│   └── HoistingVisualizer.jsx # The main interactive visualizer interface
├── App.jsx                    # Root component, handles basic routing state
├── index.css                  # Design system: Variables, themes, glassmorphism, animations
└── main.jsx                   # React entry point
```

---

## 🔄 The Data-Driven Approach

The entire visualization is **data-driven**. Instead of parsing raw JavaScript strings and trying to accurately simulate a JavaScript engine on the fly (which is incredibly complex and prone to errors), we use **pre-defined execution step data**.

This means we manually define what the memory, console, and explanation should look like at *every* step of the execution.

### The Data Shape (`src/data/hoistingExamples.js`)
Each example is an object containing the raw `code` and an array of `steps`:

```javascript
{
  id: 'var-hoisting',
  title: 'var Hoisting',
  code: `console.log(greeting); var greeting = "Hello";`,
  steps: [
    {
      phase: 'creation',             // 'creation' or 'execution'
      highlightLine: 3,              // Which line to highlight in the editor
      memory: [                      // What variables exist right now?
        { name: 'greeting', value: 'undefined', ... }
      ],
      console: [],                   // What has been logged so far?
      explanation: {                 // Context text for the user
        title: 'Memory Allocation',
        text: 'Variables are hoisted...'
      }
    },
    // ... next step
  ]
}
```

---

## 🕹️ How It Works (Code Flow)

### 1. Root & Routing (`App.jsx`)
The `App` component holds a simple `currentPage` state (`'home'` or `'hoisting'`).
When you click "Start with Hoisting" on the `HomePage`, `currentPage` updates to `'hoisting'`, and the `HoistingVisualizer` component mounts.

### 2. The Visualizer Layout (`HoistingVisualizer.jsx`)
This is the core engine of the UI. It splits the screen into two halves:
* **Left Side:** The CodeMirror code editor. It displays the code string from `example.code`. (Read-only mode).
* **Right Side:** The Visualization panel. This renders several smaller components (`PhaseIndicator`, `MemoryPanel`, `ConsolePanel`, `ExplanationBox`).

### 3. State Management in the Visualizer
The `HoistingVisualizer` tracks:
* `selectedExample` (index): Which example tab is currently active (e.g., "var Hoisting" vs "let/const TDZ").
* `currentStep` (index): An integer tracking how far along in the execution we are.
* `isPlaying` (boolean): Whether auto-play is currently running.

### 4. The Render Loop (The Magic)
As the user clicks "Step Forward" or "Play":
1. The `currentStep` integer increases (e.g., from `0` to `1`).
2. React re-renders `HoistingVisualizer`.
3. We extract the exact data for that step: `const step = example.steps[currentStep]`.
4. We pass specific pieces of that `step` object down as props to the visualization components:
   * We pass `step.memory` directly to `<MemoryPanel />`.
   * We pass `step.console` directly to `<ConsolePanel />`.
   * We pass `step.explanation` directly to `<ExplanationBox />`.
   * *In the editor*, the `highlightLine` is used to inject custom CSS classes into CodeMirror.

Because the data contains everything needed for that specific moment in time, the UI instantly snaps to represent the *exact state of the JavaScript engine* at that exact moment.

### 5. Auto-Play (`useEffect` in `HoistingVisualizer`)
When the user clicks "Play", `isPlaying` becomes `true`.
A `useEffect` hook sets up a `setInterval`. Every `X` milliseconds (based on the user's selected speed), the interval callback automatically calls `setCurrentStep(prev => prev + 1)`. 
This triggers the render loop described above automatically, creating fluid, animated playback!

---

## 🎨 Styling & Animations
All styling is done in `index.css` using Vanilla CSS.
We rely heavily on CSS Variables (`:root`) to maintain the dark theme color palette. 

**Animations** are achieved by binding CSS `@keyframes` to component mounts. For example, when a new variable appears in the `MemoryPanel` or a new log appears in the `ConsolePanel`, CSS handles sliding/fading it into view smoothly.

## 🚀 Adding New Concepts (e.g., Closures)
To add a new topic (like Closures):
1. Create a `closuresExamples.js` data file, mirroring the shape of `hoistingExamples.js`.
2. Update `HomePage.jsx` to make the "Closures" card clickable.
3. Add a `ClosuresVisualizer.jsx` page (you can largely duplicate `HoistingVisualizer` and tweak it to show execution contexts/call stacks instead of just global memory).
4. Update `App.jsx` routing to show the new page.
