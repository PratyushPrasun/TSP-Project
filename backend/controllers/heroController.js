import asyncHandler from 'express-async-handler';
import Hero from '../models/Hero.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/cloudinaryUpload.js';

// Helper to parse JSON fields safely from FormData or object
const parseJsonField = (field, fallback) => {
  if (!field) return fallback;
  if (typeof field === 'string') {
    try {
      return JSON.parse(field);
    } catch (e) {
      return fallback;
    }
  }
  return field;
};

// GET /api/hero — Public
// Returns only active hero
const getHero = asyncHandler(async (req, res) => {
  let hero = await Hero.findOne({ isActive: true });

  // If no hero exists yet, return default payload structure or create initial default
  if (!hero) {
    hero = await Hero.findOne();
    if (!hero) {
      hero = await Hero.create({
        title: 'WELCOME TO MY WORLD',
        highlightedText: 'Jone Lee',
        roles: ['Full Stack Developer', 'Product Engineer', 'UI Designer', 'Freelancer'],
        description:
          'I build scalable products, beautiful interfaces, and immersive digital experiences focused on performance, usability, and modern technologies.',
        heroImage: { public_id: '', url: '' },
        resumeLink: '',
        socialLinks: { github: '', linkedin: '', twitter: '', instagram: '', email: '' },
        isActive: true,
      });
    }
  }

  res.json({
    success: true,
    data: {
      _id: hero._id,
      title: hero.title,
      highlightedText: hero.highlightedText,
      roles: hero.roles,
      description: hero.description,
      heroImage: hero.heroImage,
      resumeLink: hero.resumeLink,
      socialLinks: hero.socialLinks,
      isActive: hero.isActive,
    },
  });
});

// POST /api/admin/hero — Admin Only (Create Hero)
const createHero = asyncHandler(async (req, res) => {
  const { title, highlightedText, roles, description, resumeLink, socialLinks, isActive } = req.body;

  if (!title || !highlightedText) {
    res.status(400);
    throw new Error('Title and Highlighted Text are required fields');
  }

  let heroImageData = { public_id: '', url: '' };

  if (req.file) {
    const uploadResult = await uploadToCloudinary(req.file.buffer, 'portfolio/hero');
    heroImageData = {
      public_id: uploadResult.public_id,
      url: uploadResult.url,
    };
  }

  const parsedRoles = parseJsonField(roles, Array.isArray(roles) ? roles : []);
  const parsedSocials = parseJsonField(socialLinks, typeof socialLinks === 'object' ? socialLinks : {});

  // If this new hero is marked active, deactivate other heroes
  if (isActive === true || isActive === 'true') {
    await Hero.updateMany({}, { isActive: false });
  }

  const hero = await Hero.create({
    title,
    highlightedText,
    roles: parsedRoles,
    description: description || '',
    heroImage: heroImageData,
    resumeLink: resumeLink || '',
    socialLinks: parsedSocials,
    isActive: isActive === true || isActive === 'true' || true,
  });

  res.status(201).json({ success: true, data: hero });
});

// PUT /api/admin/hero/:id (or /api/admin/hero if single hero update)
const updateHero = asyncHandler(async (req, res) => {
  let heroId = req.params.id;
  let hero;

  if (heroId && heroId !== 'current') {
    hero = await Hero.findById(heroId);
  } else {
    hero = await Hero.findOne();
  }

  if (!hero) {
    // If updating but no document exists yet, create one
    hero = new Hero();
  }

  const { title, highlightedText, roles, description, resumeLink, socialLinks, isActive } = req.body;

  if (title !== undefined) hero.title = title;
  if (highlightedText !== undefined) hero.highlightedText = highlightedText;
  if (description !== undefined) hero.description = description;
  if (resumeLink !== undefined) hero.resumeLink = resumeLink;

  if (roles !== undefined) {
    hero.roles = parseJsonField(roles, Array.isArray(roles) ? roles : hero.roles);
  }

  if (socialLinks !== undefined) {
    hero.socialLinks = {
      ...hero.socialLinks,
      ...parseJsonField(socialLinks, typeof socialLinks === 'object' ? socialLinks : {}),
    };
  }

  if (isActive !== undefined) {
    hero.isActive = isActive === true || isActive === 'true';
    if (hero.isActive) {
      await Hero.updateMany({ _id: { $ne: hero._id } }, { isActive: false });
    }
  }

  // Handle image update if file attached
  if (req.file) {
    if (hero.heroImage?.public_id) {
      await deleteFromCloudinary(hero.heroImage.public_id);
    }
    const uploadResult = await uploadToCloudinary(req.file.buffer, 'portfolio/hero');
    hero.heroImage = {
      public_id: uploadResult.public_id,
      url: uploadResult.url,
    };
  }

  const updatedHero = await hero.save();

  res.json({ success: true, data: updatedHero });
});

// PATCH /api/admin/hero/image/:id — Update only hero image
const updateHeroImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('Please select an image file to upload');
  }

  const hero = await Hero.findById(req.params.id);
  if (!hero) {
    res.status(404);
    throw new Error('Hero document not found');
  }

  if (hero.heroImage?.public_id) {
    await deleteFromCloudinary(hero.heroImage.public_id);
  }

  const uploadResult = await uploadToCloudinary(req.file.buffer, 'portfolio/hero');
  hero.heroImage = {
    public_id: uploadResult.public_id,
    url: uploadResult.url,
  };

  await hero.save();
  res.json({ success: true, data: hero });
});

// DELETE /api/admin/hero/:id — Delete hero
const deleteHero = asyncHandler(async (req, res) => {
  const hero = await Hero.findById(req.params.id);

  if (!hero) {
    res.status(404);
    throw new Error('Hero document not found');
  }

  if (hero.heroImage?.public_id) {
    await deleteFromCloudinary(hero.heroImage.public_id);
  }

  await hero.deleteOne();
  res.json({ success: true, message: 'Hero document removed successfully' });
});

export {
  getHero,
  createHero,
  updateHero,
  updateHeroImage,
  deleteHero,
};
