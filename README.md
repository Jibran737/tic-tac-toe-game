# 🎮 Tic-Tac-Toe

A classic Tic-Tac-Toe game built with **React** and styled with **Tailwind CSS v4** — featuring a modern dark UI, move history, and win/draw detection.

![Game Preview](./src/assets/hero.png)

## ✨ Features

- 🌑 Dark glassmorphism design
- 🎨 **X** in cyan · **O** in rose, with hover glow effects
- 🏆 Win & draw detection with color-coded status badge
- 📜 Full move history with time-travel (jump to any move)
- 🔄 New Game button to reset instantly
- ⚡ Built with Vite for fast development

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Jibran737/tic-tac-toe-game.git

# 2. Navigate into the project
cd tic-tac-toe-game

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 🛠️ Tech Stack

| Technology | Version |
|---|---|
| React | 19 |
| Vite | 8 |
| Tailwind CSS | 4 |

## 📁 Project Structure

```
src/
├── App.jsx       # Game logic & UI components
├── App.css       # Tailwind import
├── index.css     # Global styles
└── main.jsx      # React entry point
```

## 🎲 How to Play

1. Players take turns clicking squares — **X** goes first
2. First to get **3 in a row** (horizontal, vertical, or diagonal) wins
3. Use the **History** panel on the right to jump back to any previous move
4. Click **New Game** to start over

## 📄 License

MIT — feel free to use and modify.
