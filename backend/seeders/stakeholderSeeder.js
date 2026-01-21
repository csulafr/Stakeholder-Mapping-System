// import mongoose from "mongoose";
// import Stakeholder from "../models/stakeholderModel.js";
// import { calculateCompleteEngagementAnalysis } from "../services/engagementCalculationService.js";
// import { getFocalPointsForStakeholderType } from "../services/focalPointService.js"; // Pastikan path benar

// // Data stakeholder dengan assessment levels yang akan dihitung
// const stakeholderData = [
//   {
//     name: "H. Muzakkir Manaf",
//     role: "6890b0694c1c65996ac9edb7", // ObjectId yang valid dari Role collection
//     stakeholderType: "69410a2309984c9cd385012d", // ObjectId yang valid dari StakeholderType collection
//     stakeholderTypeName: "Government-Provincial Executive", // Untuk focal point lookup
//     engagementCategory: "Primary",
//     location: {
//       province: "688ee9b94c067a15c7ad44e3",
//       city: "Banda Aceh",
//       district: null, // District bisa null
//     },
//     contact: null,
//     // Assessment levels - sekarang field terpisah bukan nested object
//     influence: "high",
//     interest: "high",
//     riskLevel: "high",
//     opportunity: "high",
//     benefit: "high",
//     engagementRelevance: "high",
//     engagementFrequency: "688ef2a5161247ef590da35e",
//     engagementStrategy: "69410a5095df3ffcb8f1c0ed",
//     reengagementTriggers: {
//       flags: {
//         issueEscalation: false,
//         projectMilestoneImpact: false,
//         stakeholderRequest: false,
//         regulatoryChangeAlert: false,
//         mediaCoverageAlert: false,
//         communityFeedbackReceived: false,
//       },
//     },
//     createdBy: "system",
//     updatedBy: "system",
//   },
//   // Tambahan data stakeholder lainnya untuk testing
//   {
//     name: "Irjen Pol Achmad Kartiko",
//     role: "6890b0694c1c65996ac9eda9",
//     stakeholderType: "688ee3df4c067a15c7ad44d6",
//     stakeholderTypeName: "Government-Security Forces", // Ini harus cocok persis dengan nama di StakeholderType
//     engagementCategory: "Primary",
//     location: {
//       province: "6890236ff67da7ea4160a9a3",
//       city: "Banda Aceh",
//       district: null, // District bisa null
//     },
//     contact: null,
//     influence: "high",
//     interest: "high",
//     riskLevel: "high",
//     opportunity: "high",
//     benefit: "high",
//     engagementRelevance: "high",
//     engagementFrequency: "688ef2a5161247ef590da360",
//     engagementStrategy: "688f266f7fee5c73198bf6dd",
//     reengagementTriggers: {
//       flags: {
//         issueEscalation: true,
//         projectMilestoneImpact: false,
//         stakeholderRequest: false,
//         regulatoryChangeAlert: true,
//         mediaCoverageAlert: false,
//         communityFeedbackReceived: false,
//       },
//     },
//     createdBy: "system",
//     updatedBy: "system",
//   }
// ];

// const seedStakeholders = async () => {
//   try {
//     console.log("MongoDB Connected");

//     // Bersihkan data lama (opsional)
//     await Stakeholder.deleteMany();
//     console.log("Existing stakeholders deleted");

//     const processedStakeholders = [];

//     for (const stakeholderInfo of stakeholderData) {
//       // 1. Hitung engagement analysis menggunakan service
//       const assessmentLevels = {
//         influence: stakeholderInfo.influence,
//         interest: stakeholderInfo.interest,
//         riskLevel: stakeholderInfo.riskLevel,
//         opportunity: stakeholderInfo.opportunity,
//         benefit: stakeholderInfo.benefit,
//       };

//       const engagementAnalysis =
//         calculateCompleteEngagementAnalysis(assessmentLevels);

//       // 2. Dapatkan focal points berdasarkan stakeholder type
//       let focalPointMappingDocument = null; // Ganti nama variabel agar lebih jelas
//       try {
//         focalPointMappingDocument = await getFocalPointsForStakeholderType(
//           stakeholderInfo.stakeholderTypeName
//         );
//         // focalPointMappingDocument sekarang adalah dokumen Mongoose atau null
//       } catch (error) {
//         console.warn(
//           `Focal point service error for ${stakeholderInfo.stakeholderTypeName}:`,
//           error.message
//         );
//       }

//       // Tentukan focalPointId yang akan disimpan di dokumen Stakeholder
//       const focalPointIdToSave = focalPointMappingDocument ? focalPointMappingDocument._id : null;

