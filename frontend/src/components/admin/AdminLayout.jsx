import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminNavbar from './AdminNavbar';

const AdminLayout = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="admin-layout">
      <AdminSidebar
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      <div className="admin-main-wrapper">
        <AdminNavbar
          onToggleSidebar={() => setIsMobileOpen((prev) => !prev)}
        />

        <main className="admin-content-container">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
