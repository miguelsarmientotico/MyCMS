import { useMap, useMapEvents } from "react-leaflet";
import { bounds } from "./StaticData";
import L, { DrawOptions, LeafletEvent, Point } from "leaflet";
import { parseText, parseTextArea } from 'api/Utils/ParseTextArea';
import { MapMode, SHAPE_FILL_OPACITY, SHAPE_OPACITY } from "types/ConstantesShape";
import { useEffect } from "react";
import { ShapePfd } from "types/map/Pfd";
import { emptyShapePfd } from "hooks/maps/HookPfd";

interface PropsDrawShape {
  shapes: ShapePfd[];
  setDisplayInfoSidebar: any;
  setCurrentShape: any;
  currentShape: ShapePfd;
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
              opacity: shapeInfo.id == currentShape?.id && !isDrawing ? SHAPE_OPACITY: 0,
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
      setCurrentShape(emptyShapePfd)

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
      setCurrentShape(emptyShapePfd)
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



  return null;
}