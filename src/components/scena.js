import React, { useState, useEffect } from "react";
import { Pannellum } from "pannellum-react";
import { Settings, RotateCcw, CornerDownLeft } from 'lucide-react';
import { transformScenes } from "../helpers/dataScene";

export default function Scene() {
    const [scenes, setScenes] = useState({});
    const [scene, setScene] = useState({});
    const [sceneName, setsceneName] = useState('insideOne');
    const [previosScene, setPreviosScene] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);
                
                // Primero intentamos cargar desde localStorage
                const savedScenes = localStorage.getItem('tourScenes');
                if (savedScenes) {
                    const parsedScenes = JSON.parse(savedScenes);
                    setScenes(parsedScenes);
                    setScene(parsedScenes['insideOne'] || {});
                } else {

                    // Luego hacemos la petición a la API
                    const response = await fetch('http://localhost:3000/api/scenes/origin');
                    
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }
                    
                    const data = await response.json();

                    // Transformamos los datos usando la función transformScenes
                    const transformedScenes = transformScenes(data.data);
                    console.log('Transformed scenes:', transformedScenes);
                    
                    // Actualizamos el estado con los datos transformados
                    if (Object.keys(transformedScenes).length > 0) {
                        const firstSceneKey = Object.keys(transformedScenes)[0];
                        setScenes(transformedScenes);
                        setScene(transformedScenes[firstSceneKey] || {});
                        
                        // Guardamos en localStorage para futuras cargas
                        localStorage.setItem('tourScenes', JSON.stringify(transformedScenes));
                    }
                    
                }

            } catch (error) {
                console.error('Error fetching data:', error);
                setError(error.message);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    // Mostrar estado de carga
    if (isLoading) {
        return <div>Cargando escenas...</div>;
    }

    // Mostrar error si lo hay
    if (error) {
        return <div>Error al cargar las escenas: {error}</div>;
    }

    const hotSpots = (element, i) => {

        if ((element.cssClass === 'hotSpotElement') || (element.cssClass === 'inmersiveClass') ) return (
            <Pannellum.Hotspot
                key={i}
                type={element.type}
                pitch={element.pitch}
                yaw={element.yaw}
                cssClass={element.cssClass}
                handleClick={() => {
                    window.open(element.url, "_blank");
                }}
            />
        );

        else if (element.cssClass === 'moveScene') return (
            <Pannellum.Hotspot
                key={i}
                type={element.type}
                pitch={element.pitch}
                yaw={element.yaw}
                cssClass={element.cssClass}
                handleClick={() => {
                    setPreviosScene(previosScene => [...previosScene, element.scene]);
                    setsceneName(element.scene);
                    setScene(scenes[element.scene]);
                }}
            />
        );
             


        if (element.cssClass === 'infoSpotElement') return (
            <Pannellum.Hotspot
                key={i}
                type={element.type}
                pitch={element.pitch}
                yaw={element.yaw}
                text={element.text}
                URL={element.url}
            />
        );
    }


    return (
        <>
                <Pannellum
                    width={'100%'}
                    height={'100vh'}
                    title={scene.title}
                    image={scene.image}
                    pitch={scene.pitch}
                    yaw={scene.yaw}
                    hfov={scene.hfov}
                    autoLoad
                    showControls={false}
                    showFullscreenCtrl={false}
                    showZoomCtrl={false}
                    orientationOnByDefault={true}
                    hotspotDebug={false}
                >
                    {
                        Object.values(scene.hostSpots).map((element, i) =>
                            hotSpots(element, i)
                        )
                    }
                </Pannellum>

            {(previosScene.length > 0) ? <div className="return-recorrido" onClick={() => {

                if (previosScene[previosScene.length - 1] === sceneName) {
                    previosScene.pop();
                }

                if (previosScene.length > 0) {
                    const prevSceneName = previosScene.pop();
                    setScene(scenes[prevSceneName]);
                } else {
                    setScene(scenes['insideOne']);
                }

            }}>
                <CornerDownLeft size={24} />
            </div> : ''}

            <div className="reset-recorrido" onClick={() => {
                setPreviosScene([]);
                setScene(scenes['insideOne']);
            }}>
                <RotateCcw size={24} />
            </div>
            
            <a href="/debug" className="admin-btn" onClick={(e) => {
                e.preventDefault();
                window.location.href = '/debug';
            }}>
                <Settings size={24} />
            </a>
        </>
    );
}