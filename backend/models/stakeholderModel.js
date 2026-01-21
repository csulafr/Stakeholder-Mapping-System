import mongoose from "mongoose";
import { calculateCompleteEngagementAnalysis } from "../services/engagementCalculationService.js";
import { calculateCompleteReengagementAnalysis } from "../services/reengagementCalculationService.js";

const stakeholderSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    role: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StakeholderRole",
      required: true
    },

    stakeholderType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StakeholderType",
      required: true
    },

    engagementCategory: {
      type: String,
      enum: ["Primary", "Secondary", "Tertiary"],
      required: true
    },

    location: {
      province: { type: mongoose.Schema.Types.ObjectId, ref: "Province" },
      city: { type: String },
      district: { type: String, default: null }
    },

    influence: String,
    interest: String,
    riskLevel: String,
    opportunity: String,
    benefit: String,

    engagementPriority: String,
    engagementIntensity: String,
    engagementStrategyResult: String,

    engagementRelevance: String,
    engagementFrequency: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "EngagementFrequency"
    },
    engagementStrategy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "EngagementStrategy"
    },

    focalPoints: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FocalPointMapping",
      default: null
    },

    reengagementTriggers: {
      flags: {
        issueEscalation: Boolean,
        projectMilestoneImpact: Boolean,
        stakeholderRequest: Boolean,
        regulatoryChangeAlert: Boolean,
        mediaCoverageAlert: Boolean,
        communityFeedbackReceived: Boolean
      },
      status: String,
      reasons: String
    },

    status: {
      type: String,
      enum: ["Draft", "Approved", "Rejected"],
      default: "Draft"
    },

    createdBy: String,
    updatedBy: String
  },
  { timestamps: true }
);

stakeholderSchema.pre("save", function (next) {
  // Engagement calculation
  const engagement = calculateCompleteEngagementAnalysis({
    influence: this.influence,
    interest: this.interest,
    riskLevel: this.riskLevel,
    opportunity: this.opportunity,
    benefit: this.benefit
  });

  this.engagementPriority = engagement.engagementPriority.result;
  this.engagementIntensity = engagement.engagementIntensity.result;
  this.engagementStrategyResult = engagement.engagementStrategy.result;

  // Re-engagement calculation
  if (this.reengagementTriggers?.flags) {
    const re = calculateCompleteReengagementAnalysis(
      this.reengagementTriggers.flags
    );
    this.reengagementTriggers.status = re.status;
    this.reengagementTriggers.reasons = re.reason;
  }

  next();
});

export default mongoose.model("Stakeholder", stakeholderSchema);
