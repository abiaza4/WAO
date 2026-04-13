import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Calendar, FileText, MessageSquare, 
  Mail, Settings, LogOut, Menu, X, User, Settings as SettingsIcon
} from 'lucide-react';

const menuItems = [
  { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Programs', path: '/admin/programs', icon: FileText },
  { name: 'Events', path: '/admin/events', icon: Calendar },
  { name: 'Team', path: '/admin/team', icon: Users },
  { name: 'Messages', path: '/admin/messages', icon: MessageSquare },
  { name: 'Newsletter', path: '/admin/newsletter', icon: Mail },
  { name: 'Settings', path: '/admin/settings', icon: Settings },
];

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [adminName, setAdminName] = useState('Admin');

  useEffect(() => {
    const stored = localStorage.getItem('wao_admin_info');
    if (stored) {
      const info = JSON.parse(stored);
      setAdminName(info.name || 'Admin');
    }
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const isAuth = localStorage.getItem('wao_admin_auth');
    if (!isAuth && location.pathname !== '/admin') {
      navigate('/admin');
    }
  }, [location, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('wao_admin_auth');
    navigate('/');
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const sidebarWidth = isMobile ? (sidebarOpen ? '280px' : '0px') : (sidebarOpen ? '256px' : '80px');
  const contentMargin = isMobile ? (sidebarOpen ? '280px' : '0px') : (sidebarOpen ? '256px' : '80px');

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f3f4f6' }}>
      {/* Top Bar */}
      <div className="admin-topbar">
        <div className="admin-topbar-left">
          <button
            onClick={toggleSidebar}
            className="admin-menu-btn"
          >
            {sidebarOpen ? <X style={{ width: 24, height: 24 }} /> : <Menu style={{ width: 24, height: 24 }} />}
          </button>
          <Link to="/admin/dashboard" className="admin-logo">
            <img src="/images/logos/cropped-LOGO.png" alt="WAO" style={{ height: 40, width: 'auto', objectFit: 'contain' }} />
          </Link>
        </div>
        <div className="admin-user-menu">
          <div className="admin-user-avatar" onClick={() => navigate('/admin/settings')}><User style={{ width: 18, height: 18 }} /></div>
          <div className="admin-user-actions">
            <span className="admin-user-name" onClick={() => navigate('/admin/settings')}>{adminName}</span>
            <button onClick={handleLogout} className="admin-logout-btn" title="Logout">
              <LogOut style={{ width: 18, height: 18 }} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            top: 64,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 35,
          }}
        />
      )}

      {/* Sidebar */}
      <div 
        className="admin-sidebar"
        style={{
          width: sidebarWidth,
          left: isMobile ? (sidebarOpen ? '0' : '-280px') : undefined,
        }}
      >
        <nav className="admin-nav">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => isMobile && setSidebarOpen(false)}
                className={`admin-nav-item ${isActive ? 'active' : ''}`}
              >
                <item.icon style={{ width: 20, height: 20, flexShrink: 0 }} />
                {!isMobile && <span>{item.name}</span>}
                {isMobile && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div 
        className="admin-content"
        style={{
          marginLeft: contentMargin,
        }}
      >
        {children}
      </div>

      <style>{`
        .admin-topbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 64px;
          background-color: #b85456;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 16px;
          z-index: 50;
        }
        .admin-topbar-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .admin-menu-btn {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          padding: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .admin-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
        }
        .admin-logo span {
          color: white;
          font-weight: bold;
          font-size: 18px;
        }
        .admin-user-menu {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
        }
        .admin-user-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255,255,255,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 14px;
        }
        .admin-user-info {
          display: flex;
          align-items: center;
          gap: 8px;
          color: white;
        }
        .admin-user-name {
          font-size: 14px;
          font-weight: 500;
        }
        .admin-user-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .admin-logout-btn {
          background: rgba(255,255,255,0.2);
          border: none;
          border-radius: 8px;
          padding: 8px;
          cursor: pointer;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
        }
        .admin-logout-btn:hover {
          background: rgba(255,255,255,0.3);
        }
        @media (max-width: 767px) {
          .admin-user-name {
            display: none;
          }
        }
        .admin-sidebar {
          position: fixed;
          top: 64px;
          left: 0;
          bottom: 0;
          background-color: white;
          box-shadow: 2px 0 10px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
          z-index: 40;
          overflow-y: auto;
          overflow-x: hidden;
        }
        .admin-nav {
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .admin-nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          border-radius: 8px;
          text-decoration: none;
          background-color: transparent;
          color: #475569;
          transition: all 0.2s;
          white-space: nowrap;
          overflow: hidden;
        }
        .admin-nav-item:hover {
          background-color: #f3f4f6;
        }
        .admin-nav-item.active {
          background-color: #b85456;
          color: white;
        }
        .admin-content {
          margin-top: 64px;
          padding: 24px;
          min-height: calc(100vh - 64px);
          transition: margin-left 0.3s ease;
        }
        
        @media (max-width: 767px) {
          .admin-topbar {
            padding: 0 12px;
          }
          .admin-logo span {
            font-size: 16px;
          }
          .logout-text {
            display: none;
          }
          .admin-content {
            padding: 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminLayout;