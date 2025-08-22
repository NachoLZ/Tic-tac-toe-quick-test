# Tic-Tac-Toe (TypeScript, Console)

A **minimal Tic-Tac-Toe game** built in TypeScript for **coding interview practice**.
The challenge was designed as a **25-minute test**, where the main focus is on:

- **Representing game state**
- **Handling turns**
- **Checking win/draw conditions**

⚠️ The `input()` function is implemented with Node’s `readline` **only so the program can run locally**.
In the interview setting, `input()` was assumed to be magically provided.

---

## 📋 **Test Instructions**

```ts
// We want to create a game of tic-tac-toe with two human players.
// You are required to construct the code to play it, and any related entities.
// You can assume there is a pre-defined magical `input` function which returns the user input.
// Therefore, you do not need to define this function, validate it, or anything else.
// Just consume it with the expectation that it will provide you the data in the structure you want.
// You can assume no GUI, and that the application state is kept internal.
```

---

## 🎮 **How to Play**

1. The board starts empty:

   ```
   _ _ _
   _ _ _
   _ _ _
   ```

2. **Player X starts.** On each turn, enter a move as `row col` (both 0–2).
   - Example: typing `1 2` means **row 1, column 2**.

3. The game ends when:
   - A player completes **3 in a row, column, or diagonal** → 🎉 win
   - All spaces are filled → 🤝 draw

---

## ⚙️ **Installation & Running**

1. **Clone or download the file**
   Save the game as `tic-tac-toe.ts`.

2. **Install TypeScript & ts-node**
   Make sure you have Node.js installed, then run:

   ```bash
   npm install -g typescript ts-node
   ```

3. **Run the game**

   ```bash
   ts-node tic-tac-toe.ts
   ```

---

## 📝 **Notes**

- This is **interview-style code**, intentionally kept short and to the point.
- The focus is on **logic first** (board state, win/draw checks, turns).
- Formatting/printing is **minimal**.
- The `input()` function with `readline` is **only added to make it runnable outside the interview**.

---

## 📂 **Project Structure**

```
.
├── tic-tac-toe.ts   # Main game file with input() implemented
└── README.md        # Instructions + test description
```
