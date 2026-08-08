import cloudinary from '../config/cloudinary.js';

// Extract public_id from Cloudinary URL if full URL is passed
const getPublicIdFromUrl = (url) => {
  if (!url || typeof url !== 'string') return null;
  const match = url.match(/\/upload\/(?:v\d+\/)?([^\.]+)/);
  return match ? match[1] : null;
};

// Upload buffer to Cloudinary
const uploadToCloudinary = (fileBuffer, folder = 'portfolio') => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'image' },
      (error, result) => {
        if (error) reject(error);
        else resolve({ url: result.secure_url, public_id: result.public_id });
      }
    );
    stream.end(fileBuffer);
  });
};

// Delete image from Cloudinary (accepts public_id or full Cloudinary URL)
const deleteFromCloudinary = async (publicIdOrUrl) => {
  if (!publicIdOrUrl) return;
  let publicId = publicIdOrUrl;
  if (typeof publicId === 'string' && (publicId.startsWith('http://') || publicId.startsWith('https://'))) {
    publicId = getPublicIdFromUrl(publicId);
  }
  if (!publicId) return;
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error('Error deleting from Cloudinary:', error);
  }
};

export { uploadToCloudinary, deleteFromCloudinary, getPublicIdFromUrl };

