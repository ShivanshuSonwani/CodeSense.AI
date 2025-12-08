import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import { reviewCode } from "./src/services/genAI.service.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
	cors({
		origin: process.env.FRONTEND_URL,
	})
);

app.get("/", (req, res) => {
	res.status(200).json({ success: true });
});

app.post("/api/review", async (req, res) => {
	try {
		const { code } = req.body;

		if (!code) {
			return res.status(400).json({ error: "code is required" });
		}

		const result = await reviewCode(code);

		if (!result.success) {
			console.error("Review failed:", result.error);
			return res.status(500).json({ error: "Review generation failed" });
		}

		res.json({ review: result.review });
	} catch (error) {
		console.error("Review endpoint error:", error);
		res.status(500).json({ error: "Internal server error" });
	}
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
	console.log(`Server started and listening on port ${PORT}`);
});
