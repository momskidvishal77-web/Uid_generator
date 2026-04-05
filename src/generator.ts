const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export function generateConfirmationNumber(length: number = 10): string {
    let result = "";
    for (let i = 0; i < length; i++) {
        result += CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
    }
    return result;
}

export function generateUniqueNumbers(count: number): string[] {
    const set = new Set<string>();

    while (set.size < count) {
        set.add(generateConfirmationNumber());
    }

    return Array.from(set);
}