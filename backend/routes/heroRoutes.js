import express from 'express';
import { getHero, updateHero } from '../controllers/heroController.js';
import { protect } from '../middlewares/authMiddleware.js';
import upload from '../middlewares/uploadMiddleware.js';

const router = express.Router();

// Public route
router.get('/', getHero);

// Direct PUT fallback for single-document update
router.put('/', protect, upload.single('heroImage'), updateHero);

export default router;
