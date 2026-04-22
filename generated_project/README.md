# Calculator Web App

**A simple, responsive web‑based calculator** built with vanilla HTML, CSS, and JavaScript. It supports basic arithmetic, keyboard shortcuts, and works on both desktop and mobile browsers.

---

## Tech Stack
- **HTML5** – Structure and accessibility attributes
- **CSS3** – Styling and responsive layout (grid based)
- **JavaScript (ES6)** – Core calculator logic, DOM interaction, and keyboard handling

---

## Features
- **Basic arithmetic** – addition, subtraction, multiplication, division
- **Clear & Delete** – Reset the calculator or delete the last digit
- **Decimal support** – Handles floating‑point numbers without multiple dots
- **Keyboard shortcuts**
  - `0‑9` – Enter numbers
  - `.` – Decimal point
  - `+ – * /` – Operators
  - `Enter` / `=` – Compute result
  - `Backspace` – Delete last character
  - `Escape` – Clear all
- **Responsive design** – Grid layout adapts to smaller screens (mobile‑friendly)
- **Accessibility** – ARIA live region for the display, meaningful `aria-label`s on buttons

---

## Setup
1. **Clone the repository**
   ```bash
   git clone https://github.com/your‑username/calculator-web-app.git
   cd calculator-web-app
   ```
2. **Open the app**
   - Simply open `index.html` in any modern browser.
   - *(Optional)* For a development server with live reload, you can use `live-server`:
     ```bash
     npm install -g live-server   # if you don't have it already
     live-server
     ```
     This will serve the project at `http://127.0.0.1:8080` and automatically refresh on changes.

---

## Usage
### Button Interaction
- **Numbers (0‑9)** – Click to append the digit to the current operand.
- **Decimal (`.`)** – Adds a decimal point (only one per operand).
- **Operators (`+ – * /`)** – Choose the operation; the current operand becomes the *previous* operand.
- **Equals (`=`)** – Calculates the result and displays it.
- **Clear (`C`)** – Resets the calculator to its initial state.
- **Delete (⌫)** – Removes the last character of the current operand.

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `0‑9` | Enter digit |
| `.` | Decimal point |
| `+ – * /` | Select operator |
| `Enter` or `=` | Compute result |
| `Backspace` | Delete last character |
| `Escape` | Clear all |

The display updates in real‑time, showing the current operand or `0` when empty.

---

## Responsive Design
The calculator uses CSS Grid with flexible column widths. On screens narrower than **600 px**, the button grid stacks appropriately, and the `0` button expands to fill two columns, ensuring comfortable tapping on mobile devices.

---

## Contributing
Contributions are welcome! Please fork the repository, create a feature branch, and submit a pull request. Make sure to follow the existing coding style and keep accessibility considerations in mind.

---

## License
[MIT License](LICENSE) – *(replace with your chosen license)*
