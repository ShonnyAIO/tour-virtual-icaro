import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, 
  Upload, 
  Eye, 
  Settings,
  TrendingUp,
  Image,
  ArrowRight
} from 'lucide-react';

export default function DashboardHome() {
  const [stats, setStats] = useState({
    totalScenes: 0,
    totalHotspots: 0,
    totalContents: 0,
    lastUpdated: null
  });

  useEffect(() => {
    // Cargar estadísticas desde localStorage
    const savedScenes = localStorage.getItem('tourScenes');
    if (savedScenes) {
      const scenes = JSON.parse(savedScenes);
      const sceneKeys = Object.keys(scenes);
      let totalHotspots = 0;
      
      sceneKeys.forEach(sceneKey => {
        const scene = scenes[sceneKey];
        if (scene.hostSpots) {
          totalHotspots += Object.keys(scene.hostSpots).length;
        }
      });

      setStats({
        totalScenes: sceneKeys.length,
        totalHotspots: totalHotspots,
        totalContents: JSON.parse(localStorage.getItem('tourContents') || '[]').length,
        lastUpdated: new Date().toLocaleDateString('es-ES')
      });
    }
  }, []);

  const quickActions = [
    {
      title: 'Gestionar HotSpots',
      description: 'Añadir, editar o eliminar puntos interactivos',
      icon: MapPin,
      color: 'blue',
      link: '/dashboard/hotspots'
    },
    {
      title: 'Gestionar Contenidos',
      description: 'Subir y organizar URLs y contenidos',
      icon: Upload,
      color: 'green',
      link: '/dashboard/content'
    },
    {
      title: 'Vista Previa',
      description: 'Previsualizar el tour virtual',
      icon: Eye,
      color: 'purple',
      link: '/dashboard/preview'
    },
    {
      title: 'Configuración',
      description: 'Ajustes generales del tour',
      icon: Settings,
      color: 'orange',
      link: '/dashboard/settings'
    }
  ];

  const recentActivities = [
    {
      type: 'hotspot',
      action: 'Nuevo hotspot creado',
      scene: 'insideOne',
      time: 'Hace 2 horas'
    },
    {
      type: 'content',
      action: 'Contenido actualizado',
      scene: 'Galería',
      time: 'Hace 5 horas'
    },
    {
      type: 'scene',
      action: 'Escena modificada',
      scene: 'outsideOne',
      time: 'Ayer'
    }
  ];

  return (
    <div className="dashboard-home">
      <div className="welcome-section">
        <h1>Bienvenido al Panel de Administración</h1>
        <p>Gestiona tu tour virtual de ICARO de manera eficiente y profesional</p>
      </div>

      {/* Estadísticas */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon scenes">
            <Image size={24} />
          </div>
          <div className="stat-content">
            <h3>{stats.totalScenes}</h3>
            <p>Escenas Totales</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon hotspots">
            <MapPin size={24} />
          </div>
          <div className="stat-content">
            <h3>{stats.totalHotspots}</h3>
            <p>HotSpots Activos</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon contents">
            <Upload size={24} />
          </div>
          <div className="stat-content">
            <h3>{stats.totalContents}</h3>
            <p>Contenidos Subidos</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon updated">
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <h3>{stats.lastUpdated || 'Nunca'}</h3>
            <p>Última Actualización</p>
          </div>
        </div>
      </div>

      {/* Acciones Rápidas */}
      <div className="quick-actions-section">
        <div className="section-header">
          <h2>Acciones Rápidas</h2>
          <p>Herramientas esenciales para gestionar tu tour</p>
        </div>

        <div className="quick-actions-grid">
          {quickActions.map((action, index) => (
            <Link key={index} to={action.link} className="quick-action-card">
              <div className={`action-icon ${action.color}`}>
                <action.icon size={32} />
              </div>
              <div className="action-content">
                <h3>{action.title}</h3>
                <p>{action.description}</p>
              </div>
              <div className="action-arrow">
                <ArrowRight size={20} />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Actividad Reciente */}
      <div className="recent-activity-section">
        <div className="section-header">
          <h2>Actividad Reciente</h2>
          <p>Últimos cambios realizados en el tour</p>
        </div>

        <div className="activity-list">
          {recentActivities.map((activity, index) => (
            <div key={index} className="activity-item">
              <div className={`activity-icon ${activity.type}`}>
                {activity.type === 'hotspot' && <MapPin size={16} />}
                {activity.type === 'content' && <Upload size={16} />}
                {activity.type === 'scene' && <Image size={16} />}
              </div>
              <div className="activity-content">
                <h4>{activity.action}</h4>
                <p>{activity.scene}</p>
              </div>
              <div className="activity-time">
                {activity.time}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tour Rápido */}
      <div className="quick-tour-section">
        <div className="section-header">
          <h2>¿Nuevo en el Panel?</h2>
          <p>Descubre cómo aprovechar al máximo todas las funcionalidades</p>
        </div>

        <div className="tour-steps">
          <div className="tour-step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4>Gestiona HotSpots</h4>
              <p>Añade puntos interactivos a tus escenas para enriquecer la experiencia del usuario</p>
            </div>
          </div>

          <div className="tour-step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4>Organiza Contenidos</h4>
              <p>Sube y categoriza URLs, videos y otros recursos multimedia</p>
            </div>
          </div>

          <div className="tour-step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4>Previsualiza Cambios</h4>
              <p>Visualiza tu tour en tiempo real antes de publicarlo</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
