// src/models/User.js
import mongoose from 'mongoose';
const { Schema, model } = mongoose;

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    username: { type: String, required: true, unique: true }, // Make username required and unique
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['client', 'freelancer', 'admin'], default: 'freelancer' },
    address: {
      street: String,
      city: String,
      postalCode: String,
      country: String
    },
    phone: { type: String },
    status: { type: String, enum: ['Active', 'Inactive', 'VIP'], default: 'Inactive' }
  },
  { timestamps: true }
);

const User = model('User', userSchema);
export default User;
