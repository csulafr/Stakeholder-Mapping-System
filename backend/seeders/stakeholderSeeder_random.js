// seeders/stakeholderSeeder_random.js
import mongoose from "mongoose";
import Stakeholder from "../models/stakeholderModel.js";
import Role from "../models/roleModel.js";
import StakeholderType from "../models/stakeholderTypeModel.js";
import EngagementFrequency from "../models/engagementFrequencyModel.js";
import EngagementStrategy from "../models/engagementStrategyModel.js";
import Location from "../models/locationModel.js";
import { getFocalPointsByStakeholderTypeName } from "../services/focalPointService.js";

const MONGO_URI = "mongodb://127.0.0.1:27017/stakeholderDB";
const TOTAL = 100000; // Bisa diubah ke 10000, 50000, atau 100000
const BATCH_SIZE = 100000; // Ukuran per pengiriman data ke DB

/* =========================
   RANDOM HELPERS
========================= */
const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomLevel = () => randomItem(["low", "medium", "high"]);
const randomBool = () => Math.random() < 0.5;

async function seedStakeholders() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");

    // Start Overall Timer
    console.time("Total Execution Time");

    // 1. Preload reference data (Cache)
    const [roles, types, frequencies, strategies, provinces] = await Promise.all([
      Role.find(),
      StakeholderType.find(),
      EngagementFrequency.find(),
      EngagementStrategy.find(),
      Location.find(),
    ]);

    // 2. Cache Focal Points agar tidak query di dalam loop (PENTING!)
    const focalPointMap = {};
    for (const type of types) {
      const fp = await getFocalPointsByStakeholderTypeName(type.name);
      focalPointMap[type.name] = fp ? fp._id : null;
    }

    // 3. Loop Generation & Batch Insertion
    let currentCount = 0;
    
    while (currentCount < TOTAL) {
      const batch = [];
      const remaining = TOTAL - currentCount;
      const sizeToProcess = Math.min(BATCH_SIZE, remaining);

      for (let i = 0; i < sizeToProcess; i++) {
        const type = randomItem(types);
        const globalIndex = currentCount + i + 1;

        batch.push({
          name: `Stakeholder ${globalIndex}`,
          role: randomItem(roles)._id,
          stakeholderType: type._id,
          engagementCategory: randomItem(["Primary", "Secondary", "Tertiary"]),
          location: {
            province: randomItem(provinces)._id
          },
          influence: randomLevel(),
          interest: randomLevel(),
          riskLevel: randomLevel(),
          opportunity: randomLevel(),
          benefit: randomLevel(),
          engagementFrequency: randomItem(frequencies)._id,
          engagementStrategy: randomItem(strategies)._id,
          focalPoints: focalPointMap[type.name],
          reengagementTriggers: {
            flags: {
              issueEscalation: randomBool(),
              projectMilestoneImpact: randomBool(),
              stakeholderRequest: randomBool(),
              regulatoryChangeAlert: randomBool(),
              mediaCoverageAlert: randomBool(),
              communityFeedbackReceived: randomBool()
            }
          },
          createdBy: "system",
          updatedBy: "system"
        });
      }

      // Insert per batch
      console.time(`Batch Insert ${currentCount + 1}-${currentCount + sizeToProcess}`);
      await Stakeholder.insertMany(batch);
      console.timeEnd(`Batch Insert ${currentCount + 1}-${currentCount + sizeToProcess}`);

      currentCount += sizeToProcess;
    }

    console.log(`Successfully seeded ${TOTAL} stakeholders`);
    console.timeEnd("Total Execution Time");
    
    // Beri waktu agar log muncul sebelum exit
    setTimeout(async () => {
        await mongoose.connection.close();
        process.exit(0);
    }, 100);

  } catch (err) {
    console.error("Seeding Error:", err);
    process.exit(1);
  }
}

seedStakeholders();