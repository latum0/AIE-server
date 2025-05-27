import mongoose from 'mongoose';
const { Schema, model } = mongoose;

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['buyer', 'seller', 'admin'], default: 'seller' },
    address: {
      street: String,
      city: String,
      postalCode: String,
      country: String
    },
    phone: { type: String },
    status: { type: String, enum: ['Actif', 'Inactif', 'VIP'], default: 'Inactif' },
    image: { type: String, required: false, default: "https://static.vecteezy.com/system/resources/thumbnails/020/765/399/small/default-profile-account-unknown-icon-black-silhouette-free-vector.jpg" }
  },
  { timestamps: true }
);

const User = model('User', userSchema);
export default User;
