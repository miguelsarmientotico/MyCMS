import { useMap, useMapEvents } from "react-leaflet";
import { bounds } from "./StaticData";
import L, { DrawOptions, LeafletEvent } from "leaflet";
import { parseText, parseTextArea } from 'api/Utils/ParseTextArea';
import { useEffect } from "react";
import { emptyEnclavamiento } from "../PlaneSVG";
import { MapMode, SHAPE_FILL_OPACITY, SHAPE_OPACITY } from "types/ConstantesShape";
interface PropsDrawShape {
  shapes: any[];
  setDisplayInfoSidebar: any;
  setCurrentShape: any;
  currentShape: any;
  isDrawing: boolean;
  modeMap: MapMode;
}
export const DrawShapes = ({ shapes, setDisplayInfoSidebar, setCurrentShape, currentShape, isDrawing, modeMap }: PropsDrawShape) => {
  const map = useMap();
  const resetMap = () => {
    let a = 0;
    map.eachLayer((layer) => {
      if (a > 1) {
        map.removeLayer(layer)
      }
      a++;
    })
    map.off('click');
  }
  const renderMapEdit = () => {
    console.log("Render Edit");
    resetMap();
    drawChildrens();
    if (!isDrawing) {
      shapes?.map(shapeInfo => {
        let shape: L.Polygon | L.Circle | null = null;

        if (shapeInfo) {
          let tipo;
          let coordenadas;
          if (shapeInfo?.map_id) {
            tipo = shapeInfo?.coordinates_shape?.type;
            coordenadas = JSON.parse(shapeInfo?.coordinates_shape?.shape);
          }
          else {
            let json = shapeInfo.coordinates_shape;
            tipo = json.type;
            coordenadas = JSON.parse(json.shape);
          }
          // let color = "#" + e?.color //ColorPicker
          let color = shapeInfo?.color_shape //React-color no necesita #

          if (tipo == "polygon" || tipo == "rectangle") {
            shape = L.polygon(coordenadas, {
              color: color,
              opacity: shapeInfo.id == currentShape?.id && !isDrawing ? SHAPE_OPACITY : 0,
              fillOpacity: shapeInfo.id == currentShape?.id && !isDrawing ? SHAPE_FILL_OPACITY : 0,
              fillColor: color,
              className: "animate-flicker"
            });
          }
          else if (tipo == "circle") {
            shape = L.circle(coordenadas.latlng, {
              radius: coordenadas.radius,
              color: color,
              opacity: shapeInfo.id == currentShape?.id && !isDrawing ? SHAPE_OPACITY : 0,
              fillOpacity: shapeInfo.id == currentShape?.id && !isDrawing ? SHAPE_FILL_OPACITY : 0,
              fillColor: color,
              className: "animate-flicker"
            });
          }

          shape?.bindPopup(parseText(shapeInfo?.item_shape)); "No acepta numeros"

          shape?.on('mouseover', (e: any) => {

            shape?.openPopup();
            shape?.setStyle({
              opacity: SHAPE_OPACITY,
              fillOpacity: SHAPE_FILL_OPACITY
            });


          })

          shape?.on('mouseout', (e: any) => {
            shape?.closePopup();
            if (!(shapeInfo.id == currentShape?.id && !isDrawing)) {

              shape?.setStyle({
                opacity: 0,
                fillOpacity: 0
              });
            }

          })
          shape?.on('click', () => {
            setDisplayInfoSidebar(true)
            setCurrentShape(shapeInfo);
          })
          shape?.addTo(map);
        }
      })
    }
    map.on('click', () => {
      /* Deselecciona el shape Seleccionado*/
      console.log("Mode Map", modeMap);
      setDisplayInfoSidebar(false);

    });

  }
  const renderMapCreate = () => {
    console.log("Render Create");
    resetMap();
    drawChildrens();

    shapes?.map((shapeInfo: any) => {
      let shape: L.Polygon | L.Circle | null = null;

      if (shapeInfo) {
        let tipo;
        let coordenadas;
        if (shapeInfo?.map_id) {
          tipo = shapeInfo?.coordinates_shape?.type;
          coordenadas = JSON.parse(shapeInfo?.coordinates_shape?.shape);
        }
        else {
          let json = shapeInfo.coordinates_shape;
          tipo = json.type;
          coordenadas = JSON.parse(json.shape);
        }
        // let color = "#" + e?.color //ColorPicker
        let color = shapeInfo?.color_shape //React-color no necesita #

        if (tipo == "polygon" || tipo == "rectangle") {
          shape = L.polygon(coordenadas, {
            color: color,
            opacity: shapeInfo.id == currentShape?.id && !isDrawing ? SHAPE_OPACITY : 0,
            fillOpacity: shapeInfo.id == currentShape?.id && !isDrawing ? SHAPE_FILL_OPACITY : 0,
            fillColor: color,
            className: "animate-flicker",
          });
        }
        else if (tipo == "circle") {
          shape = L.circle(coordenadas.latlng, {
            radius: coordenadas.radius,
            color: color,
            opacity: shapeInfo.id == currentShape?.id && !isDrawing ? SHAPE_OPACITY : 0,
            fillOpacity: shapeInfo.id == currentShape?.id && !isDrawing ? SHAPE_FILL_OPACITY : 0,
            fillColor: color,
            className: "animate-flicker"
          });
        }

        shape?.bindPopup(parseText(shapeInfo?.item_shape));


        shape?.on('mouseover', (e: any) => {
          shape?.openPopup();
          shape?.setStyle({
            opacity: SHAPE_OPACITY,
            fillOpacity: SHAPE_FILL_OPACITY
          });

        })

        shape?.on('mouseout', (e: any) => {
          shape?.closePopup();
          if (!(shapeInfo.id == currentShape?.id && !isDrawing)) {
            shape?.setStyle({
              opacity: 0,
              fillOpacity: 0
            });
          }

        })
        shape?.on('click', () => {
          setDisplayInfoSidebar(true)
          setCurrentShape(shapeInfo);
        })
        shape?.addTo(map);
      }
    })



    map.on('click', () => {
      /* Deselecciona el shape Seleccionado*/
      console.log("Mode Map", modeMap);
      setDisplayInfoSidebar(false);
      setCurrentShape(emptyEnclavamiento)

    });

  }

  const renderMapShowAll = () => {
    console.log("Render Show All");
    resetMap();

    shapes?.map((shapeInfo: any) => {
      let shape: L.Polygon | L.Circle | null = null;
      if (shapeInfo) {
        let tipo;
        let coordenadas;
        if (shapeInfo?.map_id) {
          tipo = shapeInfo?.coordinates_shape?.type;
          coordenadas = JSON.parse(shapeInfo?.coordinates_shape?.shape);
        }
        else {
          let json = shapeInfo.coordinates_shape;
          tipo = json.type;
          coordenadas = JSON.parse(json.shape);
        }
        // let color = "#" + e?.color //ColorPicker
        let color = shapeInfo?.color_shape //React-color no necesita #

        if (tipo == "polygon" || tipo == "rectangle") {
          shape = L.polygon(coordenadas, {
            color: color,
            opacity: SHAPE_OPACITY,
            fillOpacity: SHAPE_FILL_OPACITY,
            fillColor: color,
            className: "animate-flicker"
          });
        }
        else if (tipo == "circle") {
          shape = L.circle(coordenadas.latlng, {
            radius: coordenadas.radius,
            color: color,
            opacity: SHAPE_OPACITY,
            fillOpacity: SHAPE_FILL_OPACITY,
            fillColor: color,
            className: "animate-flicker"
          });
        }

        shape?.bindPopup(parseText(shapeInfo?.item_shape));

        shape?.on('mouseover', (e: any) => {
          shape?.openPopup();
        })
        shape?.on('mouseout', (e: any) => {
          shape?.closePopup();
        })

        shape?.on('click', () => {
          setDisplayInfoSidebar(true)
          setCurrentShape(shapeInfo);
        })
        shape?.addTo(map);
      }
    })

    map.on('click', () => {
      /* Deselecciona el shape Seleccionado*/
      console.log("Mode Map", modeMap);
      setDisplayInfoSidebar(false);
      setCurrentShape(emptyEnclavamiento)
    });

  }

  //Editar
  useEffect(() => {
    if (modeMap == MapMode.EDIT) {
      renderMapEdit();
    }
  }, [shapes, currentShape, isDrawing, modeMap]);
  //Create
  useEffect(() => {
    if (modeMap == MapMode.CREATE) {
      renderMapCreate();
    }
  }, [shapes, currentShape, isDrawing, modeMap]);

  // Show All
  useEffect(() => {
    if (modeMap == MapMode.SHOW_ALL) {
      renderMapShowAll();
    }
  }, [shapes, modeMap]);


  const drawChildrens = ()=>{
    if(!isDrawing){
      dibujarHijos(currentShape);
    }
  }
  const dibujarHijos = (shapeParent: any) => {
    shapeParent?.child_shapes?.map((e: any) => {
      let shape: L.Polygon | L.Circle | null = null;
      if (e) {
        let tipo;
        let coordenadas;
        if (e?.map_id) {
          tipo = e?.coordinates_shape?.type;
          coordenadas = JSON.parse(e?.coordinates_shape?.shape);
        }
        else {
          let json = e.coordinates_shape;
          tipo = json.type;
          coordenadas = JSON.parse(json.shape);
        }
        // let color = "#" + e?.color //ColorPicker
        let color = e?.color_shape //React-color no necesita #

        if (tipo == "polygon" || tipo == "rectangle") {
          shape = L.polygon(coordenadas, {
            color: color,
            opacity: 1,
            fillColor: color,
            fillOpacity: 0.3,
            className: "animate-flicker"
          });
        }
        else if (tipo == "circle") {
          shape = L.circle(coordenadas.latlng, {
            radius: coordenadas.radius,
            color: color,
            opacity: 1,
            fillColor: color,
            fillOpacity: 0.3,
            className: "animate-flicker"
          });
        }

        shape?.bindPopup(e.tag);



        shape?.addTo(map);
      }

    })
  }

  return null;
}