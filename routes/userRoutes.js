import express from 'express';
import {
  getUserProfile,
  updateUserStatus,
  getAllUsers,
  deleteUser
} from '../controllers/userController.js';
import { auth } from '../middlewares/auth.js';

const router = express.Router();

// GET /api/users/profile – Get the current user’s profile
router.get('/profile', auth, getUserProfile);

// PUT /api/users/:id – Update user status (admin action or self-update if needed)
router.put('/:id', auth, updateUserStatus);

// DELETE /api/users/:id – Delete a user account (admin action)
router.delete('/:id', auth, deleteUser);
// GET /api/users/:id – Retrieve a specific user by ID
router.get('/:id', getUserProfile);

// GET /api/users – Retrieve all users (admin view)
router.get('/', auth, getAllUsers);

export default router;
