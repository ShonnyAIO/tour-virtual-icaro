import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  ExternalLink,
  Video,
  Image,
  FileText,
  Globe,
  Save,
  X,
  Upload
} from 'lucide-react';

export default function ContentManager() {
  const [contents, setContents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingContent, setEditingContent] = useState(null);
  const [formData, setFormData] = useState({
    id: '',
    title: '',
    url: '',
    type: 'link',
    category: 'general',
    description: '',
    thumbnail: ''
  });

  const contentTypes = [
    { value: 'link', label: 'Enlace Externo', icon: ExternalLink },
    { value: 'video', label: 'Video', icon: Video },
    { value: 'image', label: 'Imagen', icon: Image },
    { value: 'document', label: 'Documento', icon: FileText },
    { value: 'interactive', label: 'Contenido Interactivo', icon: Globe },
  ];

  const categories = [
    { value: 'general', label: 'General' },
    { value: 'educativo', label: 'Educativo' },
    { value: 'promocional', label: 'Promocional' },
    { value: 'tecnico', label: 'Técnico' },
    { value: 'inmersivo', label: 'Inmersivo' },
  ];

  useEffect(() => {
    // Cargar contenidos desde localStorage o datos de ejemplo
    const savedContents = localStorage.getItem('tour-contents');
    if (savedContents) {
      setContents(JSON.parse(savedContents));
    } else {
      // Datos de ejemplo iniciales
      setContents([
        {
          id: '1',
          title: 'Video Guía ICARO',
          url: 'https://youtu.be/FVtBk4OrzcA',
          type: 'video',
          category: 'educativo',
          description: 'Video explicativo sobre las instalaciones de ICARO',
          thumbnail: '',
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          title: 'Sala Inmersiva FrameVR',
          url: 'https://framevr.io/cme-microscopia-mincyt',
          type: 'interactive',
          category: 'inmersivo',
          description: 'Experiencia de realidad virtual para microscopia',
          thumbnail: '',
          createdAt: new Date().toISOString()
        },
        {
          id: '3',
          title: 'Catálogo de Equipos',
          url: 'https://articulo.mercadolibre.com.ve/MLV-561942865-computadora-dell-cpu-intel-i5-8gb-500gb-optiplex-tienda-_JM',
          type: 'link',
          category: 'tecnico',
          description: 'Especificaciones técnicas de los equipos disponibles',
          thumbnail: '',
          createdAt: new Date().toISOString()
        }
      ]);
    }
  }, []);

  const saveContents = (newContents) => {
    setContents(newContents);
    localStorage.setItem('tour-contents', JSON.stringify(newContents));
  };

  const handleSaveContent = () => {
    const newContent = {
      ...formData,
      id: editingContent || Date.now().toString(),
      updatedAt: new Date().toISOString(),
      ...(editingContent ? {} : { createdAt: new Date().toISOString() })
    };

    if (editingContent) {
      saveContents(contents.map(c => c.id === editingContent ? newContent : c));
    } else {
      saveContents([...contents, newContent]);
    }

    setShowForm(false);
    setEditingContent(null);
    setFormData({
      id: '',
      title: '',
      url: '',
      type: 'link',
      category: 'general',
      description: '',
      thumbnail: ''
    });
  };

  const handleEditContent = (content) => {
    setFormData(content);
    setEditingContent(content.id);
    setShowForm(true);
  };

  const handleDeleteContent = (contentId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este contenido?')) {
      saveContents(contents.filter(c => c.id !== contentId));
    }
  };

  const getContentIcon = (type) => {
    const contentType = contentTypes.find(t => t.value === type);
    const Icon = contentType ? contentType.icon : ExternalLink;
    return <Icon size={20} />;
  };

  const getTypeLabel = (type) => {
    const contentType = contentTypes.find(t => t.value === type);
    return contentType ? contentType.label : type;
  };

  const getCategoryLabel = (category) => {
    const cat = categories.find(c => c.value === category);
    return cat ? cat.label : category;
  };

  const filteredContents = contents.filter(content => {
    if (!formData.category) return true;
    return content.category === formData.category;
  });

  return (
    <div className="content-manager">
      <div className="manager-header">
        <div className="header-content">
          <h2>Gestión de Contenidos</h2>
          <p>Administra los enlaces y recursos multimedia del tour virtual</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
        >
          <Plus size={20} />
          Nuevo Contenido
        </button>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-group">
          <label htmlFor="category-filter">Filtrar por categoría:</label>
          <select
            id="category-filter"
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
            className="form-select"
          >
            {categories.map(category => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>

        <div className="content-stats">
          <div className="stat-card">
            <span className="stat-number">{contents.length}</span>
            <span className="stat-label">Total Contenidos</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">
              {contents.filter(c => c.type === 'video').length}
            </span>
            <span className="stat-label">Videos</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">
              {contents.filter(c => c.type === 'interactive').length}
            </span>
            <span className="stat-label">Interactivos</span>
          </div>
        </div>
      </div>

      {/* Contents List */}
      <div className="contents-list">
        {filteredContents.length === 0 ? (
          <div className="empty-state">
            <Upload size={48} />
            <p>No hay contenidos disponibles</p>
            <button 
              className="btn btn-outline"
              onClick={() => setShowForm(true)}
            >
              <Plus size={16} />
              Agregar primer contenido
            </button>
          </div>
        ) : (
          <div className="contents-grid">
            {filteredContents.map(content => (
              <div key={content.id} className="content-card">
                <div className="card-header">
                  <div className="content-icon">
                    {getContentIcon(content.type)}
                  </div>
                  <div className="content-info">
                    <h4>{content.title}</h4>
                    <div className="content-meta">
                      <span className="badge type-badge">
                        {getTypeLabel(content.type)}
                      </span>
                      <span className="badge category-badge">
                        {getCategoryLabel(content.category)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="card-content">
                  <p className="content-description">{content.description}</p>
                  
                  <div className="content-url">
                    <ExternalLink size={14} />
                    <a 
                      href={content.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="url-link"
                    >
                      {content.url.length > 40 
                        ? content.url.substring(0, 40) + '...' 
                        : content.url
                      }
                    </a>
                  </div>

                  <div className="content-dates">
                    <small>
                      Creado: {new Date(content.createdAt).toLocaleDateString()}
                    </small>
                    {content.updatedAt && (
                      <small>
                        Actualizado: {new Date(content.updatedAt).toLocaleDateString()}
                      </small>
                    )}
                  </div>
                </div>

                <div className="card-actions">
                  <button 
                    className="btn btn-sm btn-outline"
                    onClick={() => handleEditContent(content)}
                  >
                    <Edit size={14} />
                    Editar
                  </button>
                  <button 
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDeleteContent(content.id)}
                  >
                    <Trash2 size={14} />
                    Eliminar
                  </button>
                  <a 
                    href={content.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-primary"
                  >
                    <ExternalLink size={14} />
                    Ver
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Content Form Modal */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editingContent ? 'Editar Contenido' : 'Nuevo Contenido'}</h3>
              <button 
                className="btn-close"
                onClick={() => {
                  setShowForm(false);
                  setEditingContent(null);
                }}
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label htmlFor="content-title">Título:</label>
                <input
                  type="text"
                  id="content-title"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="Título del contenido"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="content-url">URL:</label>
                <input
                  type="url"
                  id="content-url"
                  value={formData.url}
                  onChange={(e) => setFormData({...formData, url: e.target.value})}
                  placeholder="https://ejemplo.com"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="content-type">Tipo:</label>
                  <select
                    id="content-type"
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="form-select"
                  >
                    {contentTypes.map(type => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="content-category">Categoría:</label>
                  <select
                    id="content-category"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="form-select"
                  >
                    {categories.map(category => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="content-description">Descripción:</label>
                <textarea
                  id="content-description"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Descripción breve del contenido"
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label htmlFor="content-thumbnail">URL de miniatura (opcional):</label>
                <input
                  type="url"
                  id="content-thumbnail"
                  value={formData.thumbnail}
                  onChange={(e) => setFormData({...formData, thumbnail: e.target.value})}
                  placeholder="https://ejemplo.com/imagen.jpg"
                />
              </div>
            </div>

            <div className="modal-footer">
              <button 
                className="btn btn-outline"
                onClick={() => {
                  setShowForm(false);
                  setEditingContent(null);
                }}
              >
                Cancelar
              </button>
              <button 
                className="btn btn-primary"
                onClick={handleSaveContent}
                disabled={!formData.title || !formData.url}
              >
                <Save size={16} />
                {editingContent ? 'Actualizar' : 'Crear'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
