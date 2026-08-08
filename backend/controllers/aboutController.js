import asyncHandler from 'express-async-handler';
import About from '../models/About.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/cloudinaryUpload.js';

// GET /api/about — public
const getAbout = asyncHandler(async (req, res) => {
  const about = await About.findOne();
  res.json({ success: true, data: about });
});

// PUT /api/about — admin only
const upsertAbout = asyncHandler(async (req, res) => {
  const updateData = { ...req.body };

  // Parse highlights if sent as JSON string
  if (typeof updateData.highlights === 'string') {
    updateData.highlights = JSON.parse(updateData.highlights);
  }

  if (req.file) {
    const existingAbout = await About.findOne();
    const oldPublicId = existingAbout?.profileImagePublicId || existingAbout?.profileImage;
    if (oldPublicId) {
      await deleteFromCloudinary(oldPublicId);
    }

    const result = await uploadToCloudinary(req.file.buffer, 'portfolio/about');
    updateData.profileImage = result.url;
    updateData.profileImagePublicId = result.public_id;
  }

  const about = await About.findOneAndUpdate({}, updateData, {
    upsert: true,
    new: true,
    runValidators: true,
  });

  res.json({ success: true, data: about });
});

export { getAbout, upsertAbout };

