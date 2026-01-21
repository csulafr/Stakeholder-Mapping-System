// controllers/engagementStrategyController.js
import EngagementStrategy from "../models/engagementStrategyModel.js";

export const getAllEngagementStrategies = async (req, res) => {
  try {
    const data = await EngagementStrategy.find().sort({ name: 1 });
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEngagementStrategyById = async (req, res) => {
  try {
    const data = await EngagementStrategy.findById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: "Strategy not found" });
    }
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createEngagementStrategy = async (req, res) => {
  try {
    const created = await EngagementStrategy.create(req.body);
    res.status(201).json(created);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Strategy already exists" });
    }
    res.status(400).json({ message: error.message });
  }
};

export const updateEngagementStrategy = async (req, res) => {
  try {
    const updated = await EngagementStrategy.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: "Strategy not found" });
    }
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteEngagementStrategy = async (req, res) => {
  try {
    const deleted = await EngagementStrategy.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Strategy not found" });
    }
    res.status(200).json({ message: "Strategy deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
