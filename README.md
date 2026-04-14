# 🐷 RollYaDice-Game

> A two-player browser-based dice game built with vanilla JavaScript — no frameworks, no dependencies.

---

## 📖 Overview

RollYaDice-Game is a two-player dice game where players take turns rolling a dice to accumulate points. The first player to reach the target score wins the round. The game features a win tracker, custom player names, and unlimited rounds.

---

## 🎮 How to Play

1. On your turn, click **🎲 Roll Dice** to roll.
2. The rolled number is added to your **current score**.
3. If you roll a **1**, your current score is lost and the turn passes to the other player.
4. Click **📥 Hold** to add your current score to your **total score** and pass the turn.
5. The first player to reach **100 points** wins the round.
6. The **loser** always starts the next round.

---

## ✨ Features

### ✏️ Custom Player Names
Click directly on the player name to edit it. Uses the HTML `contenteditable` attribute — no input fields needed. If left empty, the name resets to the default placeholder.

### 🥇 Win Tracker (Highscore)
Each player's total wins across rounds are tracked and displayed. The winner's highscore box is highlighted at the end of each round.

### 🆕 New Round vs. 🔄 Restart Game

| Action               | 🆕 New Round | 🔄 Restart Game |
|----------------------|:------------:|:---------------:|
| Scores reset         | ✅           | ✅              |
| Highscores reset     | ❌           | ✅              |
| Player names reset   | ❌           | ✅              |
| Loser starts next    | ✅           | ❌ (Player 1)   |

---

## 🗂️ File Structure

```
RollYaDice-game/
├── index.html        # Game layout & HTML structure
├── style.css         # Styling, transitions & animations
├── script.js         # Game logic & DOM manipulation
├── dice-1.png        # Dice images
├── dice-2.png
├── dice-3.png
├── dice-4.png
├── dice-5.png
└── dice-6.png
```

---

## 🛠️ Tech Stack

| Technology        | Purpose                              |
|-------------------|--------------------------------------|
| HTML5             | Game structure & layout              |
| CSS3              | Styling, animations & transitions    |
| JavaScript (ES6+) | Game logic, DOM manipulation, events |

---

## 🧠 Key JavaScript Concepts Used

- DOM manipulation with `querySelector`, `getElementById`, `querySelectorAll`
- Event listeners (`click`, `focus`, `blur`)
- `classList` methods: `add`, `remove`, `toggle`
- Template literals for dynamic element selection
- `contenteditable` for inline name editing
- `data-*` attributes for storing placeholder values
- Ternary operator for player switching logic

---

## 🚀 How to Run

No build tools or dependencies required. Simply open `index.html` in any modern browser:

```bash
open index.html
```

Or drag and drop the file into your browser window.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
