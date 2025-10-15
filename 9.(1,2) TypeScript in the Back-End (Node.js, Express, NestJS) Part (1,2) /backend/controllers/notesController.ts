import { Request, Response } from "express";
import { Note } from "../models/Note";

export const getNotes = async (req: Request, res: Response) => {
  const notes = await Note.find();
  res.json(notes);
};

export const createNote = async (req: Request, res: Response) => {
  const { title, content } = req.body;
  const newNote = new Note({ title, content });
  await newNote.save();
  res.status(201).json(newNote);
};

export const searchNotes = async (req: Request, res: Response) => {
  const keyword = req.query.q?.toString().toLowerCase();
  if (!keyword) return res.json([]);

  const results = await Note.find({
    $or: [
      { title: { $regex: keyword, $options: "i" } },
      { content: { $regex: keyword, $options: "i" } },
    ],
  });

  res.json(results);
};

export const updateNote = async (req: Request, res: Response) => {
  const { id } = req.params;
  const updated = await Note.findByIdAndUpdate(id, req.body, { new: true });
  if (!updated) return res.status(404).json({ error: "Note not found" });
  res.json(updated);
};

export const deleteNote = async (req: Request, res: Response) => {
  const { id } = req.params;
  await Note.findByIdAndDelete(id);
  res.sendStatus(204);
};
