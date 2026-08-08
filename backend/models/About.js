import mongoose from 'mongoose';

const aboutSchema = new mongoose.Schema({

  bio: {
    type: String, 
    default: '' 
  },

  profileImage: {
    type: String, 
    default: '' 
  },

  profileImagePublicId: {
    type: String,
    default: ''
  },

  highlights: [{
    type: String 
  }],
}, { timestamps: true });

export default mongoose.model('About', aboutSchema);
