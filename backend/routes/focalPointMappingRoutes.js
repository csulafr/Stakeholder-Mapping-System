import express from "express";
import {
  getAllFocalPointMappings,
  getFocalPointByStakeholderType,
  createFocalPointMapping,
  updateFocalPointMapping,
  deleteFocalPointMapping,
} from "../controllers/focalPointMappingController.js";

const router = express.Router();

/**
 * GET all focal point mappings
 * GET /api/focal-points
 */
router.get("/", getAllFocalPointMappings);

/**
 * GET focal point by stakeholder type NAME
 * GET /api/focal-points/by-type/:stakeholderTypeName
 */
router.get(
  "/by-type/:stakeholderTypeName",
  getFocalPointByStakeholderType
);

/**
 * CREATE focal point mapping
 * POST /api/focal-points
 */
router.post("/", createFocalPointMapping);

/**
 * UPDATE focal point mapping
 * PUT /api/focal-points/:id
 */
router.put("/:id", updateFocalPointMapping);

/**
 * DELETE focal point mapping
 * DELETE /api/focal-points/:id
 */
router.delete("/:id", deleteFocalPointMapping);

export default router;
