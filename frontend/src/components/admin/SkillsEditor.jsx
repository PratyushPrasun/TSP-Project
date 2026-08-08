import { useState, useEffect } from 'react';
import API from '../../services/api';
import toast from 'react-hot-toast';
import { HiPlus, HiPencil, HiTrash, HiX, HiCode } from 'react-icons/hi';

const CATEGORY_OPTIONS = [
  'Frontend',
  'Backend',
  'Database',
  'AI / ML',
  'Programming Languages',
  'DevOps & Cloud',
  'Tools',
  'Mobile Development',
  'Other',
];

const SkillsEditor = () => {
  const [skills, setSkills] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    category: 'Frontend',
    proficiency: 80,
    icon: '',
    order: 0,
  });
  const [loading, setLoading] = useState(false);

  const fetchSkills = () => {
    API.get('/api/skills').then((res) => setSkills(res.data.data || []));
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const resetForm = () => {
    setForm({ name: '', category: 'Frontend', proficiency: 80, icon: '', order: 0 });
    setEditing(null);
  };

  const startEdit = (skill) => {
    setForm({
      name: skill.name,
      category: skill.category || 'Frontend',
      proficiency: skill.proficiency ?? 80,
      icon: skill.icon || '',
      order: skill.order || 0,
    });
    setEditing(skill._id);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error('Skill name is required');
      return;
    }
    setLoading(true);
    try {
      if (editing === 'new') {
        await API.post('/api/skills', form);
        toast.success('Skill added!');
      } else {
        await API.put(`/api/skills/${editing}`, form);
        toast.success('Skill updated!');
      }
      fetchSkills();
      resetForm();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save skill');
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this skill?')) return;
    try {
      await API.delete(`/api/skills/${id}`);
      toast.success('Skill deleted');
      fetchSkills();
    } catch (err) {
      toast.error('Delete failed');
    }
  };

  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    const cat = skill.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="admin-title text-xl">
            Manage <span className="gradient-text">Skills</span>
          </h2>
          <p className="admin-subtitle">Add and categorize your technical skills.</p>
        </div>
        <button
          onClick={() => { resetForm(); setEditing('new'); }}
          className="admin-button admin-btn-primary"
        >
          <HiPlus /> Add Skill
        </button>
      </div>

      {/* Modal Form */}
      {editing && (
        <div className="admin-modal-backdrop" onClick={resetForm}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3 className="admin-modal-title">
                {editing === 'new' ? 'Add Skill' : 'Edit Skill'}
              </h3>
              <button onClick={resetForm} className="admin-icon-btn text-xs">
                <HiX />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="admin-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="admin-input-group">
                  <label className="admin-label">Skill Name *</label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. React"
                    required
                    className="admin-input"
                  />
                </div>
                <div className="admin-input-group">
                  <label className="admin-label">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="admin-select"
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="admin-input-group">
                  <label className="admin-label">Icon (emoji)</label>
                  <input
                    value={form.icon}
                    onChange={(e) => setForm({ ...form, icon: e.target.value })}
                    placeholder="e.g. ⚛️"
                    className="admin-input"
                  />
                </div>
                <div className="admin-input-group">
                  <label className="admin-label">Order</label>
                  <input
                    type="number"
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                    className="admin-input"
                  />
                </div>
              </div>

              <div className="admin-input-group">
                <div className="flex justify-between mb-1">
                  <label className="admin-label">Proficiency</label>
                  <span className="text-xs font-semibold text-[#ff4d7d]">{form.proficiency}%</span>
                </div>
                <input
                  type="range" min="0" max="100"
                  value={form.proficiency}
                  onChange={(e) => setForm({ ...form, proficiency: Number(e.target.value) })}
                  className="w-full accent-[#ff014f] cursor-pointer"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-[var(--admin-border)]">
                <button type="button" onClick={resetForm} className="admin-button admin-btn-secondary">
                  Cancel
                </button>
                <button type="submit" disabled={loading} className="admin-button admin-btn-primary">
                  {loading ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Skills Grid by Category */}
      {Object.keys(groupedSkills).length > 0 ? (
        Object.entries(groupedSkills).map(([category, categorySkills]) => (
          <div key={category} className="admin-card space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[var(--admin-border)]">
              <span className="text-xs font-bold text-[#ff4d7d] uppercase tracking-wider">{category}</span>
              <span className="text-xs text-[var(--admin-text-muted)]">{categorySkills.length}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {categorySkills.map((skill) => (
                <div
                  key={skill._id}
                  className="p-3 bg-[var(--admin-bg-card-alt)] rounded-xl border border-[var(--admin-border)] flex items-center justify-between hover:border-[rgba(255,1,79,0.3)] transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {skill.icon ? (
                      <span className="text-base">{skill.icon}</span>
                    ) : (
                      <HiCode className="text-[#ff4d7d] text-sm flex-shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">{skill.name}</p>
                      {skill.proficiency > 0 && (
                        <div className="w-20 bg-[var(--admin-bg)] rounded-full h-1 mt-1 overflow-hidden">
                          <div className="bg-[#ff014f] h-full rounded-full" style={{ width: `${skill.proficiency}%` }}></div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={() => startEdit(skill)} className="admin-icon-btn w-7 h-7 text-xs" title="Edit">
                      <HiPencil />
                    </button>
                    <button onClick={() => handleDelete(skill._id)} className="admin-icon-btn w-7 h-7 text-xs hover:text-red-400" title="Delete">
                      <HiTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      ) : (
        <div className="admin-card admin-empty-state">
          <p className="text-sm">No skills added yet.</p>
          <p className="text-xs mt-1 text-[var(--admin-text-subtle)]">Click "Add Skill" to get started.</p>
        </div>
      )}
    </div>
  );
};

export default SkillsEditor;
