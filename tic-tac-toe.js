"use strict";
// We want to create a game of tic-tac-toe with two human players. You are required to construct the code to play it, and any related entities.
// You can assume there is a pre-defined magical `input` function which returns the user input. Therefore, you do not need to define this function, validate it, or anything else. Just consume it with the expectation that it will provide you the data in the structure you want.
// You can assume no GUI, and that the application state is kept internal.
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("node:readline");
// --- async input() using readline --- just made it to test
var rl = readline.createInterface({ input: process.stdin, output: process.stdout });
function input() {
    return new Promise(function (resolve) {
        rl.once("line", function (line) {
            var _a = line.trim().split(/\s+/).map(Number), r = _a[0], c = _a[1];
            resolve([r, c]); // assume well-formed per the prompt
        });
    });
}
function play() {
    return __awaiter(this, void 0, void 0, function () {
        var board, current, WINS, won, draw, print, _a, r, c, i;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    board = Array(9).fill(null);
                    current = "X";
                    WINS = [
                        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
                        [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
                        [0, 4, 8], [2, 4, 6] // diagonals
                    ];
                    won = function (p) { return WINS.some(function (line) { return line.every(function (i) { return board[i] === p; }); }); };
                    draw = function () { return board.every(function (c) { return c !== null; }); };
                    print = function () {
                        var s = function (i) { var _a; return (_a = board[i]) !== null && _a !== void 0 ? _a : "_"; };
                        console.log("".concat(s(0), " ").concat(s(1), " ").concat(s(2), "\n").concat(s(3), " ").concat(s(4), " ").concat(s(5), "\n").concat(s(6), " ").concat(s(7), " ").concat(s(8)));
                    };
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, , 5, 6]);
                    _b.label = 2;
                case 2:
                    if (!true) return [3 /*break*/, 4];
                    print();
                    console.log("Player ".concat(current, ", enter move \"row col\" (0-2 0-2):"));
                    return [4 /*yield*/, input()];
                case 3:
                    _a = _b.sent(), r = _a[0], c = _a[1];
                    // Basic validation (keep it tiny)
                    if (r < 0 || r > 2 || c < 0 || c > 2) {
                        console.log("Out of bounds. Try again.");
                        return [3 /*break*/, 2];
                    }
                    i = r * 3 + c;
                    if (board[i] !== null) {
                        console.log("Taken. Try again.");
                        return [3 /*break*/, 2];
                    }
                    board[i] = current;
                    if (won(current)) {
                        print();
                        console.log("Player ".concat(current, " wins!"));
                        return [2 /*return*/];
                    }
                    if (draw()) {
                        print();
                        console.log("Draw!");
                        return [2 /*return*/];
                    }
                    current = current === "X" ? "O" : "X";
                    return [3 /*break*/, 2];
                case 4: return [3 /*break*/, 6];
                case 5:
                    rl.close(); // ensure we close stdin
                    return [7 /*endfinally*/];
                case 6: return [2 /*return*/];
            }
        });
    });
}
;
play();
