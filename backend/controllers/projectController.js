import asyncHandler from 'express-async-handler';
import Project from '../models/Project.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/cloudinaryUpload.js';

// GET /api/projects — public
const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find().sort({ order: 1 });
  res.json({ success: true, data: projects });
});

// POST /api/projects — admin only
const createProject = asyncHandler(async (req, res) => {
  const projectData = { ...req.body };

  if (typeof projectData.techStack === 'string') {
    try {
      projectData.techStack = JSON.parse(projectData.techStack);
    } catch (e) {
      projectData.techStack = projectData.techStack.split(',').map((t) => t.trim()).filter(Boolean);
    }
  }

  if (req.file) {
    const result = await uploadToCloudinary(req.file.buffer, 'portfolio/projects');
    projectData.thumbnail = result.url;
    projectData.thumbnailPublicId = result.public_id;
  }

  const project = await Project.create(projectData);
  res.status(201).json({ success: true, data: project });
});

// PUT /api/projects/:id — admin only
const updateProject = asyncHandler(async (req, res) => {
  const existingProject = await Project.findById(req.params.id);
  if (!existingProject) {
    res.status(404);
    throw new Error('Project not found');
  }

  const updateData = { ...req.body };

  if (typeof updateData.techStack === 'string') {
    try {
      updateData.techStack = JSON.parse(updateData.techStack);
    } catch (e) {
      updateData.techStack = updateData.techStack.split(',').map((t) => t.trim()).filter(Boolean);
    }
  }

  // If a new image is uploaded, remove the old one from Cloudinary first
  if (req.file) {
    const oldPublicId = existingProject.thumbnailPublicId || existingProject.thumbnail;
    if (oldPublicId) {
      await deleteFromCloudinary(oldPublicId);
    }

    const result = await uploadToCloudinary(req.file.buffer, 'portfolio/projects');
    updateData.thumbnail = result.url;
    updateData.thumbnailPublicId = result.public_id;
  }

  const project = await Project.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
    runValidators: true,
  });

  res.json({ success: true, data: project });
});

// DELETE /api/projects/:id — admin only
const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  // Delete image from Cloudinary if it exists
  const publicId = project.thumbnailPublicId || project.thumbnail;
  if (publicId) {
    await deleteFromCloudinary(publicId);
  }

  await project.deleteOne();
  res.json({ success: true, message: 'Project deleted' });
});

export { getProjects, createProject, updateProject, deleteProject };

