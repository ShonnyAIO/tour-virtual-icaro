// import insideOne from '../images/ICARO_1.jpg';
// import insideTest from '../images/SALA_2.jpg';
import insideTwo from '../images/SALA_1.jpg'; 
import pasilloDos from '../images/PASILLO_2.jpg';

/**
 * Transforms scene data by replacing numeric keys with their id_scene values
 * @param {Object} scenes - The scenes object with numeric keys
 * @returns {Object} New object with id_scene as keys
 */
export const transformScenes = (scenes) => {
  return Object.values(scenes).reduce((acc, scene) => {
    if (scene && scene.id_scene) {
      acc[scene.id_scene] = { ...scene };
    }
    return acc;
  }, {});
};

const Scene = {
    insideOne: {
        title : "Sala STEM",
        image : "https://pub-88d3a8d734c4456ebc5ad4277ae54884.r2.dev/SALA_1.jpg",
        pitch : -4.294711748894169,
        yaw : -22.505222725306716,
        hfov : 200,
        hostSpots : {
            pasillo_2_scene : {
                type : 'custom',
                pitch :-5.967546874205235,
                yaw : -46.1698115182981,
                scene : 'insideTwo',
                cssClass :'moveScene'
            },
        }
    }, 
    pasillo2 : {
        title : "Pasillo ICARO",
        image : pasilloDos,
        pitch : -4.294711748894169,
        yaw : -22.505222725306716,
        hfov: 200,
        hostSpots:{
            primer_punto : {
                type: 'custom',
                pitch : -2.878806796347889,
                yaw :  -19.20670989114869,
                scene : 'insideOne',
                cssClass : 'moveScene'
            },
            segundo_punto : {
                type:'custom',
                pitch :-4.500891359210941,
                yaw :24.88489381500314,
                scene:'insideTwo',
                cssClass:'moveScene',
            }
        }
    }, 
    insideTwo: {
        title : "Sala ICARO",
        image: insideTwo,
        pitch : -4.294711748894169,
        yaw : -22.505222725306716,
        hfov: 200,
        hostSpots:{
            primer_punto : {
                type: 'custom',
                pitch : -4.335589370748943,
                yaw :  -56.42130847445762,
                scene : 'pasillo2',
                cssClass : 'moveScene'
            }
        }
    },
};

export default Scene;