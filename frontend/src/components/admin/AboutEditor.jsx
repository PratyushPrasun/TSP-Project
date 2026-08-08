import { useState, useEffect } from 'react';
import API from '../../services/api';
import toast from 'react-hot-toast';
import { HiPlus, HiX, HiSave } from 'react-icons/hi';

const DEFAULT_FORM = {
  name: 'Pratyush', cgpa: '8.8', department: 'Computer Science',
  year: '4th Year', collegeName: 'Haldia Institute of Technology', highlights: [],
};

const AboutEditor = () => {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [newHighlight, setNewHighlight] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    API.get('/api/about').then((res) => {
      if (res.data?.data) {
        const { bio, highlights } = res.data.data;
        let parsedBio = {};
        if (bio) { try { parsedBio = JSON.parse(bio); } catch (e) {} }
        setForm((prev) => ({ ...prev, ...parsedBio, highlights: Array.isArray(highlights) ? highlights : [] }));
      }
    });
  }, []);

  const addHighlight = () => {
    if (newHighlight.trim()) {
      setForm({ ...form, highlights: [...form.highlights, newHighlight.trim()] });
      setNewHighlight('');
    }
  };

  const removeHighlight = (index) => {
    setForm({ ...form, highlights: form.highlights.filter((_, i) => i !== index) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const bioPayload = JSON.stringify({
        name: form.name, cgpa: form.cgpa, department: form.department,
        year: form.year, collegeName: form.collegeName,
      });
      const formData = new FormData();
      formData.append('bio', bioPayload);
      formData.append('highlights', JSON.stringify(form.highlights));
      await API.put('/api/about', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('About section updated!');
    } catch (err) { toast.error(err.response?.data?.message || 'Update failed'); }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="admin-title text-xl">About <span className="gradient-text">Section</span></h2>
        <p className="admin-subtitle">Personal details, academic info, and core focus highlights.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="admin-card space-y-4">
          <h3 className="text-sm font-semibold text-white">Personal & Academic</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="admin-input-group">
              <label className="admin-label">Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name" className="admin-input" />
            </div>
            <div className="admin-input-group">
              <label className="admin-label">CGPA</label>
              <input type="text" value={form.cgpa} onChange={(e) => setForm({ ...form, cgpa: e.target.value })}
                placeholder="8.8" className="admin-input" />
            </div>
            <div className="admin-input-group">
              <label className="admin-label">Department</label>
              <input type="text" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}
                placeholder="Computer Science" className="admin-input" />
            </div>
            <div className="admin-input-group">
              <label className="admin-label">Year</label>
              <input type="text" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })}
                placeholder="4th Year" className="admin-input" />
            </div>
          </div>
          <div className="admin-input-group">
            <label className="admin-label">College</label>
            <input type="text" value={form.collegeName} onChange={(e) => setForm({ ...form, collegeName: e.target.value })}
              placeholder="Institution name" className="admin-input" />
          </div>
        </div>

        <div className="admin-card space-y-4">
          <h3 className="text-sm font-semibold text-white">Core Highlights</h3>
          <div className="flex gap-3">
            <input value={newHighlight} onChange={(e) => setNewHighlight(e.target.value)}
              placeholder="e.g. Full-Stack Solutions"
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addHighlight())}
              className="admin-input flex-1" />
            <button type="button" onClick={addHighlight} className="admin-button admin-btn-secondary">
              <HiPlus /> Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {form.highlights.map((h, i) => (
              <span key={i} className="admin-chip border-[rgba(255,1,79,0.25)] bg-[rgba(255,1,79,0.08)] text-gray-200">
                {h}
                <button type="button" onClick={() => removeHighlight(i)}
                  className="text-gray-400 hover:text-red-400 ml-1"><HiX size={12} /></button>
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button type="submit" disabled={loading} className="admin-button admin-btn-primary px-6 py-2.5">
            <HiSave />
            {loading ? 'Saving...' : 'Save About Section'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AboutEditor;
