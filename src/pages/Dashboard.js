import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MapPin, 
  Upload, 
  Eye, 
  Settings, 
  Home,
  Menu,
  X
} from 'lucide-react';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Tour Virtual', href: '/', icon: Home, external: true },
    { name: 'Panel Principal', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Gestionar HotSpots', href: '/dashboard/hotspots', icon: MapPin },
    { name: 'Gestionar Contenidos', href: '/dashboard/content', icon: Upload },
    { name: 'Vista Previa', href: '/dashboard/preview', icon: Eye },
    { name: 'Configuración', href: '/dashboard/settings', icon: Settings },
  ];

  const isActive = (href) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <div className="dashboard-container">
      {/* Mobile sidebar toggle */}
      <div className="mobile-header">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="mobile-menu-btn"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <h1>Panel de Administración</h1>
      </div>

      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>ICARO Tour</h2>
          <p>Panel de Control</p>
        </div>
        
        <nav className="sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;
            const content = (
              <Link
                to={item.href}
                className={`nav-item ${isActive(item.href) ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </Link>
            );

            return item.external ? (
              <a key={item.name} href={item.href} className="nav-item external">
                <Icon size={20} />
                <span>{item.name}</span>
              </a>
            ) : (
              <div key={item.name}>{content}</div>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">A</div>
            <div className="user-details">
              <p>Administrador</p>
              <small>ICARO Tour Virtual</small>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="main-content">
        <div className="content-header">
          <h1>Bienvenido al Panel de Administración</h1>
          <p>Gestiona tu tour virtual de ICARO de manera eficiente</p>
        </div>
        
        <div className="content-body">
          <Outlet />
        </div>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
