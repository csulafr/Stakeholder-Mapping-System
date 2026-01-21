import mongoose from "mongoose";

const stakeholderTypeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
    }
  },
  {
    timestamps: true 
  }
);

const StakeholderType = mongoose.model(
  "StakeholderType",
  stakeholderTypeSchema
);

export default StakeholderType;
