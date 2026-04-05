"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("fs/promises"));
const readline = __importStar(require("readline/promises"));
const process_1 = require("process");
const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
// Generate a single confirmation number
function generateConfirmationNumber(length = 10) {
    let result = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * CHARACTERS.length);
        result += CHARACTERS[randomIndex];
    }
    return result;
}
// Generate unique confirmation numbers
function generateUniqueNumbers(count) {
    const uniqueSet = new Set();
    while (uniqueSet.size < count) {
        uniqueSet.add(generateConfirmationNumber());
    }
    return Array.from(uniqueSet);
}
// Save to CSV file
async function saveToCSV(numbers, filename = "confirmation_numbers.csv") {
    const header = "ConfirmationNumber\n";
    const data = numbers.join("\n");
    await fs.writeFile(filename, header + data, "utf-8");
}
// Main async function
async function main() {
    const rl = readline.createInterface({ input: process_1.stdin, output: process_1.stdout });
    try {
        const answer = await rl.question("Enter number of confirmation numbers to generate: ");
        const count = parseInt(answer);
        if (isNaN(count) || count <= 0) {
            console.log("Enter a valid positive number.");
            return;
        }
        const numbers = generateUniqueNumbers(count);
        await saveToCSV(numbers);
        console.log(`${count} confirmation numbers saved to confirmation_numbers.csv`);
    }
    catch (error) {
        console.error("Error:", error);
    }
    finally {
        rl.close();
    }
}
// Run program
main();
