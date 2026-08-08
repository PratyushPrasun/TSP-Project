import { useLocation } from 'react-router-dom';
import { HiMenuAlt2 } from 'react-icons/hi';

const PATH_NAMES = {
  '/admin/dashboard': 'Hero Section',
  '/admin/dashboard/hero': 'Hero Section',
  '/admin/dashboard/about': 'About',
  '/admin/dashboard/skills': 'Skills',
  '/admin/dashboard/projects': 'Projects',
  '/admin/dashboard/education': 'Education',
};

const AdminNavbar = ({ onToggleSidebar }) => {
  const location = useLocation();
  const pageTitle = PATH_NAMES[location.pathname] || 'Admin';

  return (
    <header className="admin-navbar">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="admin-icon-btn md:hidden"
          title="Menu"
        >
          <HiMenuAlt2 size={18} />
        </button>

        <h1 className="admin-title text-lg">{pageTitle}</h1>
      </div>

      <a
        href="/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-[var(--admin-text-muted)] hover:text-[var(--admin-text)] transition-colors"
      >
        View Site →
      </a>
    </header>
  );
};

export default AdminNavbar;
