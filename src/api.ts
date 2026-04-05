import express from "express";
import { generateUniqueNumbers } from "./generator";

const app = express();
app.use(express.json());

app.post("/generate", (req, res) => {
    const { count } = req.body;

    if (!count || count <= 0) {
        return res.status(400).json({ error: "Invalid count" });
    }

    const numbers = generateUniqueNumbers(count);

    res.json({ numbers });
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
