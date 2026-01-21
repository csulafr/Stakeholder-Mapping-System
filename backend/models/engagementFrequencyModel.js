import mongoose from "mongoose";

const engagementFrequencySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    }
  },
  {
    timestamps: true 
  }
);

const EngagementFrequency = mongoose.model(
  "EngagementFrequency",
  engagementFrequencySchema
);

export default EngagementFrequency;
