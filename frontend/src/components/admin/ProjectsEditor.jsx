import { useState, useEffect } from 'react';
import API from '../../services/api';
import toast from 'react-hot-toast';
import { HiPlus, HiPencil, HiTrash, HiX, HiCode, HiStar, HiExternalLink } from 'react-icons/hi';
import { FaCloudUploadAlt, FaGithub } from 'react-icons/fa';

const ProjectsEditor = () => {
  const [projects, setProjects] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: '', description: '', techStack: '', liveLink: '', githubLink: '', featured: false, order: 0,
  });
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchProjects = () => {
    API.get('/api/projects').then((res) => setProjects(res.data.data || []));
  };

  useEffect(() => { fetchProjects(); }, []);

  const resetForm = () => {
    setForm({ title: '', description: '', techStack: '', liveLink: '', githubLink: '', featured: false, order: 0 });
    setImage(null);
    setPreviewUrl('');
    setEditing(null);
  };

  const startEdit = (p) => {
    setForm({
      title: p.title || '', description: p.description || '',
      techStack: p.techStack?.join(', ') || '', liveLink: p.liveLink || '',
      githubLink: p.githubLink || '', featured: p.featured || false, order: p.order || 0,
    });
    setPreviewUrl(p.thumbnail || '');
    setEditing(p._id);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) { setImage(file); setPreviewUrl(URL.createObjectURL(file)); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { toast.error('Title is required'); return; }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('description', form.description);
      fd.append('techStack', JSON.stringify(form.techStack.split(',').map(s => s.trim()).filter(Boolean)));
      fd.append('liveLink', form.liveLink);
      fd.append('githubLink', form.githubLink);
      fd.append('featured', form.featured);
      fd.append('order', form.order);
      if (image) fd.append('thumbnail', image);

      if (editing === 'new') {
        await API.post('/api/projects', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Project added!');
      } else {
        await API.put(`/api/projects/${editing}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Project updated!');
      }
      fetchProjects();
      resetForm();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project?')) return;
    try { await API.delete(`/api/projects/${id}`); toast.success('Deleted'); fetchProjects(); }
    catch { toast.error('Delete failed'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="admin-title text-xl">Manage <span className="gradient-text">Projects</span></h2>
          <p className="admin-subtitle">Add projects with thumbnails, tech stacks, and links.</p>
        </div>
        <button onClick={() => { resetForm(); setEditing('new'); }} className="admin-button admin-btn-primary">
          <HiPlus /> Add Project
        </button>
      </div>

      {/* Modal */}
      {editing && (
        <div className="admin-modal-backdrop" onClick={resetForm}>
          <div className="admin-modal max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3 className="admin-modal-title">{editing === 'new' ? 'Add Project' : 'Edit Project'}</h3>
              <button onClick={resetForm} className="admin-icon-btn text-xs"><HiX /></button>
            </div>
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="admin-input-group">
                <label className="admin-label">Title *</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Project name" required className="admin-input" />
              </div>
              <div className="admin-input-group">
                <label className="admin-label">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="What does this project do?" rows={3} className="admin-textarea resize-none" />
              </div>
              <div className="admin-input-group">
                <label className="admin-label">Tech Stack (comma separated)</label>
                <input value={form.techStack} onChange={(e) => setForm({ ...form, techStack: e.target.value })}
                  placeholder="React, Node.js, MongoDB" className="admin-input" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="admin-input-group">
                  <label className="admin-label">Live URL</label>
                  <input value={form.liveLink} onChange={(e) => setForm({ ...form, liveLink: e.target.value })}
                    placeholder="https://..." className="admin-input" />
                </div>
                <div className="admin-input-group">
                  <label className="admin-label">GitHub URL</label>
                  <input value={form.githubLink} onChange={(e) => setForm({ ...form, githubLink: e.target.value })}
                    placeholder="https://github.com/..." className="admin-input" />
                </div>
              </div>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer text-sm text-[var(--admin-text-secondary)]">
                  <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="accent-[#ff014f] w-4 h-4" /> Featured
                </label>
                <div className="admin-input-group flex-row items-center gap-2">
                  <label className="admin-label mb-0">Order</label>
                  <input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                    className="admin-input w-20" />
                </div>
              </div>
              <div className="admin-input-group">
                <label className="admin-label">Thumbnail</label>
                <div className="flex items-center gap-3">
                  {previewUrl && <img src={previewUrl} alt="" className="w-14 h-14 rounded-xl object-cover border border-[var(--admin-border)]" />}
                  <label className="admin-button admin-btn-secondary text-xs cursor-pointer">
                    <FaCloudUploadAlt /> Choose File
                    <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                  </label>
                </div>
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

      {/* Projects Table */}
      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Project</th>
              <th>Tech</th>
              <th>Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.length > 0 ? projects.map((p) => (
              <tr key={p._id}>
                <td>
                  <div className="flex items-center gap-3">
                    {p.thumbnail ? (
                      <img src={p.thumbnail} alt="" className="w-10 h-10 rounded-lg object-cover" />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-[var(--admin-bg)] flex items-center justify-center text-[var(--admin-text-subtle)]"><HiCode /></div>
                    )}
                    <span className="font-medium text-white text-sm">{p.title}</span>
                  </div>
                </td>
                <td className="text-xs text-[var(--admin-text-muted)]">{p.techStack?.slice(0, 3).join(', ')}</td>
                <td>
                  {p.featured ? (
                    <span className="admin-badge admin-badge-pink"><HiStar /> Featured</span>
                  ) : (
                    <span className="admin-badge admin-badge-violet">Standard</span>
                  )}
                </td>
                <td className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    {p.liveLink && <a href={p.liveLink} target="_blank" rel="noreferrer" className="admin-icon-btn w-7 h-7 text-xs"><HiExternalLink /></a>}
                    {p.githubLink && <a href={p.githubLink} target="_blank" rel="noreferrer" className="admin-icon-btn w-7 h-7 text-xs"><FaGithub /></a>}
                    <button onClick={() => startEdit(p)} className="admin-icon-btn w-7 h-7 text-xs"><HiPencil /></button>
                    <button onClick={() => handleDelete(p._id)} className="admin-icon-btn w-7 h-7 text-xs hover:text-red-400"><HiTrash /></button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr><td colSpan={4} className="admin-empty-state text-sm">No projects yet. Click "Add Project" to start.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProjectsEditor;
