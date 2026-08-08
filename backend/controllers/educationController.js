import asyncHandler from 'express-async-handler';
import Education from '../models/Education.js';

// GET /api/education — public
const getEducation = asyncHandler(async (req, res) => {
  const education = await Education.find().sort({ order: 1 });
  res.json({ success: true, data: education });
});

// POST /api/education — admin only
const createEducation = asyncHandler(async (req, res) => {
  const education = await Education.create(req.body);
  res.status(201).json({ success: true, data: education });
});

// PUT /api/education/:id — admin only
const updateEducation = asyncHandler(async (req, res) => {
  const education = await Education.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!education) {
    res.status(404);
    throw new Error('Education not found');
  }
  res.json({ success: true, data: education });
});

// DELETE /api/education/:id — admin only
const deleteEducation = asyncHandler(async (req, res) => {
  const education = await Education.findByIdAndDelete(req.params.id);
  if (!education) {
    res.status(404);
    throw new Error('Education not found');
  }
  res.json({ success: true, message: 'Education deleted' });
});

export { getEducation, createEducation, updateEducation, deleteEducation };
