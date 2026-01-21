import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/userModel.js"; // sesuaikan path jika file berbeda

const users = [
  {name: "BPMA Admin", email: "bpma@gmail.com", password: "123456", role: "bpma" },
  {name: "Medco KKKS", email: "medco@gmail.com", password: "123456", role: "kkks" },
  {name: "Triangle KKKS", email: "triangle@gmail.com", password: "123456", role: "kkks" },
  {name: "Conrad KKKS", email: "conrad@gmail.com", password: "123456", role: "kkks" },
  {name: "Pema KKKS", email: "pema@gmail.com", password: "123456", role: "kkks" },
  {name: "Aceh Energy KKKS", email: "aceh.energy@gmail.com", password: "123456", role: "kkks" },
];

mongoose.connect("mongodb://127.0.0.1:27017/stakeholderDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log("MongoDB Connected");

  await User.deleteMany();
  console.log("Previous users removed");

  const hashedUsers = await Promise.all(users.map(async (user) => ({
    ...user,
    password: await bcrypt.hash(user.password, 10),
  })));

  await User.insertMany(hashedUsers);
  console.log("User seeding completed.");

  process.exit();
})
.catch((err) => {
  console.error("MongoDB connection error:", err);
  process.exit(1);
});
