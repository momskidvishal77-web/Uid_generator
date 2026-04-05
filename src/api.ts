import express, { Request, Response } from "express";
import { generateUniqueNumbers } from "./generator";

const app = express();
app.use(express.json());

// ✅ 1. JSON Endpoint (same as before)
app.post("/generate", (req: Request, res: Response) => {
    const { count } = req.body;

    if (!count || count <= 0) {
        return res.status(400).json({ error: "Invalid count" });
    }

    const numbers = generateUniqueNumbers(count);

    res.json({ numbers });
});

// ✅ 2. CSV Download Endpoint (NEW)
app.post("/generate-csv", (req: Request, res: Response) => {
    const { count } = req.body;

    if (!count || count <= 0) {
        return res.status(400).json({ error: "Invalid count" });
    }

    const numbers = generateUniqueNumbers(count);

    // Create CSV content
    const csv = "ConfirmationNumber\n" + numbers.join("\n");

    // Set headers for file download
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=confirmation_numbers.csv");

    res.send(csv);
});

// ✅ Optional: root route (for testing in browser)
app.get("/", (req: Request, res: Response) => {
    res.send("UID Generator API is running 🚀");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});