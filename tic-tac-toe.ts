// We want to create a game of tic-tac-toe with two human players. You are required to construct the code to play it, and any related entities.
// You can assume there is a pre-defined magical `input` function which returns the user input. Therefore, you do not need to define this function, validate it, or anything else. Just consume it with the expectation that it will provide you the data in the structure you want.
// You can assume no GUI, and that the application state is kept internal.

import * as readline from "node:readline";

// --- async input() using readline --- just made it to test
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function input(): Promise<[number, number]> {
  return new Promise((resolve) => {
    rl.once("line", (line) => {
      const [r, c] = line.trim().split(/\s+/).map(Number);
      resolve([r, c] as [number, number]); // assume well-formed per the prompt
    });
  });
}


// Interview codingfrom here
type Player = "X" | "O";
type Cell = Player | null;

async function play() {


    const board: Cell[] = Array(9).fill(null); //1D board
    let current: Player = "X"; //Player X starts

    // All possible wins
    const WINS =[
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // cols
    [0,4,8],[2,4,6]          // diagonals
    ];

    const won = (p: Player) => WINS.some(line => line.every(i => board[i] === p));
    const draw = () => board.every(c => c !== null);
    const print = () => {
        const s = (i: number) => board[i] ?? "_";
        console.log(`${s(0)} ${s(1)} ${s(2)}\n${s(3)} ${s(4)} ${s(5)}\n${s(6)} ${s(7)} ${s(8)}`);
    };
  try {
    while (true) {
      print();
      console.log(`Player ${current}, enter move "row col" (0-2 0-2):`);
      const [r, c] = await input(); //Without await if theres no realinput() functiondeclared

      // Basic validation (keep it tiny)
      if (r < 0 || r > 2 || c < 0 || c > 2) {
        console.log("Out of bounds. Try again.");
        continue;
      }
      const i = r * 3 + c;
      if (board[i] !== null) {
        console.log("Taken. Try again.");
        continue;
      }

      board[i] = current;

      if (won(current)) {
        print();
        console.log(`Player ${current} wins!`);
        return;
      }

      if (draw()) {
        print();
        console.log("Draw!");
        return;
      }

      current = current === "X" ? "O" : "X";
    }
  } finally {
    rl.close(); // ensure we close stdin
  }
};

play();