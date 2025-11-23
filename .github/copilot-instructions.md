# Copilot Instructions for AI Agents

## Project Overview
This is a simple JavaScript/HTML project for learning and experimenting with core JavaScript concepts. The project consists of two main files:
- `index.html`: The main HTML file, includes a `<script>` tag with `defer` to load the JavaScript after the DOM is parsed.
- `script.js`: Contains JavaScript code demonstrating variable scoping (`var`, `let`, `const`), equality comparisons, function declarations, and includes reflective comments in Swedish.

## Key Patterns & Conventions
- **Script Loading**: JavaScript is loaded via `<script defer src="script.js"></script>` in the `<head>`. This ensures scripts run after the DOM is ready.
- **Variable Scope**: The code demonstrates the difference between `var`, `let`, and `const` in block and global scope. See comments in `script.js` for examples and explanations.
- **Function Styles**: Examples of function declaration, function expression, and arrow function are provided. Use these as reference for adding new functions.
- **Reflection Comments**: The codebase includes reflective questions and answers (in Swedish) as block comments. These are for learning purposes and should be preserved when modifying code.

## Developer Workflow
- **No build step**: Open `index.html` directly in a browser to run and test the code. No bundler, transpiler, or server is required.
- **Debugging**: Use browser developer tools (Console, Sources) to inspect output and debug JavaScript.
- **No external dependencies**: The project is self-contained and does not use npm or external libraries.

## Project-Specific Guidance
- **Preserve educational comments**: Do not remove or overwrite the reflective comments, as they are part of the learning process.
- **Keep code simple and readable**: Favor clarity over cleverness, as the project is for educational purposes.
- **Add new examples**: When adding new code, follow the pattern of including a reflective comment block explaining the concept.

## Example File References
- `index.html`: Shows how to include scripts with `defer` and contains example content.
- `script.js`: Demonstrates variable scope, equality, and function styles, with detailed comments.

---
For more information on writing effective instructions for AI agents, see [https://aka.ms/vscode-instructions-docs](https://aka.ms/vscode-instructions-docs).
