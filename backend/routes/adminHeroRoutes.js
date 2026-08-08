import express from 'express';
import {
  createHero,
  updateHero,
  deleteHero,
  updateHeroImage,
} from '../controllers/heroController.js';
import { protect } from '../middlewares/authMiddleware.js';
import upload from '../middlewares/uploadMiddleware.js';

const router = express.Router();

// All admin routes are protected with JWT auth
router.use(protect);

router.post('/', upload.single('heroImage'), createHero);
router.put('/:id', upload.single('heroImage'), updateHero);
router.put('/', upload.single('heroImage'), updateHero);
router.delete('/:id', deleteHero);
router.patch('/image/:id', upload.single('heroImage'), updateHeroImage);

export default router;
