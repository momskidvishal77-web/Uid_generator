"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const generator_1 = require("./generator");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.post("/generate", (req, res) => {
    const { count } = req.body;
    if (!count || count <= 0) {
        return res.status(400).json({ error: "Invalid count" });
    }
    const numbers = (0, generator_1.generateUniqueNumbers)(count);
    res.json({ numbers });
});
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
