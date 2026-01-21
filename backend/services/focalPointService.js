// services/focalPointService.js
import FocalPointMapping from "../models/focalPointMappingModel.js";
import StakeholderType from "../models/stakeholderTypeModel.js";

/**
 * Get focal point mapping by stakeholder type name
 * @param {string} stakeholderTypeName
 * @returns {Object|null}
 */
export const getFocalPointsByStakeholderTypeName = async (stakeholderTypeName) => {
  if (!stakeholderTypeName) return null;

  const stakeholderType = await StakeholderType.findOne({
    name: stakeholderTypeName,
  });

  if (!stakeholderType) return null;

  return await FocalPointMapping.findOne({
    stakeholderType: stakeholderType._id,
  }).populate("stakeholderType", "name");
};
