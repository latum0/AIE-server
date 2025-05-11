// seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();
mongoose.connect(process.env.MONGO_URI);

async function seedUsers() {
  await User.deleteMany({});
  const user = new User({
    name: "Atif Ul Maruf",
    email: "atif@example.com",
    password: "password123",
    username: "@sync_lab",
    rating: 5.0,
    reviews: 59,
    location: "Bangladesh",
    bio: "Full-stack developer with React & Node.js",
    skills: ["Web Development", "Laravel", "React"]
  });

  await user.save();
  console.log("✅ Seeded user:", user.name);
  mongoose.disconnect();
}

seedUsers();