import express from 'express';
import { getAbout, upsertAbout } from '../controllers/aboutController.js';
import { protect } from '../middlewares/authMiddleware.js';
import upload from '../middlewares/uploadMiddleware.js';

const router = express.Router();

router.get('/', getAbout);
router.put('/', protect, upload.single('profileImage'), upsertAbout);

export default router;
