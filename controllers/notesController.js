import note from "../models/notes.js";

export const getAllNotes = async (req, res) => {
  try {
    const notes = await note.find();
    res.status(200).json(notes);
    return true;
  } catch (error) {
    console.log(`Error while getting notes: ${error}`);
    res
      .status(500)
      .json({ message: "Error while getting notes", error: error.message });
  }
};

export const getNoteById = async (req, res) => {
  try {
    const { id } = req.params;
    const noteById = await note.findById(id);
    if (!noteById) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json(noteById);
  } catch (error) {
    console.log(`Error while getting note by ID: ${error}`);
    res.status(500).json({
      message: "Error while getting note by ID",
      error: error.message,
    });
  }
};

export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const newNote = new note({ title, content });
    const savedNote = await newNote.save();
    res.status(201).json(savedNote);
  } catch (error) {
    console.log(`Error while creating note: ${error}`);
    res
      .status(500)
      .json({ message: "Error while creating note", error: error.message });
  }
};

export const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const updatedNote = await note.findByIdAndUpdate(id, { title, content });
    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json(updatedNote);
  } catch (error) {
    console.log(`Error while updating note: ${error}`);
    res
      .status(500)
      .json({ message: "Error while updating note", error: error.message });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedNote = await note.findByIdAndDelete(id);
    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
    console.log(`Error while deleting note: ${error}`);
    res
      .status(500)
      .json({ message: "Error while deleting note", error: error.message });
  }
};
