import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from '../components/admin/AdminLayout';
import HeroEditor from '../components/admin/HeroEditor';
import AboutEditor from '../components/admin/AboutEditor';
import SkillsEditor from '../components/admin/SkillsEditor';
import ProjectsEditor from '../components/admin/ProjectsEditor';
import EducationEditor from '../components/admin/EducationEditor';

const AdminDashboard = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        {/* Default: opens directly into Hero editor */}
        <Route index element={<HeroEditor />} />
        <Route path="hero" element={<HeroEditor />} />
        <Route path="about" element={<AboutEditor />} />
        <Route path="skills" element={<SkillsEditor />} />
        <Route path="projects" element={<ProjectsEditor />} />
        <Route path="education" element={<EducationEditor />} />
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Route>
    </Routes>
  );
};

export default AdminDashboard;
