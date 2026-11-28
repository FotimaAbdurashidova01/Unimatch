import React, { useState } from 'react';
import { LayoutGrid, BarChart2, LogOut } from 'lucide-react';
import { useUser } from './UserContext';
import { useNavigate } from 'react-router-dom';
import AdminUniversities from './AdminUniversities';
import AdminStats from './AdminStats';
import './AdminPanel.css';

export default function AdminPanel() {
  const [activePage, setActivePage] = useState('universities');
  const { setIsAuth, setUser, setIsAdmin } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsAuth(false);
    setUser(null);
    setIsAdmin(false);
    navigate('/');
  };

  return (
    <div className="admin-wrapper">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-title">Admin Panel</div>

        <button
          className={`admin-nav-item ${activePage === 'universities' ? 'active' : ''}`}
          onClick={() => setActivePage('universities')}
        >
          <LayoutGrid size={17} /> Institutions
        </button>

        <button
          className={`admin-nav-item ${activePage === 'stats' ? 'active' : ''}`}
          onClick={() => setActivePage('stats')}
        >
          <BarChart2 size={17} /> Statistics
        </button>

        <button className="admin-nav-item danger" onClick={handleLogout} style={{ marginTop: 'auto' }}>
          <LogOut size={17} /> Log Out
        </button>
      </aside>

      <main className="admin-main">
        {activePage === 'universities' && <AdminUniversities />}
        {activePage === 'stats' && <AdminStats />}
      </main>
    </div>
  );
}