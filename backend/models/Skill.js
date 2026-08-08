import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true }, // e.g. Frontend, Backend, Tools
  proficiency: { type: Number, default: 0, min: 0, max: 100 },
  icon: { type: String, default: '' }, // icon identifier string
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Skill', skillSchema);
