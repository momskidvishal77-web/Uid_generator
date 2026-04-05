"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateConfirmationNumber = generateConfirmationNumber;
exports.generateUniqueNumbers = generateUniqueNumbers;
const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
function generateConfirmationNumber(length = 10) {
    let result = "";
    for (let i = 0; i < length; i++) {
        result += CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
    }
    return result;
}
function generateUniqueNumbers(count) {
    const set = new Set();
    while (set.size < count) {
        set.add(generateConfirmationNumber());
    }
    return Array.from(set);
}