//       // 3. Siapkan data stakeholder final sesuai schema baru
//       const processedStakeholder = {
//         name: stakeholderInfo.name,
//         role: stakeholderInfo.role,
//         stakeholderType: stakeholderInfo.stakeholderType,
//         engagementCategory: stakeholderInfo.engagementCategory,
//         location: stakeholderInfo.location,
//         contact: stakeholderInfo.contact,
//         // Assessment levels - sekarang field terpisah
//         influence: stakeholderInfo.influence,
//         interest: stakeholderInfo.interest,
//         riskLevel: stakeholderInfo.riskLevel,
//         opportunity: stakeholderInfo.opportunity,
//         benefit: stakeholderInfo.benefit,
//         // Hasil perhitungan dari service - akan di-set otomatis oleh pre-save middleware
//         // engagementPriority: engagementAnalysis.engagementPriority.result,
//         engagementRelevance: stakeholderInfo.engagementRelevance,
//         engagementFrequency: stakeholderInfo.engagementFrequency,
//         engagementStrategy: stakeholderInfo.engagementStrategy,
//         // Focal points - sekarang reference ke collection
//         focalPoints: focalPointIdToSave, // Gunakan ID yang benar di sini
//         // Re-engagement triggers - status dan reasons akan di-calculate otomatis
//         reengagementTriggers: {
//           flags: stakeholderInfo.reengagementTriggers.flags,
//           // status dan reasons akan di-set otomatis oleh method calculateReengagementTriggers
//         },
//         status: stakeholderInfo.status || "Approved", 
//         createdBy: stakeholderInfo.createdBy,
//         updatedBy: stakeholderInfo.updatedBy,
//       };

//       processedStakeholders.push(processedStakeholder);

//       console.log(`Processed stakeholder: ${stakeholderInfo.name}`);
//       console.log(
//         `- Assessment: I:${stakeholderInfo.influence} Int:${stakeholderInfo.interest} R:${stakeholderInfo.riskLevel} O:${stakeholderInfo.opportunity} B:${stakeholderInfo.benefit}`
//       );
//       console.log(
//         `- Engagement Priority (calculated): ${engagementAnalysis.engagementPriority.result}`
//       );
//       console.log(
//         `- Engagement Strategy: ${engagementAnalysis.engagementStrategy.result}`
//       );
//       console.log(
//         `- Engagement Intensity: ${engagementAnalysis.engagementIntensity.result}`
//       );
//       console.log(`- Focal Point ID (to save): ${focalPointIdToSave || "Not found"}`); // Log ID yang akan disimpan
//       console.log("---");
//     }

//     // 4. Insert ke database - pre-save middleware akan calculate otomatis
//     const savedStakeholders = [];
//     for (const stakeholderData of processedStakeholders) {
//       const stakeholder = new Stakeholder(stakeholderData);
//       const savedStakeholder = await stakeholder.save();
//       savedStakeholders.push(savedStakeholder);

//       console.log(`✓ Saved: ${stakeholder.name}`);
//       console.log(`  - Calculated Priority: ${stakeholder.engagementPriority}`);
//       console.log(
//         `  - Re-engagement Status: ${stakeholder.reengagementTriggers.status}`
//       );
//       console.log(
//         `  - Re-engagement Reasons: ${stakeholder.reengagementTriggers.reasons.substring(
//           0,
//           50
//         )}...`
//       );
//       console.log(`  - Saved Focal Point ID: ${savedStakeholder.focalPoints || "N/A"}`); // Konfirmasi ID yang tersimpan
//     }

//     console.log("\n✅ Stakeholders seeding completed successfully!");

//     // Log hasil akhir
//     console.log("\n=== SEEDING SUMMARY ===");
//     savedStakeholders.forEach((stakeholder, index) => {
//       console.log(`${index + 1}. ${stakeholder.name}`);
//       console.log(`   Priority: ${stakeholder.engagementPriority}`);
//       console.log(
//         `   Re-engagement: ${stakeholder.reengagementTriggers.status}`
//       );
//       console.log(`   Status: ${stakeholder.status}`);
//       console.log(`   Focal Points ID: ${stakeholder.focalPoints || "N/A"}`);
//     });

//     return savedStakeholders;
//   } catch (error) {
//     console.error("❌ Seeding error:", error);
//     throw error;
//   }
// };

// // Helper function untuk testing individual calculations
// const testCalculations = async () => {
//   try {
//     console.log("\n=== TESTING CALCULATIONS ===");

//     // Test engagement calculation
//     const testAssessment = {
//       influence: "high",
//       interest: "high",
//       riskLevel: "high",
//       opportunity: "high",
//       benefit: "high",
//     };

//     const result = calculateCompleteEngagementAnalysis(testAssessment);
//     console.log("Test Engagement Analysis:");
//     console.log("- Priority:", result.engagementPriority.result);
//     console.log("- Strategy:", result.engagementStrategy.result);
//     console.log("- Intensity:", result.engagementIntensity.result);

//     // Test re-engagement calculation
//     const testStakeholder = new Stakeholder({
//       name: "Test Stakeholder",
//       role: new mongoose.Types.ObjectId(),
//       stakeholderType: new mongoose.Types.ObjectId(),
//       engagementCategory: "Primary",
//       location: {
//         province: new mongoose.Types.ObjectId(),
//         city: null, // Bisa null
//         district: null, // Bisa null
//       },
//       influence: "high",
//       interest: "high",
//       riskLevel: "high",
//       opportunity: "high",
//       benefit: "high",
//       engagementRelevance: "high",
//       engagementFrequency: new mongoose.Types.ObjectId(),
//       engagementStrategy: new mongoose.Types.ObjectId(),
//       reengagementTriggers: {
//         flags: {
//           issueEscalation: true,
//           projectMilestoneImpact: true,
//           stakeholderRequest: false,
//           regulatoryChangeAlert: true,
//           mediaCoverageAlert: false,
//           communityFeedbackReceived: true,
//         },
//       },
//       createdBy: "test",
//       updatedBy: "test",
//     });

