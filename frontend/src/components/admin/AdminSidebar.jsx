import { NavLink, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import {
  HiHome,
  HiUser,
  HiCode,
  HiAcademicCap,
  HiCollection,
  HiLogout,
  HiX,
} from 'react-icons/hi';

const navItems = [
  { name: 'Hero', to: '/admin/dashboard', icon: HiHome, end: true },
  { name: 'About', to: '/admin/dashboard/about', icon: HiUser },
  { name: 'Skills', to: '/admin/dashboard/skills', icon: HiCode },
  { name: 'Education', to: '/admin/dashboard/education', icon: HiAcademicCap },
  { name: 'Projects', to: '/admin/dashboard/projects', icon: HiCollection },
];

const AdminSidebar = ({ isMobileOpen, onCloseMobile }) => {
  const { logout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const sidebarContent = (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-header">
        <NavLink to="/admin/dashboard" className="admin-sidebar-logo" onClick={onCloseMobile}>
          <div className="admin-sidebar-logo-dot">P</div>
          <span>Admin</span>
        </NavLink>

        <button
          onClick={onCloseMobile}
          className="admin-icon-btn md:hidden w-7 h-7 text-xs"
        >
          <HiX />
        </button>
      </div>

      <nav className="admin-sidebar-nav">
        <div className="admin-sidebar-section-label">Content</div>
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.to}
            end={item.end}
            onClick={onCloseMobile}
            className={({ isActive }) =>
              `admin-sidebar-item ${isActive ? 'active' : ''}`
            }
          >
            <item.icon className="admin-sidebar-icon" />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="admin-sidebar-footer">
        <button
          onClick={handleLogout}
          className="admin-sidebar-item w-full text-red-400 hover:text-red-300 hover:bg-red-500/10"
        >
          <HiLogout className="admin-sidebar-icon" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop sidebar — always visible */}
      <div className="hidden md:block">{sidebarContent}</div>

      {/* Mobile drawer */}
      {isMobileOpen && (
        <div className="md:hidden">
          <div className="admin-drawer-overlay" onClick={onCloseMobile} />
          <div className="admin-mobile-drawer">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};

export default AdminSidebar;
