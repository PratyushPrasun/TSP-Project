import { useState, useEffect } from 'react';
import API from '../../services/api';
import toast from 'react-hot-toast';
import { FaTrash, FaPlus, FaCloudUploadAlt, FaSave } from 'react-icons/fa';

const HeroEditor = () => {
  const [heroId, setHeroId] = useState(null);
  const [form, setForm] = useState({
    title: 'WELCOME TO MY WORLD',
    highlightedText: 'Jone Lee',
    description: '',
    resumeLink: '',
  });

  const [roles, setRoles] = useState(['Full Stack Developer', 'Product Engineer', 'UI Designer', 'Freelancer']);
  const [newRole, setNewRole] = useState('');

  const [socialLinks, setSocialLinks] = useState({
    github: '', linkedin: '', twitter: '', instagram: '', email: '',
  });

  const [heroImage, setHeroImage] = useState({ public_id: '', url: '' });
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');

  const [fetching, setFetching] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchHeroData(); }, []);

  const fetchHeroData = async () => {
    setFetching(true);
    try {
      const res = await API.get('/api/hero');
      if (res.data && res.data.data) {
        const data = res.data.data;
        if (data._id) setHeroId(data._id);
        setForm({
          title: data.title || 'WELCOME TO MY WORLD',
          highlightedText: data.highlightedText || '',
          description: data.description || '',
          resumeLink: data.resumeLink || '',
        });
        if (data.roles && Array.isArray(data.roles)) setRoles(data.roles);
        if (data.socialLinks) setSocialLinks({ ...socialLinks, ...data.socialLinks });
        if (data.heroImage) {
          setHeroImage(data.heroImage);
          setPreviewUrl(data.heroImage.url || '');
        }
      }
    } catch (err) {
      console.error('Error loading hero configuration:', err);
      toast.error('Failed to fetch hero settings');
    }
    setFetching(false);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSocialChange = (e) => setSocialLinks({ ...socialLinks, [e.target.name]: e.target.value });

  const handleAddRole = (e) => {
    e.preventDefault();
    if (!newRole.trim()) return;
    if (roles.includes(newRole.trim())) { toast.error('Role already exists'); return; }
    setRoles([...roles, newRole.trim()]);
    setNewRole('');
  };

  const handleRemoveRole = (index) => {
    if (roles.length <= 1) { toast.error('At least one role is required'); return; }
    setRoles(roles.filter((_, i) => i !== index));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { toast.error('Image must be under 5MB'); return; }
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.highlightedText.trim()) {
      toast.error('Title and Highlighted Name are required'); return;
    }
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('highlightedText', form.highlightedText);
      formData.append('description', form.description);
      formData.append('resumeLink', form.resumeLink);
      formData.append('roles', JSON.stringify(roles));
      formData.append('socialLinks', JSON.stringify(socialLinks));
      if (imageFile) formData.append('heroImage', imageFile);

      const endpoint = heroId ? `/api/admin/hero/${heroId}` : '/api/admin/hero';
      const res = heroId
        ? await API.put(endpoint, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
        : await API.post('/api/admin/hero', formData, { headers: { 'Content-Type': 'multipart/form-data' } });

      if (res.data && res.data.data) {
        toast.success('Hero section saved!');
        const updated = res.data.data;
        if (updated._id) setHeroId(updated._id);
        if (updated.heroImage) { setHeroImage(updated.heroImage); setPreviewUrl(updated.heroImage.url || ''); }
        setImageFile(null);
      }
    } catch (err) {
      console.error('Error saving hero:', err);
      toast.error(err.response?.data?.message || 'Failed to save');
    }
    setSaving(false);
  };

  const handleDelete = async () => {
    if (!heroId) return;
    if (!window.confirm('Delete this hero section configuration?')) return;
    try {
      await API.delete(`/api/admin/hero/${heroId}`);
      toast.success('Hero configuration deleted');
      setHeroId(null);
      setForm({ title: 'WELCOME TO MY WORLD', highlightedText: '', description: '', resumeLink: '' });
      setRoles(['Full Stack Developer']);
      setSocialLinks({ github: '', linkedin: '', twitter: '', instagram: '', email: '' });
      setHeroImage({ public_id: '', url: '' });
      setPreviewUrl('');
    } catch (err) { toast.error(err.response?.data?.message || 'Delete failed'); }
  };

  if (fetching) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] gap-3 text-[var(--admin-text-muted)]">
        <div className="w-7 h-7 border-2 border-[#ff014f] border-t-transparent rounded-full animate-spin"></div>
        <p className="text-sm">Loading Hero Settings...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="admin-title text-xl">
            Hero <span className="gradient-text">Section</span>
          </h2>
          <p className="admin-subtitle">Title, typewriter roles, portrait image, resume link, and social URLs.</p>
        </div>
        {heroId && (
          <button type="button" onClick={handleDelete} className="admin-button admin-btn-danger text-xs">
            <FaTrash size={12} /> Delete
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Typography */}
        <div className="admin-card space-y-4">
          <h3 className="text-sm font-semibold text-white">Main Typography</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="admin-input-group">
              <label className="admin-label">Header Title</label>
              <input type="text" name="title" value={form.title} onChange={handleChange}
                placeholder="WELCOME TO MY WORLD" className="admin-input" />
            </div>
            <div className="admin-input-group">
              <label className="admin-label">Highlighted Name</label>
              <input type="text" name="highlightedText" value={form.highlightedText} onChange={handleChange}
                placeholder="Your Name" className="admin-input" />
            </div>
            <div className="md:col-span-2 admin-input-group">
              <label className="admin-label">Short Bio</label>
              <textarea name="description" value={form.description} onChange={handleChange}
                rows={3} placeholder="I build scalable web apps..." className="admin-textarea resize-none" />
            </div>
            <div className="md:col-span-2 admin-input-group">
              <label className="admin-label">Resume Link</label>
              <input type="text" name="resumeLink" value={form.resumeLink} onChange={handleChange}
                placeholder="https://example.com/resume.pdf" className="admin-input" />
            </div>
          </div>
        </div>

        {/* Typewriter Roles */}
        <div className="admin-card space-y-4">
          <h3 className="text-sm font-semibold text-white">Typewriter Roles</h3>
          <div className="flex flex-wrap gap-2">
            {roles.map((role, idx) => (
              <span key={idx} className="admin-chip border-[rgba(255,1,79,0.25)] bg-[rgba(255,1,79,0.08)] text-gray-100">
                {role}
                <button type="button" onClick={() => handleRemoveRole(idx)}
                  className="text-gray-400 hover:text-red-400 ml-1 font-bold">&times;</button>
              </span>
            ))}
          </div>
          <div className="flex gap-3">
            <input type="text" value={newRole} onChange={(e) => setNewRole(e.target.value)}
              placeholder="Add role..." className="admin-input flex-1" />
            <button type="button" onClick={handleAddRole} className="admin-button admin-btn-secondary">
              <FaPlus size={11} /> Add
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="admin-card space-y-4">
          <h3 className="text-sm font-semibold text-white">Portrait Image</h3>
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <div className="w-32 h-40 rounded-xl bg-[var(--admin-bg-input)] border border-[var(--admin-border)] overflow-hidden flex items-center justify-center flex-shrink-0">
              {previewUrl ? (
                <img src={previewUrl} alt="Hero" className="w-full h-full object-cover object-bottom" />
              ) : (
                <div className="text-center text-[var(--admin-text-subtle)] p-3">
                  <FaCloudUploadAlt size={24} className="mx-auto mb-1" />
                  <span className="text-[11px]">No image</span>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <label className="admin-button admin-btn-primary cursor-pointer text-xs">
                <FaCloudUploadAlt size={14} /> Choose Image
                <input type="file" accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleImageChange} className="hidden" />
              </label>
              <p className="text-xs text-[var(--admin-text-subtle)]">PNG or WebP, max 5MB.</p>
              {heroImage.public_id && (
                <p className="text-[10px] text-[var(--admin-text-subtle)] font-mono">ID: {heroImage.public_id}</p>
              )}
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="admin-card space-y-4">
          <h3 className="text-sm font-semibold text-white">Social Links</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: 'GitHub', name: 'github', ph: 'https://github.com/...' },
              { label: 'LinkedIn', name: 'linkedin', ph: 'https://linkedin.com/in/...' },
              { label: 'Twitter / X', name: 'twitter', ph: 'https://twitter.com/...' },
              { label: 'Instagram', name: 'instagram', ph: 'https://instagram.com/...' },
            ].map((s) => (
              <div key={s.name} className="admin-input-group">
                <label className="admin-label">{s.label}</label>
                <input type="text" name={s.name} value={socialLinks[s.name]} onChange={handleSocialChange}
                  placeholder={s.ph} className="admin-input" />
              </div>
            ))}
            <div className="md:col-span-2 admin-input-group">
              <label className="admin-label">Email</label>
              <input type="email" name="email" value={socialLinks.email} onChange={handleSocialChange}
                placeholder="hello@example.com" className="admin-input" />
            </div>
          </div>
        </div>

        {/* Save */}
        <div className="flex justify-end">
          <button type="submit" disabled={saving} className="admin-button admin-btn-primary px-6 py-2.5">
            <FaSave size={14} />
            {saving ? 'Saving...' : 'Save Hero Section'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default HeroEditor;
