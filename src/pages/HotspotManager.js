import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Save,
  X,
  MapPin,
  Video,
  Info
} from 'lucide-react';
import dataScene from '../helpers/dataScene';

export default function HotspotManager() {
  const [scenes, setScenes] = useState({});
  const [selectedScene, setSelectedScene] = useState('');
  const [editingHotspot, setEditingHotspot] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    id: '',
    type: 'custom',
    pitch: 0,
    yaw: 0,
    cssClass: 'hotSpotElement',
    url: '',
    text: '',
    scene: '',
    title: ''
  });

  useEffect(() => {
    // Cargar datos desde localStorage o usar datos iniciales
    const savedScenes = localStorage.getItem('tourScenes');
    if (savedScenes) {
      setScenes(JSON.parse(savedScenes));
      const sceneKeys = Object.keys(JSON.parse(savedScenes));
      if (sceneKeys.length > 0 && !selectedScene) {
        setSelectedScene(sceneKeys[0]);
      }
    } else {
      setScenes(dataScene);
      const sceneKeys = Object.keys(dataScene);
      if (sceneKeys.length > 0 && !selectedScene) {
        setSelectedScene(sceneKeys[0]);
      }
    }
  }, [selectedScene]);

  const hotspotTypes = [
    { value: 'custom', label: 'Personalizado', icon: MapPin },
    { value: 'info', label: 'Información', icon: Info },
    { value: 'scene', label: 'Cambio de Escena', icon: Eye },
  ];

  const cssClasses = [
    { value: 'hotSpotElement', label: 'Hotspot Estándar', description: 'Abre enlace externo' },
    { value: 'infoSpotElement', label: 'Hotspot de Info', description: 'Muestra información con tooltip' },
    { value: 'moveScene', label: 'Cambio de Escena', description: 'Navega a otra escena' },
    { value: 'inmersiveClass', label: 'Experiencia Inmersiva', description: 'Contenido multimedia avanzado' },
  ];

  const handleEditHotspot = (hotspotId, sceneId) => {
    const hotspot = scenes[sceneId].hostSpots[hotspotId];
    setFormData({
      id: hotspotId,
      type: hotspot.type || 'custom',
      pitch: hotspot.pitch || 0,
      yaw: hotspot.yaw || 0,
      cssClass: hotspot.cssClass || 'hotSpotElement',
      url: hotspot.url || '',
      text: hotspot.text || '',
      scene: hotspot.scene || '',
      title: hotspotId
    });
    setEditingHotspot(hotspotId);
    setShowForm(true);
  };

  const handleDeleteHotspot = (hotspotId, sceneId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este hotspot?')) {
      const updatedScenes = { ...scenes };
      delete updatedScenes[sceneId].hostSpots[hotspotId];
      setScenes(updatedScenes);
      // Guardar en localStorage
      localStorage.setItem('tourScenes', JSON.stringify(updatedScenes));
    }
  };

  const handleSaveHotspot = () => {
    const updatedScenes = { ...scenes };
    const hotspotId = formData.id || `hotspot_${Date.now()}`;
    
    if (!updatedScenes[selectedScene]) {
      updatedScenes[selectedScene] = { hostSpots: {} };
    }
    
    if (!updatedScenes[selectedScene].hostSpots) {
      updatedScenes[selectedScene].hostSpots = {};
    }

    updatedScenes[selectedScene].hostSpots[hotspotId] = {
      type: formData.type,
      pitch: parseFloat(formData.pitch),
      yaw: parseFloat(formData.yaw),
      cssClass: formData.cssClass,
      ...(formData.url && { url: formData.url }),
      ...(formData.text && { text: formData.text }),
      ...(formData.scene && { scene: formData.scene }),
    };

    setScenes(updatedScenes);
    // Guardar en localStorage
    localStorage.setItem('tourScenes', JSON.stringify(updatedScenes));
    setShowForm(false);
    setEditingHotspot(null);
    setFormData({
      id: '',
      type: 'custom',
      pitch: 0,
      yaw: 0,
      cssClass: 'hotSpotElement',
      url: '',
      text: '',
      scene: '',
      title: ''
    });
  };

  const getHotspotIcon = (cssClass) => {
    switch (cssClass) {
      case 'infoSpotElement': return <Info size={16} />;
      case 'moveScene': return <Eye size={16} />;
      case 'inmersiveClass': return <Video size={16} />;
      default: return <MapPin size={16} />;
    }
  };

  const getHotspotTypeLabel = (cssClass) => {
    const cls = cssClasses.find(c => c.value === cssClass);
    return cls ? cls.label : cssClass;
  };

  return (
    <div className="hotspot-manager">
      <div className="manager-header">
        <div className="header-content">
          <h2>Gestión de HotSpots</h2>
          <p>Administra los puntos interactivos de tu tour virtual</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
        >
          <Plus size={20} />
          Nuevo Hotspot
        </button>
      </div>

      {/* Scene Selector */}
      <div className="scene-selector">
        <label htmlFor="scene-select">Seleccionar Escena:</label>
        <select
          id="scene-select"
          value={selectedScene}
          onChange={(e) => setSelectedScene(e.target.value)}
          className="form-select"
        >
          {Object.keys(scenes).map(sceneId => (
            <option key={sceneId} value={sceneId}>
              {scenes[sceneId].title}
            </option>
          ))}
        </select>
      </div>

      {/* Hotspots List */}
      {selectedScene && scenes[selectedScene] && (
        <div className="hotspots-list">
          <h3>HotSpots en: {scenes[selectedScene].title}</h3>
          
          {Object.keys(scenes[selectedScene].hostSpots || {}).length === 0 ? (
            <div className="empty-state">
              <MapPin size={48} />
              <p>No hay hotspots en esta escena</p>
              <button 
                className="btn btn-outline"
                onClick={() => setShowForm(true)}
              >
                <Plus size={16} />
                Agregar primer hotspot
              </button>
            </div>
          ) : (
            <div className="hotspots-grid">
              {Object.entries(scenes[selectedScene].hostSpots || {}).map(([hotspotId, hotspot]) => (
                <div key={hotspotId} className="hotspot-card">
                  <div className="card-header">
                    <div className="hotspot-icon">
                      {getHotspotIcon(hotspot.cssClass)}
                    </div>
                    <div className="hotspot-info">
                      <h4>{hotspotId}</h4>
                      <span className="badge">{getHotspotTypeLabel(hotspot.cssClass)}</span>
                    </div>
                  </div>
                  
                  <div className="card-content">
                    <div className="info-row">
                      <strong>Tipo:</strong> {hotspot.type}
                    </div>
                    <div className="info-row">
                      <strong>Posición:</strong> Pitch: {hotspot.pitch}, Yaw: {hotspot.yaw}
                    </div>
                    {hotspot.url && (
                      <div className="info-row">
                        <strong>URL:</strong> 
                        <a href={hotspot.url} target="_blank" rel="noopener noreferrer">
                          {hotspot.url.length > 30 ? hotspot.url.substring(0, 30) + '...' : hotspot.url}
                        </a>
                      </div>
                    )}
                    {hotspot.text && (
                      <div className="info-row">
                        <strong>Texto:</strong> {hotspot.text}
                      </div>
                    )}
                    {hotspot.scene && (
                      <div className="info-row">
                        <strong>Escena destino:</strong> {hotspot.scene}
                      </div>
                    )}
                  </div>

                  <div className="card-actions">
                    <button 
                      className="btn btn-sm btn-outline"
                      onClick={() => handleEditHotspot(hotspotId, selectedScene)}
                    >
                      <Edit size={14} />
                      Editar
                    </button>
                    <button 
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDeleteHotspot(hotspotId, selectedScene)}
                    >
                      <Trash2 size={14} />
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Hotspot Form Modal */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editingHotspot ? 'Editar Hotspot' : 'Nuevo Hotspot'}</h3>
              <button 
                className="btn-close"
                onClick={() => {
                  setShowForm(false);
                  setEditingHotspot(null);
                }}
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label htmlFor="hotspot-title">Título/ID:</label>
                <input
                  type="text"
                  id="hotspot-title"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="Identificador del hotspot"
                />
              </div>

              <div className="form-group">
                <label htmlFor="hotspot-type">Tipo:</label>
                <select
                  id="hotspot-type"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="form-select"
                >
                  {hotspotTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="hotspot-pitch">Pitch:</label>
                  <input
                    type="number"
                    id="hotspot-pitch"
                    value={formData.pitch}
                    onChange={(e) => setFormData({...formData, pitch: e.target.value})}
                    step="0.1"
                    placeholder="Posición vertical"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="hotspot-yaw">Yaw:</label>
                  <input
                    type="number"
                    id="hotspot-yaw"
                    value={formData.yaw}
                    onChange={(e) => setFormData({...formData, yaw: e.target.value})}
                    step="0.1"
                    placeholder="Posición horizontal"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="hotspot-cssclass">Clase CSS:</label>
                <select
                  id="hotspot-cssclass"
                  value={formData.cssClass}
                  onChange={(e) => setFormData({...formData, cssClass: e.target.value})}
                  className="form-select"
                >
                  {cssClasses.map(cls => (
                    <option key={cls.value} value={cls.value}>
                      {cls.label} - {cls.description}
                    </option>
                  ))}
                </select>
              </div>

              {formData.cssClass !== 'moveScene' && (
                <div className="form-group">
                  <label htmlFor="hotspot-url">URL:</label>
                  <input
                    type="url"
                    id="hotspot-url"
                    value={formData.url}
                    onChange={(e) => setFormData({...formData, url: e.target.value})}
                    placeholder="https://ejemplo.com"
                  />
                </div>
              )}

              {formData.cssClass === 'moveScene' && (
                <div className="form-group">
                  <label htmlFor="hotspot-scene">Escena destino:</label>
                  <select
                    id="hotspot-scene"
                    value={formData.scene}
                    onChange={(e) => setFormData({...formData, scene: e.target.value})}
                    className="form-select"
                  >
                    <option value="">Seleccionar escena</option>
                    {Object.keys(scenes)
                      .filter(sceneId => sceneId !== selectedScene)
                      .map(sceneId => (
                        <option key={sceneId} value={sceneId}>
                          {scenes[sceneId].title}
                        </option>
                      ))}
                  </select>
                </div>
              )}

              {formData.cssClass === 'infoSpotElement' && (
                <div className="form-group">
                  <label htmlFor="hotspot-text">Texto informativo:</label>
                  <textarea
                    id="hotspot-text"
                    value={formData.text}
                    onChange={(e) => setFormData({...formData, text: e.target.value})}
                    placeholder="Texto que se mostrará en el hotspot"
                    rows="3"
                  />
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button 
                className="btn btn-outline"
                onClick={() => {
                  setShowForm(false);
                  setEditingHotspot(null);
                }}
              >
                Cancelar
              </button>
              <button 
                className="btn btn-primary"
                onClick={handleSaveHotspot}
              >
                <Save size={16} />
                {editingHotspot ? 'Actualizar' : 'Crear'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
