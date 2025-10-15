import { Router } from "express";
import {
  createNote,
  deleteNote,
  getNotes,
  searchNotes,
  updateNote,
} from "../controllers/notesController";

const router = Router();

router.get("/", getNotes);
router.get("/search", searchNotes);
router.post("/", createNote);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;
