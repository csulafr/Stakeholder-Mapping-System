import FocalPointMapping from "../models/focalPointMappingModel.js";
import StakeholderType from "../models/stakeholderTypeModel.js";
import {
  getFocalPointsByStakeholderTypeName,
} from "../services/focalPointService.js";

/**
 * GET /focal-points
 */
export const getAllFocalPointMappings = async (req, res) => {
  try {
    const data = await FocalPointMapping.find()
      .populate("stakeholderType", "name");

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch focal point mappings",
    });
  }
};

/**
 * GET /focal-points/:stakeholderTypeName
 */
export const getFocalPointByStakeholderType = async (req, res) => {
  try {
    const { stakeholderTypeName } = req.params;

    const mapping = await getFocalPointsByStakeholderTypeName(
      stakeholderTypeName
    );

    if (!mapping) {
      return res.status(404).json({
        message: "Focal point mapping not found",
      });
    }

    res.status(200).json(mapping);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch focal point mapping",
    });
  }
};

/**
 * POST /focal-points
 */
export const createFocalPointMapping = async (req, res) => {
  try {
    const {
      stakeholderType,
      recommendedFocalpoint,
      backupSupportFocalpoint,
    } = req.body;

    const stakeholderTypeDoc = await StakeholderType.findOne({
      name: stakeholderType,
    });

    if (!stakeholderTypeDoc) {
      return res.status(400).json({
        message: "Invalid stakeholder type",
      });
    }

    const created = await FocalPointMapping.create({
      stakeholderType: stakeholderTypeDoc._id,
      recommendedFocalpoint,
      backupSupportFocalpoint,
    });

    res.status(201).json(created);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Focal point mapping already exists",
      });
    }

    res.status(500).json({
      message: "Failed to create focal point mapping",
    });
  }
};

/**
 * PUT /focal-points/:id
 */
export const updateFocalPointMapping = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      stakeholderType,
      recommendedFocalpoint,
      backupSupportFocalpoint,
    } = req.body;

    const stakeholderTypeDoc = await StakeholderType.findOne({
      name: stakeholderType,
    });

    if (!stakeholderTypeDoc) {
      return res.status(400).json({
        message: "Invalid stakeholder type",
      });
    }

    const updated = await FocalPointMapping.findByIdAndUpdate(
      id,
      {
        stakeholderType: stakeholderTypeDoc._id,
        recommendedFocalpoint,
        backupSupportFocalpoint,
      },
      { new: true, runValidators: true }
    ).populate("stakeholderType", "name");

    if (!updated) {
      return res.status(404).json({
        message: "Focal point mapping not found",
      });
    }

    res.status(200).json(updated);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Focal point mapping already exists",
      });
    }

    res.status(500).json({
      message: "Failed to update focal point mapping",
    });
  }
};

/**
 * DELETE /focal-points/:id
 */
export const deleteFocalPointMapping = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await FocalPointMapping.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        message: "Focal point mapping not found",
      });
    }

    res.status(200).json({
      message: "Focal point mapping deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete focal point mapping",
    });
  }
};
