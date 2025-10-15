import axios from "axios";

/* 1️⃣ Type definition for Note */
export interface Note {
  _id?: string;
  title: string;
  content: string;
  createdAt?: string;
  updatedAt?: string;
}

/* 2️⃣ Base API URL (make sure it matches your backend port) */
const API_URL = "http://localhost:5000/notes";

/* 3️⃣ API functions */
export const getNotes = async (): Promise<Note[]> => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const searchNotes = async (query: string): Promise<Note[]> => {
  const res = await axios.get(`${API_URL}/search?q=${query}`);
  return res.data;
};

export const createNote = async (note: Omit<Note, "_id">): Promise<Note> => {
  const res = await axios.post(API_URL, note);
  return res.data;
};

export const updateNote = async (id: string, note: Partial<Note>): Promise<Note> => {
  const res = await axios.put(`${API_URL}/${id}`, note);
  return res.data;
};

export const deleteNote = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};
