import { useMap, useMapEvents } from "react-leaflet";
import { bounds } from "../../../alarm/Custom/StaticData";
import L, { DrawOptions, LeafletEvent } from "leaflet";
import { Shape } from "types/ShapeType";

type DrawShapeLazoParameter = {
  shapes: any[],
  shapeSelect: any,
  setShapeSelect: React.Dispatch<React.SetStateAction<any>>,
  currentInfo: any,
  statusView: boolean,
  setStatusView: React.Dispatch<React.SetStateAction<boolean>>,
  current: any,
}

export const DrawLazoShapes = ({ shapes, shapeSelect, setShapeSelect, currentInfo, current, statusView, setStatusView, setCurrentShape}: any) => {

  const map = useMap();
  let a = 0;
  map.eachLayer((layer: any) => {
    if (a > 1)
      map.removeLayer(layer)
    a++;
  })

  shapes?.map((e: any) => {
    let shape: L.Polygon | L.Circle | null = null;

    if (e) {
      let tipo;
      let coordenadas;

      let color = e?.color_shape //React-color no necesita #

      tipo = e?.coordinates_shape?.type;
      coordenadas = JSON.parse(e?.coordinates_shape?.shape);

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
      }

      shape?.bindPopup(e?.tag + "");

      shape?.on('mouseover', (e: any) => {
        shape?.openPopup();
        shape?.setStyle({
          opacity: 1,
          fillOpacity: 0.3
        });
      })

      shape?.on('mouseout', (e: any) => {
        if (!(current == shape)) {
          shape?.closePopup();
          shape?.setStyle({
            opacity: 0,
            fillOpacity: 0
          });
        }

      })
      shape?.on('click', () => {
        //Se ha seleccionado el mismo shape
        //Se apaga el shape seleccionado
        if (current == shape) {
          setStatusView(false)
          //setShapeSelect(null);
          current = null;
          shape?.setStyle({
            opacity: 0,
            fillOpacity: 0
          });
          shape?.closePopup();
          //setDisplayInfoSidebar(true)
        }
        //Se ha seleccionado un shape diferente al seleccionado anteriormente
        else {
          //Habia un shape seleccionado anteriormente
          //Se apaga el shape anterior
          if (current) {
            current?.setStyle({
              opacity: 0,
              fillOpacity: 0
            });
          }
          //Se prende el shape seleccionado

          //setShapeSelect(shape);
          current = shape;
          current?.setStyle({
            opacity: 1,
            fillOpacity: 0.3
          });
          console.log("Dibujar Hijos", e);
          dibujarHijos(e);
          setCurrentShape(e);
          setStatusView(true)
        }

      })
      shape?.addTo(map);
    }
  })
  const dibujarHijos = (shapeParent:any) => {
    shapeParent?.child_shapes?.map((e: any) => {
      if (current) {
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
      }
    })
  }
  map.on('click', () => {
    if (current) {
      setStatusView(false)
      current?.setStyle({
        opacity: 0,
        fillOpacity: 0
      });
      current?.closePopup();
      current = null;
      //setDisplayInfoSidebar(false)
    }
  })
  return null;
}