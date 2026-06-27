# The Odin Project - Etch-a-Sketch Solution

This is a clean, accessible, and interactive solution to the [Etch-a-Sketch project from The Odin Project](https://www.theodinproject.com/lessons/foundations-etch-a-sketch). The application is built using vanilla HTML5, CSS3 (using BEM naming convention), and dynamic JavaScript.

---

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

---

## Overview

### The challenge

Users should be able to:

- View a grid of square cells on a drawing board (defaulting to 16x16)
- Draw on the canvas using a click-and-drag mouse interaction to prevent accidental marks
- Toggle between multiple drawing modes:
  - **Pen Color:** Draw with a custom selected color picker swatch
  - **Random RGB:** Draw with a random rainbow color generated on every cell pass
  - **Shading Mode:** Increase opacity of cells progressively by 20% on each hover until solid black
  - **Eraser:** Reset individual cells back to the canvas background color
- Change the grid size dynamically (between 1x1 and 64x64) via an input prompt that validates user entries
- See the current grid size updated dynamically in the header next to the title
- Clear the entire drawing board instantly using the "Clear Grid" button
- Experience tactile 3D button clicks and animations on dashboard controls
- Navigate controls fully using the keyboard with custom-styled focus-visible indicators
- View a blocker modal on devices smaller than `1024px` (mobiles and tablets) warning them to switch to a laptop or desktop screen

---

## My process

### Built with

- Semantic HTML5 markup (utilizing `<header>`, `<main>`, `<section>`, `<footer>`, `<label>`, and `<input>`)
- CSS custom properties (variables for colors, borders, and spacing units)
- BEM (Block, Element, Modifier) naming architecture
- CSS Grid layout for page skeleton, controls panel, and canvas grid alignment
- Aspect-ratio controls (`inline-size` and `block-size` matching) to enforce a perfect canvas square
- WebKit Shadow DOM pseudo-elements (`::-webkit-color-swatch-wrapper`, `::-webkit-color-swatch`) to custom-style circular color pickers
- Keyboard focus indicators (`:focus-visible`) styled using `box-shadow` rings to follow rounded borders
- Mobile-First CSS layout structures that display a full-screen blocker modal on small viewports
- Vanilla JavaScript (DOM element query caching, click-and-drag state tracking, dynamic CSS grid styling, dataset management, and document fragments)

---

### What I learned

During this project, I learned to coordinate canvas-based layouts, custom browser shadow structures, and event-driven state logic:

1. **User-Agent Shadow DOM Styling:**
   I learned that native inputs like `<input type="color">` are made of hidden internal layout components. I learned how to style these shadow DOM nodes using vendor-prefixed pseudo-elements:
   ```css
   .sketch-controls__color-selector::-webkit-color-swatch {
       border: none;
       border-radius: 50%;
   }
   ```

2. **Active State Layout Stabilization (Margin Compensation):**
   I learned that reducing border thickness on `:active` button clicks alters the element's box height, causing sibling elements to shift. I resolved this layout shift by adding compensating margin-block-end values:
   ```css
   .sketch-controls__btn:active {
       border-block-end: var(--sketch-control-btn-active); /* 2px instead of 6px */
       transform: scale(1.1) translateY(4px);
       margin-block-end: 4px; /* Compenses for the lost 4px border */
   }
   ```

3. **High-Performance DOM Batching (`DocumentFragment`):**
   Appending elements inside loops causes the browser to trigger synchronous reflows (layout recalculations) repeatedly. I resolved this by batching cell creations inside a `DocumentFragment` in memory, and appending it to the DOM once:
   ```javascript
   for (let i = 0; i < size * size; i++) {
       const div = document.createElement("div");
       div.classList.add("grid-cell");
       fragment.append(div);
   }
   sketchCanvas.append(fragment); // Single reflow trigger
   ```

4. **Dynamic Dataset State Tracking:**
   I used the `dataset` API to store shading values (`data-opacity`) directly on the HTML nodes on the fly. This prevents global arrays or maps from cluttering memory, and allows me to clear or delete keys dynamically using the `delete` operator:
   ```javascript
   const progressiveDarkening = (cell) => {
       let currentOpacity = Number(cell.dataset.opacity) || 0;
       currentOpacity = Math.min(currentOpacity + 0.2, 1.0);
       cell.dataset.opacity = currentOpacity;
       return currentOpacity;
   };
   ```

5. **HTMLCollection Array Conversions:**
   I learned that `element.children` returns an array-like `HTMLCollection` which lacks modern array methods like `.forEach`. I used `Array.from()` to convert it to a true array for loop operations:
   ```javascript
   const gridCells = Array.from(sketchCanvas.children);
   gridCells.forEach((element) => {
       element.style.backgroundColor = "transparent";
       delete element.dataset.opacity;
   });
   ```

6. **Mobile-First CSS Blocker Modals:**
   I learned how to construct a viewport warning modal using a Mobile-First approach. By styling the modal to be visible by default (`display: flex`) and hiding it only inside media queries for screen sizes larger than `1024px`, I created a responsive blocker with zero JavaScript dependency:
   ```css
   .blocker-modal {
       position: fixed;
       inset: 0;
       display: flex;
   }
   @media (min-width: 1024px) {
       .blocker-modal {
           display: none;
       }
   }
   ```

---

### AI Collaboration

For this project, I collaborated with **Antigravity**, an AI coding assistant powered by **Google DeepMind's Gemini** model, acting as my technical mentor.

*   **How I used the tool:** We followed a strict "logic-first" mentorship model. Instead of code dumps, the AI guided me step-by-step, helping me write semantic markup, plan CSS architecture, and resolve DOM rendering lifecycle issues.

*   **Key Debugging & Brainstorming Achievements:**

    *   **The Prompt Null-Loop Trap:** Fixed the recursive function loop crash where clicking "Cancel" inside validation prompts caused Infinite prompts or `TypeError` crashes.
    *   **HTML & JS ID Mismatch:** Corrected spelling mismatches between button IDs in HTML and selectors in JS (`input-squares` vs `input-sqaures`).
    *   **Keyboard Navigation Focus:** Restored focus accessibility for keyboard navigators using `:focus-visible` and rounded `box-shadow` focus rings.
    *   **Loop Boundary Alignment:** Fixed the loop range start (`i = 0` vs `i = 1`) to ensure the grid count exactly matched the dimensions specified by the user.

---

## Author

- Vinayak Kamble
