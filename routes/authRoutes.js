import express from 'express';
import { login, register } from '../controllers/authController.js';

const router = express.Router();

// POST /api/auth/login – Log in a freelance platform user
router.post('/login', login);

// POST /api/auth/register – Register a new freelance platform user
router.post('/register', register);

export default router;
