import { useMap, useMapEvents } from "react-leaflet";
import { bounds } from "./StaticData";
import L, { DrawOptions, LeafletEvent } from "leaflet";
import { SHAPE_FILL_OPACITY, SHAPE_OPACITY } from "types/ConstantesShape";
import { parseText } from "api/Utils/ParseTextArea";
import { useEffect } from "react";
import { ShapeLazo } from "types/map/MapShape";

interface PropsDrawShapes {
  coordenadas: any[];
  selectCoordinateShape: (coordinate: any) => void;
  currentCoordenada: any;
  infoShape: ShapeLazo;
}

export const DrawShapes = ({ coordenadas, infoShape, currentCoordenada, selectCoordinateShape }: PropsDrawShapes) => {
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
    console.log("Render Create");
    resetMap();
    coordenadas?.map((coordShape: any) => {
      let shape: L.Polygon | L.Circle | null = null;

      if (infoShape) {
        let tipo;
        let coordenadas;
        if (infoShape?.map_id) {
          tipo = coordShape.type;
          coordenadas = JSON.parse(coordShape.shape);
        }
        else {
          let json = coordShape;
          tipo = json.type;
          coordenadas = JSON.parse(json.shape);
        }
        // let color = "#" + e?.color //ColorPicker
        let color = infoShape?.color_shape //React-color no necesita #

        if (tipo == "polygon" || tipo == "rectangle") {
          shape = L.polygon(coordenadas, {
            color: color,
            opacity: coordShape == currentCoordenada ? SHAPE_OPACITY : 0,
            fillOpacity: coordShape == currentCoordenada ? SHAPE_FILL_OPACITY : 0,
            fillColor: color,
            className: "animate-flicker",
          });
        }
        else if (tipo == "circle") {
          shape = L.circle(coordenadas.latlng, {
            radius: coordenadas.radius,
            color: color,
            opacity: coordShape == currentCoordenada ? SHAPE_OPACITY : 0,
            fillOpacity: coordShape == currentCoordenada ? SHAPE_FILL_OPACITY : 0,
            fillColor: color,
            className: "animate-flicker"
          });
        }

        shape?.bindPopup(parseText(infoShape?.item_shape));


        shape?.on('mouseover', (e: any) => {
          shape?.openPopup();
          shape?.setStyle({
            opacity: SHAPE_OPACITY,
            fillOpacity: SHAPE_FILL_OPACITY
          });

        })

        shape?.on('mouseout', (e: any) => {
          shape?.closePopup();
          if (!(coordShape == currentCoordenada)) {
            shape?.setStyle({
              opacity: 0,
              fillOpacity: 0
            });
          }

        })
        shape?.on('click', () => {
          selectCoordinateShape(coordShape);
        })
        shape?.addTo(map);
      }
    })

    map.on('click', () => {
      /* Deselecciona el shape Seleccionado*/
      selectCoordinateShape(null)
    });

  }

  useEffect(() => {
    renderMapCreate();
  }, [coordenadas, currentCoordenada, infoShape])
  return null;
}