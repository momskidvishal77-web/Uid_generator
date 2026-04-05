import * as fs from "fs/promises";
import * as readline from "readline/promises";
import { stdin as input, stdout as output } from "process";

const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

// Generate a single confirmation number
function generateConfirmationNumber(length: number = 10): string {
    let result = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * CHARACTERS.length);
        result += CHARACTERS[randomIndex];
    }
    return result;
}

// Generate unique confirmation numbers
function generateUniqueNumbers(count: number): string[] {
    const uniqueSet = new Set<string>();

    while (uniqueSet.size < count) {
        uniqueSet.add(generateConfirmationNumber());
    }

    return Array.from(uniqueSet);
}

// Save to CSV file
async function saveToCSV(numbers: string[], filename: string = "confirmation_numbers.csv") {
    const header = "ConfirmationNumber\n";
    const data = numbers.join("\n");
    await fs.writeFile(filename, header + data, "utf-8");
}

// Main async function
async function main() {
    const rl = readline.createInterface({ input, output });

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
    } catch (error) {
        console.error("Error:", error);
    } finally {
        rl.close();
    }
}

// Run program
main();