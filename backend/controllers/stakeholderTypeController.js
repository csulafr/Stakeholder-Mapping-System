import StakeholderType from "../models/stakeholderTypeModel.js";

/**
 * GET all stakeholder types
 */
export const getAllStakeholderTypes = async (req, res) => {
  try {
    const types = await StakeholderType.find().sort({ name: 1 });
    res.status(200).json(types);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET stakeholder type by ID
 */
export const getStakeholderTypeById = async (req, res) => {
  try {
    const type = await StakeholderType.findById(req.params.id);
    if (!type) {
      return res.status(404).json({ message: "Stakeholder type not found" });
    }
    res.status(200).json(type);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * CREATE stakeholder type
 */
export const createStakeholderType = async (req, res) => {
  try {
    const { name } = req.body;

    const existing = await StakeholderType.findOne({ name });
    if (existing) {
      return res
        .status(409)
        .json({ message: "Stakeholder type already exists" });
    }

    const type = await StakeholderType.create({ name });
    res.status(201).json(type);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * UPDATE stakeholder type
 */
export const updateStakeholderType = async (req, res) => {
  try {
    const updated = await StakeholderType.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Stakeholder type not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * DELETE stakeholder type
 */
export const deleteStakeholderType = async (req, res) => {
  try {
    const deleted = await StakeholderType.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Stakeholder type not found" });
    }

    res.status(200).json({ message: "Stakeholder type deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
