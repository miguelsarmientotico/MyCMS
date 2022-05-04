import { useMap, useMapEvents } from "react-leaflet";
import { bounds } from "./StaticData";
import L, { DrawOptions, LeafletEvent } from "leaflet";
import { parseText, parseTextArea } from 'api/Utils/ParseTextArea';
import { useEffect } from "react";
import { emptyEnclavamiento } from "../PlaneSVG";
import { SHAPE_FILL_OPACITY, SHAPE_OPACITY } from "types/ConstantesShape";
interface PropsDrawShape {
  shapes: any[];
  setDisplayInfoSidebar: any;
  setCurrentShape: any;
  currentShape: any;
}
export const DrawShapes = ({ shapes, setDisplayInfoSidebar, setCurrentShape, currentShape }: PropsDrawShape) => {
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

  const renderMapCreate = () => {
    resetMap();
    dibujarHijos(currentShape);
    shapes?.map((e: any) => {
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
            opacity: e.id == currentShape?.id ? SHAPE_OPACITY : 0,
            fillOpacity: e.id == currentShape?.id ? SHAPE_FILL_OPACITY : 0,
            fillColor: color,
            className: "animate-flicker"
          });
        }
        else if (tipo == "circle") {
          shape = L.circle(coordenadas.latlng, {
            radius: coordenadas.radius,
            color: color,
            opacity: e.id == currentShape?.id ? SHAPE_OPACITY : 0,
            fillOpacity: e.id == currentShape?.id ? SHAPE_FILL_OPACITY : 0,
            fillColor: color,
            className: "animate-flicker"
          });
        }

        shape?.bindPopup(parseText(e?.item_shape));
       
        shape?.on('mouseover', (e: any) => {
          shape?.openPopup();
          shape?.setStyle({
            opacity: 1,
            fillOpacity: 0.3
          });
        })

        shape?.on('mouseout', (ea: any) => {
          shape?.closePopup();
          if (!(e.id == currentShape?.id)) {
            shape?.setStyle({
              opacity: 0,
              fillOpacity: 0
            });
          }

        })
        shape?.on('click', () => {
          setDisplayInfoSidebar(true)
          setCurrentShape(e);
          console.log("CURRENT ");
        }
        )
        shape?.addTo(map);
      }
      map.on('click', () => {
        setDisplayInfoSidebar(false);
        setCurrentShape(emptyEnclavamiento)
      })
    })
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
 //Create
 useEffect(() => {
    renderMapCreate();
}, [shapes, currentShape]);
  return null;
}