//     testStakeholder.calculateReengagementTriggers();
//     console.log("\nTest Re-engagement Analysis:");
//     console.log("- Status:", testStakeholder.reengagementTriggers.status);
//     console.log(
//       "- Reasons:",
//       testStakeholder.reengagementTriggers.reasons.substring(0, 80) + "..."
//     );
//   } catch (error) {
//     console.error("❌ Testing error:", error);
//   }
// };

// // Jalankan seeding
// const runSeeder = async () => {
//   try {
//     await mongoose.connect("mongodb://127.0.0.1:27017/stakeholderDB");
//     console.log("🔗 Connected to MongoDB");

//     // Run tests first
//     await testCalculations();

//     // Then run seeding
//     await seedStakeholders();

//     console.log("🎉 All operations completed successfully!");
//     process.exit(0);
//   } catch (err) {
//     console.error("❌ Error:", err);
//     process.exit(1);
//   }
// };

// runSeeder();

// // Export function jika ingin digunakan di tempat lain
// export { seedStakeholders, testCalculations };

// seeders/stakeholderSeeder.js
import mongoose from "mongoose";

import Stakeholder from "../models/stakeholderModel.js";
import Role from "../models/roleModel.js";
import StakeholderType from "../models/stakeholderTypeModel.js";
import EngagementFrequency from "../models/engagementFrequencyModel.js";
import EngagementStrategy from "../models/engagementStrategyModel.js";
import Location from "../models/locationModel.js";

import { getFocalPointsByStakeholderTypeName } from "../services/focalPointService.js";

const MONGO_URI = "mongodb://127.0.0.1:27017/stakeholderDB";

/* =========================
   DATA RAW
========================= */
const stakeholderData = [
  {
    name: "H. Muzakkir Manaf",
    roleName: "Governor of Aceh",
    stakeholderTypeName: "Government-Provincial Executive",
    engagementCategory: "Primary",

    location: {
      provinceName: "Aceh",
      cityName: "Banda Aceh"
    },

    influence: "high",
    interest: "high",
    riskLevel: "high",
    opportunity: "high",
    benefit: "high",

    engagementFrequencyName: "Monthly",
    engagementStrategyName: "Build and maintain social license to operate through continuous dialogue",

    reengagementTriggers: {
      flags: {
        issueEscalation: false,
        projectMilestoneImpact: false,
        stakeholderRequest: false,
        regulatoryChangeAlert: false,
        mediaCoverageAlert: false,
        communityFeedbackReceived: false
      }
    },

    createdBy: "system",
    updatedBy: "system"
  }
];

/* =========================
   SEEDER
========================= */
async function seedStakeholders() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB connected");

    for (const data of stakeholderData) {

      // 1️⃣ Role
      const role = await Role.findOne({ name: data.roleName });
      if (!role) throw new Error(`Role "${data.roleName}" not found`);

      // 2️⃣ Stakeholder Type
      const type = await StakeholderType.findOne({ name: data.stakeholderTypeName });
      if (!type) throw new Error(`StakeholderType "${data.stakeholderTypeName}" not found`);

      // 3️⃣ Engagement Frequency
      const frequency = await EngagementFrequency.findOne({ name: data.engagementFrequencyName });
      if (!frequency) throw new Error(`EngagementFrequency "${data.engagementFrequencyName}" not found`);

      // 4️⃣ Engagement Strategy
      const strategy = await EngagementStrategy.findOne({ name: data.engagementStrategyName });
      if (!strategy) throw new Error(`EngagementStrategy "${data.engagementStrategyName}" not found`);

      // 5️⃣ Location (Province)
      const province = await Location.findOne({ name: data.location.provinceName });
      if (!province) throw new Error(`Province "${data.location.provinceName}" not found`);

      // 6️⃣ Focal Point otomatis
      const focalPoint = await getFocalPointsByStakeholderTypeName(type.name);

      // 7️⃣ Insert Stakeholder
      await Stakeholder.create({
        name: data.name,
        role: role._id,
        stakeholderType: type._id,
        engagementCategory: data.engagementCategory,

        location: {
          province: province._id
        },

        influence: data.influence,
        interest: data.interest,
        riskLevel: data.riskLevel,
        opportunity: data.opportunity,
        benefit: data.benefit,

        engagementFrequency: frequency._id,
        engagementStrategy: strategy._id,

        focalPoints: focalPoint ? focalPoint._id : null,

        reengagementTriggers: data.reengagementTriggers,
        createdBy: data.createdBy,
        updatedBy: data.updatedBy
      });

      console.log(`✅ Stakeholder "${data.name}" inserted`);
    }

    process.exit(0);
  } catch (err) {
    console.error("❌ Seeder error:", err.message);
    process.exit(1);
  }
}

seedStakeholders();
