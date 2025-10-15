import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import notesRouter from "./routes/notes";

dotenv.config();

const app = express();

// ✅ Enable CORS middleware
app.use(cors());
app.use(express.json());
app.use("/notes", notesRouter);

export default app;
