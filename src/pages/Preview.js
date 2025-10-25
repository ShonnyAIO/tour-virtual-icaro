import React, { useState, useEffect } from 'react';
import { Pannellum } from 'pannellum-react';
import { ArrowLeft, Eye, Info } from 'lucide-react';
import dataScene from '../helpers/dataScene';

export default function Preview() {
  const [scenes, setScenes] = useState(dataScene);
  const [currentScene, setCurrentScene] = useState('insideOne');
  const [previousScenes, setPreviousScenes] = useState([]);
  const [showHotspotInfo, setShowHotspotInfo] = useState(null);

  useEffect(() => {
    // Cargar datos desde localStorage
    const savedScenes = localStorage.getItem('tourScenes');
    if (savedScenes) {
      setScenes(JSON.parse(savedScenes));
    }
  }, []);

  const hotSpots = (element, i) => {
    if ((element.cssClass === 'hotSpotElement') || (element.cssClass === 'inmersiveClass')) {
      return (
        <Pannellum.Hotspot
          key={i}
          type={element.type}
          pitch={element.pitch}
          yaw={element.yaw}
          cssClass={element.cssClass}
          handleClick={() => {
            if (element.url) {
              window.open(element.url, "_blank");
            }
            setShowHotspotInfo({
              type: 'link',
              title: 'Enlace Externo',
              url: element.url,
              description: 'Este hotspot abre un enlace externo en una nueva pestaña.'
            });
          }}
        />
      );
    }

    if (element.cssClass === 'moveScene') {
      return (
        <Pannellum.Hotspot
          key={i}
          type={element.type}
          pitch={element.pitch}
          yaw={element.yaw}
          cssClass={element.cssClass}
          handleClick={() => {
            setPreviousScenes(prev => [...prev, currentScene]);
            setCurrentScene(element.scene);
            setShowHotspotInfo({
              type: 'scene',
              title: 'Cambio de Escena',
              scene: element.scene,
              description: `Navegando a la escena: ${scenes[element.scene]?.title || element.scene}`
            });
          }}
        />
      );
    }

    if (element.cssClass === 'infoSpotElement') {
      return (
        <Pannellum.Hotspot
          key={i}
          type={element.type}
          pitch={element.pitch}
          yaw={element.yaw}
          text={element.text}
          URL={element.url}
          handleClick={() => {
            setShowHotspotInfo({
              type: 'info',
              title: 'Información',
              text: element.text,
              url: element.url,
              description: element.text || 'Hotspot informativo'
            });
          }}
        />
      );
    }

    return null;
  };

  const handleGoBack = () => {
    if (previousScenes.length > 0) {
      const prevScene = previousScenes[previousScenes.length - 1];
      const newPrevious = previousScenes.slice(0, -1);
      setPreviousScenes(newPrevious);
      setCurrentScene(prevScene);
    }
  };

  const handleReset = () => {
    setCurrentScene('insideOne');
    setPreviousScenes([]);
  };

  const scene = scenes[currentScene];

  return (
    <div className="preview-container">
      <div className="preview-header">
        <div className="header-left">
          <h2>Vista Previa del Tour Virtual</h2>
          <p>Previsualiza tu tour virtual y prueba los hotspots interactivos</p>
        </div>
        <div className="header-right">
          <div className="scene-info">
            <span className="current-scene">
              <Eye size={16} />
              {scene?.title || 'Escena actual'}
            </span>
          </div>
        </div>
      </div>

      <div className="preview-content">
        <div className="pannellum-container">
          <Pannellum
            width={'100%'}
            height={'600px'}
            title={scene?.title || 'Tour Virtual ICARO'}
            image={scene?.image}
            pitch={scene?.pitch || 0}
            yaw={scene?.yaw || 0}
            hfov={scene?.hfov || 100}
            autoLoad
            showControls={true}
            showFullscreenCtrl={true}
            showZoomCtrl={true}
            orientationOnByDefault={false}
            hotspotDebug={false}
          >
            {Object.values(scene?.hostSpots || {}).map((element, i) =>
              hotSpots(element, i)
            )}
          </Pannellum>

          {/* Navigation Controls */}
          <div className="preview-controls">
            {previousScenes.length > 0 && (
              <button 
                className="control-btn back-btn"
                onClick={handleGoBack}
                title="Volver a la escena anterior"
              >
                <ArrowLeft size={20} />
                <span>Volver</span>
              </button>
            )}
            
            <button 
              className="control-btn reset-btn"
              onClick={handleReset}
              title="Reiniciar tour"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                <path d="M3 3v5h5"/>
              </svg>
              <span>Reiniciar</span>
            </button>
          </div>
        </div>

        {/* Scene Information Panel */}
        <div className="info-panel">
          <div className="panel-section">
            <h3>Información de la Escena</h3>
            <div className="scene-details">
              <div className="detail-row">
                <strong>Nombre:</strong>
                <span>{scene?.title || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <strong>ID:</strong>
                <span>{currentScene}</span>
              </div>
              <div className="detail-row">
                <strong>Total Hotspots:</strong>
                <span>{Object.keys(scene?.hostSpots || {}).length}</span>
              </div>
              <div className="detail-row">
                <strong>Configuración:</strong>
                <span>
                  Pitch: {scene?.pitch?.toFixed(2) || 0}, 
                  Yaw: {scene?.yaw?.toFixed(2) || 0}, 
                  HFOV: {scene?.hfov || 100}
                </span>
              </div>
            </div>
          </div>

          <div className="panel-section">
            <h3>Hotspots en esta Escena</h3>
            <div className="hotspots-list">
              {Object.keys(scene?.hostSpots || {}).length === 0 ? (
                <p className="no-hotspots">No hay hotspots en esta escena</p>
              ) : (
                Object.entries(scene?.hostSpots || {}).map(([hotspotId, hotspot]) => (
                  <div key={hotspotId} className="hotspot-item">
                    <div className="hotspot-item-header">
                      <span className="hotspot-id">{hotspotId}</span>
                      <span className={`hotspot-type ${hotspot.cssClass}`}>
                        {hotspot.cssClass === 'hotSpotElement' && 'Enlace'}
                        {hotspot.cssClass === 'moveScene' && 'Navegación'}
                        {hotspot.cssClass === 'infoSpotElement' && 'Información'}
                        {hotspot.cssClass === 'inmersiveClass' && 'Inmersivo'}
                      </span>
                    </div>
                    <div className="hotspot-item-details">
                      <small>
                        Posición: {hotspot.pitch?.toFixed(1)}, {hotspot.yaw?.toFixed(1)}
                      </small>
                      {hotspot.url && (
                        <small>
                          URL: {hotspot.url.length > 30 ? hotspot.url.substring(0, 30) + '...' : hotspot.url}
                        </small>
                      )}
                      {hotspot.text && (
                        <small>
                          Texto: {hotspot.text.length > 30 ? hotspot.text.substring(0, 30) + '...' : hotspot.text}
                        </small>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="panel-section">
            <h3>Navegación</h3>
            <div className="navigation-info">
              <p><strong>Escenas disponibles:</strong></p>
              <div className="scene-list">
                {Object.keys(scenes).map(sceneId => (
                  <button
                    key={sceneId}
                    className={`scene-btn ${sceneId === currentScene ? 'active' : ''}`}
                    onClick={() => {
                      if (sceneId !== currentScene) {
                        setPreviousScenes(prev => [...prev, currentScene]);
                        setCurrentScene(sceneId);
                      }
                    }}
                  >
                    {scenes[sceneId]?.title || sceneId}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hotspot Info Modal */}
      {showHotspotInfo && (
        <div className="info-modal-overlay" onClick={() => setShowHotspotInfo(null)}>
          <div className="info-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">
                <Info size={20} />
                <h3>{showHotspotInfo.title}</h3>
              </div>
              <button 
                className="close-btn"
                onClick={() => setShowHotspotInfo(null)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <p>{showHotspotInfo.description}</p>
              {showHotspotInfo.url && (
                <div className="modal-url">
                  <strong>URL:</strong>
                  <a 
                    href={showHotspotInfo.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    {showHotspotInfo.url}
                  </a>
                </div>
              )}
              {showHotspotInfo.text && (
                <div className="modal-text">
                  <strong>Texto:</strong>
                  <p>{showHotspotInfo.text}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
