import mongoose from "mongoose";
import Location from "../models/locationModel.js";

const locations = [
  {
    name: "Aceh",
    cities: [
      { name: "Banda Aceh" },
      { name: "Lhokseumawe" },
      { name: "Langsa" }
    ]
  }
];

mongoose.connect("mongodb://127.0.0.1:27017/stakeholderDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(async () => {
  console.log("MongoDB Connected");

  await Location.deleteMany();
  await Location.insertMany(locations);

  console.log("Location seeding completed");
  process.exit();
})
.catch(err => {
  console.error("Seeding error:", err);
  process.exit(1);
});
