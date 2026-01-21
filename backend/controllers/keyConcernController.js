// controllers/keyConcernController.js
import KeyConcern from "../models/keyConcernModel.js";

// GET all
export const getAllKeyConcerns = async (req, res) => {
  try {
    const data = await KeyConcern.find().sort({ createdAt: -1 });
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET by ID
export const getKeyConcernById = async (req, res) => {
  try {
    const data = await KeyConcern.findById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: "Key Concern not found" });
    }
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE
export const createKeyConcern = async (req, res) => {
  try {
    const created = await KeyConcern.create(req.body);
    res.status(201).json(created);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Key Concern already exists" });
    }
    res.status(400).json({ message: error.message });
  }
};

// UPDATE
export const updateKeyConcern = async (req, res) => {
  try {
    const updated = await KeyConcern.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: "Key Concern not found" });
    }
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE
export const deleteKeyConcern = async (req, res) => {
  try {
    const deleted = await KeyConcern.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Key Concern not found" });
    }
    res.status(200).json({ message: "Key Concern deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
