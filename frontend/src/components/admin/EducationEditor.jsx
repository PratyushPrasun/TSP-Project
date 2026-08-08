import { useState, useEffect } from 'react';
import API from '../../services/api';
import toast from 'react-hot-toast';
import { HiPlus, HiPencil, HiTrash, HiX } from 'react-icons/hi';

const EducationEditor = () => {
  const [education, setEducation] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    degree: '', institution: '', duration: '', description: '', order: 0,
  });
  const [loading, setLoading] = useState(false);

  const fetchData = () => {
    API.get('/api/education').then((res) => setEducation(res.data.data || []));
  };

  useEffect(() => { fetchData(); }, []);

  const resetForm = () => {
    setForm({ degree: '', institution: '', duration: '', description: '', order: 0 });
    setEditing(null);
  };

  const startEdit = (edu) => {
    setForm({
      degree: edu.degree || '', institution: edu.institution || '',
      duration: edu.duration || '', description: edu.description || '', order: edu.order || 0,
    });
    setEditing(edu._id);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.degree.trim() || !form.institution.trim()) { toast.error('Degree and Institution are required'); return; }
    setLoading(true);
    try {
      if (editing === 'new') {
        await API.post('/api/education', form);
        toast.success('Education added!');
      } else {
        await API.put(`/api/education/${editing}`, form);
        toast.success('Education updated!');
      }
      fetchData(); resetForm();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this entry?')) return;
    try { await API.delete(`/api/education/${id}`); toast.success('Deleted'); fetchData(); }
    catch { toast.error('Delete failed'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="admin-title text-xl">Manage <span className="gradient-text">Education</span></h2>
          <p className="admin-subtitle">Degrees, diplomas, and certifications.</p>
        </div>
        <button onClick={() => { resetForm(); setEditing('new'); }} className="admin-button admin-btn-primary">
          <HiPlus /> Add
        </button>
      </div>

      {/* Modal */}
      {editing && (
        <div className="admin-modal-backdrop" onClick={resetForm}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3 className="admin-modal-title">{editing === 'new' ? 'New Entry' : 'Edit Entry'}</h3>
              <button onClick={resetForm} className="admin-icon-btn text-xs"><HiX /></button>
            </div>
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="admin-input-group">
                  <label className="admin-label">Degree *</label>
                  <input value={form.degree} onChange={(e) => setForm({ ...form, degree: e.target.value })}
                    placeholder="e.g. B.Tech CS" required className="admin-input" />
                </div>
                <div className="admin-input-group">
                  <label className="admin-label">Institution *</label>
                  <input value={form.institution} onChange={(e) => setForm({ ...form, institution: e.target.value })}
                    placeholder="University name" required className="admin-input" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="admin-input-group">
                  <label className="admin-label">Duration</label>
                  <input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })}
                    placeholder="2022 - 2026" className="admin-input" />
                </div>
                <div className="admin-input-group">
                  <label className="admin-label">Order</label>
                  <input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                    className="admin-input" />
                </div>
              </div>
              <div className="admin-input-group">
                <label className="admin-label">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Coursework, honors, achievements..." rows={3} className="admin-textarea resize-none" />
              </div>
              <div className="flex justify-end gap-3 pt-3 border-t border-[var(--admin-border)]">
                <button type="button" onClick={resetForm} className="admin-button admin-btn-secondary">Cancel</button>
                <button type="submit" disabled={loading} className="admin-button admin-btn-primary">
                  {loading ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Degree</th>
              <th>Institution</th>
              <th>Duration</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {education.length > 0 ? education.map((edu) => (
              <tr key={edu._id}>
                <td className="font-medium text-white text-sm">{edu.degree}</td>
                <td className="text-xs text-[#ff4d7d]">{edu.institution}</td>
                <td className="text-xs text-[var(--admin-text-muted)]">{edu.duration || '—'}</td>
                <td className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => startEdit(edu)} className="admin-icon-btn w-7 h-7 text-xs"><HiPencil /></button>
                    <button onClick={() => handleDelete(edu._id)} className="admin-icon-btn w-7 h-7 text-xs hover:text-red-400"><HiTrash /></button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr><td colSpan={4} className="admin-empty-state text-sm">No education records yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EducationEditor;
