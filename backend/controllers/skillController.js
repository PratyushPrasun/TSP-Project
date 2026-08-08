import asyncHandler from 'express-async-handler';
import Skill from '../models/Skill.js';

// GET /api/skills — public
const getSkills = asyncHandler(async (req, res) => {
  const skills = await Skill.find().sort({ order: 1 });
  res.json({ success: true, data: skills });
});

// POST /api/skills — admin only
const createSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.create(req.body);
  res.status(201).json({ success: true, data: skill });
});

// PUT /api/skills/:id — admin only
const updateSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!skill) {
    res.status(404);
    throw new Error('Skill not found');
  }
  res.json({ success: true, data: skill });
});

// DELETE /api/skills/:id — admin only
const deleteSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findByIdAndDelete(req.params.id);
  if (!skill) {
    res.status(404);
    throw new Error('Skill not found');
  }
  res.json({ success: true, message: 'Skill deleted' });
});

export { getSkills, createSkill, updateSkill, deleteSkill };
