import mongoose from "mongoose";
import StakeholderType from "../models/stakeholderTypeModel.js";

const stakeholderTypes = [
  { name: "Academia & Education" },
  { name: "Civil Society and NGOs" },
  { name: "Community-Based Organizations (CBOs)" },
  { name: "Directly Affected People (DAPs)" },
  { name: "Donors and Multilateral Institutions" },
  { name: "Education and Training Institutions" },
  { name: "Environmental Bodies and Consultants" },
  { name: "Government-District/City Executive" },
  { name: "Government-District/City Legislative" },
  { name: "Government-Provincial Executive" },
  { name: "Government-Provincial Legislative" },
  { name: "Government-Security Forces" },
  { name: "Government-Subdistrict & Village" },
  { name: "Government-Upstream Regulatory" },
  { name: "Health and Social Services" },
  { name: "Investment and Licensing Agencies" },
  { name: "Legal and Advisory Services" },
  { name: "Local Communities" },
  { name: "Media and Communication" },
  { name: "Political Figures and Bodies" },
  { name: "Private Sector and Businesses" },
  { name: "Religious Courts and Judicial Bodies" },
  { name: "Religious Organizations and Leaders" },
  { name: "State-Owned Enterprises (BUMN/BUMD)" }
];

const seedStakeholderTypes = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/stakeholderDB");
    console.log("MongoDB connected");

    for (const type of stakeholderTypes) {
      await StakeholderType.updateOne(
        { name: type.name },
        { $setOnInsert: type },
        { upsert: true }
      );
    }

    console.log("Stakeholder types seeding completed");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedStakeholderTypes();
