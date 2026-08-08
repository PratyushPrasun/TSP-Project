import express from 'express';
import { getProjects, createProject, updateProject, deleteProject } from '../controllers/projectController.js';
import { protect } from '../middlewares/authMiddleware.js';
import upload from '../middlewares/uploadMiddleware.js';

const router = express.Router();

router.get('/', getProjects);
router.post('/', protect, upload.single('thumbnail'), createProject);
router.put('/:id', protect, upload.single('thumbnail'), updateProject);
router.delete('/:id', protect, deleteProject);

export default router;
