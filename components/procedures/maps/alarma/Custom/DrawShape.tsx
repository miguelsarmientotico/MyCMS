import { useMap, useMapEvents } from "react-leaflet";
import { bounds } from "./StaticData";
import L, { DrawOptions, LeafletEvent } from "leaflet";
import { parseTextArea } from 'api/Utils/ParseTextArea';
import { emptyAlarma } from "../PlaneSVG";
import { MAP_MODE_CREATE, MAP_MODE_EDITION } from "types/ConstantesShape";
interface PropsDrawShape {
  shapes: any;
  setDisplayInfoSidebar: any;
  setCurrentShape: any;
  currentShape: any;
  isDrawing: any;
  modeMap: any;
}
export const DrawShapes = ({ shapes, setDisplayInfoSidebar, setCurrentShape, currentShape, isDrawing, modeMap }: PropsDrawShape) => {
  const map = useMap();

  const isDrawEditionShape = () => {
    return isDrawing && modeMap == MAP_MODE_EDITION;
  }

  let a = 0;
  map.eachLayer((layer: any) => {
    if (a > 1)
      map.removeLayer(layer)
    a++;
  })

  console.log("render");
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

      shape?.bindPopup(parseTextArea(shapeInfo.tag));

      shape?.on('mouseover', (e: any) => {
        if (!isDrawEditionShape() || shapeInfo.id != currentShape?.id) {
          shape?.openPopup();
          shape?.setStyle({
            opacity: 1,
            fillOpacity: 0.3
          });
        }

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
    /*
    if (currentShape?.id) {
      setCurrentShape(emptyAlarma)
      setDisplayInfoSidebar(false)
    }
   */
  });




  return null;
}