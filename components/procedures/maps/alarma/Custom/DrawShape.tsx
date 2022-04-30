import { useMap, useMapEvents } from "react-leaflet";
import { bounds } from "./StaticData";
import L, { DrawOptions, LeafletEvent, Point } from "leaflet";
import { parseTextArea } from 'api/Utils/ParseTextArea';
import { emptyAlarma } from "../PlaneSVG";
import { MapMode } from "types/ConstantesShape";
import { useEffect } from "react";
interface PropsDrawShape {
  shapes: any;
  setDisplayInfoSidebar: any;
  setCurrentShape: any;
  currentShape: any;
  isDrawing: any;
  modeMap: MapMode;
}
export const DrawShapes = ({ shapes, setDisplayInfoSidebar, setCurrentShape, currentShape, isDrawing, modeMap }: PropsDrawShape) => {
  const map = useMap();

  const isDrawEditionShape = () => {
    return isDrawing && modeMap == MapMode.EDIT;
  }

  const renderMapEdit = () => {
    console.log("Render Edit");
    let a = 0;
    map.eachLayer((layer) => {
      if (a > 1) {
        map.removeLayer(layer)
      }
      a++;
    })
    map.off('click');

    if (!isDrawEditionShape()) {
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
              opacity: shapeInfo.id == currentShape?.id && !isDrawing ? 1 : 0,
              fillOpacity: shapeInfo.id == currentShape?.id && !isDrawing ? 0.3 : 0,
              fillColor: color,
              className: "animate-flicker"
            });
          }
          else if (tipo == "circle") {
            shape = L.circle(coordenadas.latlng, {
              radius: coordenadas.radius,
              color: color,
              opacity: shapeInfo.id == currentShape?.id && !isDrawing ? 1 : 0,
              fillOpacity: shapeInfo.id == currentShape?.id && !isDrawing ? 0.3 : 0,
              fillColor: color,
              className: "animate-flicker"
            });
          }

          shape?.bindPopup(parseTextArea(shapeInfo?.item_shape));

          shape?.on('mouseover', (e: any) => {

            shape?.openPopup();
            shape?.setStyle({
              opacity: 1,
              fillOpacity: 0.3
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
    let a = 0;
    map.eachLayer((layer) => {
      if (a > 1) {
        map.removeLayer(layer)
      }
      a++;
    })
    map.off('click');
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
            opacity: shapeInfo.id == currentShape?.id && !isDrawing ? 1 : 0,
            fillOpacity: shapeInfo.id == currentShape?.id && !isDrawing ? 0.3 : 0,
            fillColor: color,
            className: "animate-flicker",
          });
        }
        else if (tipo == "circle") {
          shape = L.circle(coordenadas.latlng, {
            radius: coordenadas.radius,
            color: color,
            opacity: shapeInfo.id == currentShape?.id && !isDrawing ? 1 : 0,
            fillOpacity: shapeInfo.id == currentShape?.id && !isDrawing ? 0.3 : 0,
            fillColor: color,
            className: "animate-flicker"
          });
        }

        shape?.bindPopup(parseTextArea(shapeInfo?.item_shape));


        shape?.on('mouseover', (e: any) => {
          shape?.openPopup();
          shape?.setStyle({
            opacity: 1,
            fillOpacity: 0.3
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
      setCurrentShape(emptyAlarma)

    });

  }

  const renderMapShowAll = () => {
    console.log("Render Show All");
    let a = 0;
    map.eachLayer((layer) => {
      if (a > 1) {
        map.removeLayer(layer)
      }
      a++;
    })
    map.off('click');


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
            opacity: 1,
            fillOpacity: 0.3,
            fillColor: color,
            className: "animate-flicker"
          });
        }
        else if (tipo == "circle") {
          shape = L.circle(coordenadas.latlng, {
            radius: coordenadas.radius,
            color: color,
            opacity: 1,
            fillOpacity: 0.3,
            fillColor: color,
            className: "animate-flicker"
          });
        }

        shape?.bindPopup(parseTextArea(shapeInfo?.item_shape));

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
      setCurrentShape(emptyAlarma)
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