import { useMap } from "react-leaflet";
import L from "leaflet";
import 'leaflet.polyline.snakeanim';
import "leaflet.polyline.snakeanim/L.Polyline.SnakeAnim.js";

type DrawShapeLazoParameter = {
  shapes: any[],
  shapeSelect: any,
  setShapeSelect: React.Dispatch<React.SetStateAction<any>>,
  currentInfo: any,
  statusView: boolean,
  setStatusView: React.Dispatch<React.SetStateAction<boolean>>,
  current: any,
}

import React from 'react'
import { parseText } from "api/Utils/ParseTextArea";
import { SHAPE_FILL_OPACITY, SHAPE_OPACITY } from "types/ConstantesShape";

const DrawPFD = ({ shapes, currentShape, setStatusView, setCurrentShape, leyend }: any) => {
  const map = useMap();
  let a = 0;
  map.eachLayer((layer: any) => {
    if (a > 1)
      map.removeLayer(layer)
    a++;
  })

  shapes?.map((e: any) => {
    let shape: L.Polygon | L.Circle | L.Polyline | any = null;

    if (e) {
      let tipo;
      let coordenadas;
      let color = e?.color_shape //React-color no necesita #
      let leyenda;

      tipo = e?.coordinates_shape?.type;
      coordenadas = JSON.parse(e?.coordinates_shape?.shape);
      leyenda = e?.coordinates_shape?.leyend;

      if (tipo == "polygon" || tipo == "rectangle") {
        shape = L.polygon(coordenadas, {
          color: color,
          opacity: 0,
          fillColor: color,
          fillOpacity: 0,
          className: "animate-flicker"
        });
      }
      else if (tipo == "circle") {
        shape = L.circle(coordenadas.latlng, {
          radius: coordenadas.radius,
          color: color,
          opacity: 0,
          fillColor: color,
          fillOpacity: 0,
          className: "animate-flicker"
        });
      } else if (tipo == "polyline") {
        shape = L.polyline(coordenadas, {
          color: color,
          opacity: 1,
          fillOpacity: 0.5,
          fillColor: color,
          snakingSpeed: 100,
          weight:6
        });
      }

      if (tipo == "polyline") {
        if (leyenda && leyenda == leyend) {
          shape?.addTo(map).snakeIn();
          shape?.on('snakeend', () => {
            shape?.snakeIn();
          })
          shape?.addTo(map);
        }
      }
      else {
        shape?.bindPopup(parseText(e?.item_shape));

        shape?.on('mouseover', (e: any) => {
          shape?.openPopup();
          shape?.setStyle({
            opacity: SHAPE_OPACITY,
            fillOpacity: SHAPE_FILL_OPACITY
          });
        })
        shape?.on('mouseout', (evnt: any) => {
          if (!(e.id == currentShape?.id)) {
            shape?.closePopup();
            shape?.setStyle({
              opacity: 0,
              fillOpacity: 0
            });
          }
        })

        shape?.on('click', () => {
          if (currentShape?.id == e.id) {
            setCurrentShape(null);
            setStatusView(false);
            shape?.closePopup();
          } else {
            setCurrentShape(e);
            setStatusView(true);
            shape?.openPopup();
          }

        })
        if (e.id == currentShape?.id) {
          shape?.openPopup();
          shape?.setStyle({
            opacity: SHAPE_OPACITY,
            fillOpacity: SHAPE_FILL_OPACITY
          });
        }
        shape?.addTo(map);
      }



    }
  })

  map.on('click', () => {
    if (currentShape) {
      setStatusView(false)
      setCurrentShape(null);
    }
  })
  return null;
}

export default DrawPFD