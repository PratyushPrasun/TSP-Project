import mongoose from 'mongoose';

const heroSchema = new mongoose.Schema(
  {
    title: { type: String, default: 'WELCOME TO MY WORLD' },
    highlightedText: { type: String, default: 'Jone Lee' },
    roles: {
      type: [String],
      default: ['Web Developer'],
    },
    description: {
      type: String,
      default:
        'I build scalable products, beautiful interfaces, and immersive digital experiences focused on performance, usability, and modern technologies.',
    },
    heroImage: {
      public_id: { type: String, default: '' },
      url: { type: String, default: '' },
    },
    resumeLink: { type: String, default: '' },
    socialLinks: {
      github: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      twitter: { type: String, default: '' },
      instagram: { type: String, default: '' },
      email: { type: String, default: '' },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Hero', heroSchema);
