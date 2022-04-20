import { useMap, useMapEvents } from "react-leaflet";
import { bounds } from "./StaticData";
import L, { DrawOptions, LeafletEvent } from "leaflet";

interface PropsDrawShapes {
  shapeSelect:any;
  setDisplayInfoSidebar:any;
  coordenadas:any;
  setCurrentCoordenada:any; 
  infoShape:any
}

export const DrawShapes = ({ shapeSelect, setDisplayInfoSidebar, coordenadas, setCurrentCoordenada, infoShape}: PropsDrawShapes) => {
  const map = useMap();
  let a = 0;
  map.eachLayer((layer: any) => {
    if (a > 1)
      map.removeLayer(layer)
    a++;
  })

  const dibujar = (coordShape: any, shapeInfo: any) => {
    let shape: L.Polygon | L.Circle | null = null;
    if (shapeInfo) {
      let tipo;
      let coordenadas;
      if (shapeInfo?.map_id) {
        tipo = coordShape.type;
        coordenadas = JSON.parse(coordShape.shape);
      }
      else {
        let json = coordShape;
        tipo = json.type;
        coordenadas = JSON.parse(json.shape);
      }
      // let color = "#" + e?.color //ColorPicker
      let color = shapeInfo?.color_shape //React-color no necesita #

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

      shape?.bindPopup(shapeInfo.tag);

      shape?.on('mouseover', (e: any) => {
        shape?.openPopup();
        shape?.setStyle({
          opacity: 1,
          fillOpacity: 0.3
        });
      })

      shape?.on('mouseout', (e: any) => {
        if (!(shapeSelect == shape)) {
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
        if (shapeSelect == shape) {
          setDisplayInfoSidebar(false)
          shapeSelect = null;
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
          if (shapeSelect) {
            shapeSelect?.setStyle({
              opacity: 0,
              fillOpacity: 0
            });
          }
          //Se prende el shape seleccionado

          shapeSelect = shape;
          shapeSelect?.setStyle({
            opacity: 1,
            fillOpacity: 0.3
          });
         // setShapeSelected({ ...shapeInfo })
          setCurrentCoordenada(coordShape);
          setDisplayInfoSidebar(true)
        }

      })
      shape?.addTo(map);
    }
  }



  if (infoShape) {
      coordenadas.forEach((elemenCoor: any) => {
        dibujar(elemenCoor, infoShape);
      });
  }


  map.on('click', () => {
    if (shapeSelect) {
      setDisplayInfoSidebar(false)
      shapeSelect?.setStyle({
        opacity: 0,
        fillOpacity: 0
      });
      shapeSelect?.closePopup();
      shapeSelect = null;
      //setDisplayInfoSidebar(false)
    }
  })
  return null;
}