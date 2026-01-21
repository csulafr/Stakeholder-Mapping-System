import EngagementFrequency from "../models/engagementFrequencyModel.js";

// @desc    Create new engagement frequency
// @route   POST /api/engagement-frequencies
// @access  Private (admin)
export const createEngagementFrequency = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !description) {
      return res.status(400).json({
        message: "Name and description are required"
      });
    }

    const existing = await EngagementFrequency.findOne({ name });
    if (existing) {
      return res.status(409).json({
        message: "Engagement frequency already exists"
      });
    }

    const frequency = await EngagementFrequency.create({
      name,
      description
    });

    res.status(201).json(frequency);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all engagement frequencies
// @route   GET /api/engagement-frequencies
// @access  Public
export const getAllEngagementFrequencies = async (req, res) => {
  try {
    const frequencies = await EngagementFrequency.find().sort({ createdAt: 1 });
    res.status(200).json(frequencies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get engagement frequency by ID
// @route   GET /api/engagement-frequencies/:id
// @access  Public
export const getEngagementFrequencyById = async (req, res) => {
  try {
    const frequency = await EngagementFrequency.findById(req.params.id);

    if (!frequency) {
      return res.status(404).json({
        message: "Engagement frequency not found"
      });
    }

    res.status(200).json(frequency);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update engagement frequency
// @route   PUT /api/engagement-frequencies/:id
// @access  Private (admin)
export const updateEngagementFrequency = async (req, res) => {
  try {
    const { name, description } = req.body;

    const frequency = await EngagementFrequency.findById(req.params.id);
    if (!frequency) {
      return res.status(404).json({
        message: "Engagement frequency not found"
      });
    }

    if (name) frequency.name = name;
    if (description) frequency.description = description;

    const updatedFrequency = await frequency.save();
    res.status(200).json(updatedFrequency);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Engagement frequency name already exists"
      });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete engagement frequency
// @route   DELETE /api/engagement-frequencies/:id
// @access  Private (admin)
export const deleteEngagementFrequency = async (req, res) => {
  try {
    const frequency = await EngagementFrequency.findById(req.params.id);

    if (!frequency) {
      return res.status(404).json({
        message: "Engagement frequency not found"
      });
    }

    await frequency.deleteOne();
    res.status(200).json({
      message: "Engagement frequency deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
