import mongoose from "mongoose";

const keyConcernSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    mitigationPlan: {
      type: String,
      required: true,
      trim: true,
    },
    objective: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

const KeyConcern = mongoose.model("KeyConcern", keyConcernSchema);
export default KeyConcern;
