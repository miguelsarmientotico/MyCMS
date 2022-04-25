import { useMap, useMapEvents } from "react-leaflet";
import { bounds } from "./StaticData";
import L, { DrawOptions, LeafletEvent } from "leaflet";

interface PropsDrawShape {
  shapes: any;
  shapeSelect: any;
  setShapeSelected: any;
  setDisplayInfoSidebar: any;
  setCurrentShape: any;
  shapesInfo: any;
}
export const DrawShapes = ({ shapes, shapeSelect, setShapeSelected, setDisplayInfoSidebar, setCurrentShape, shapesInfo }: PropsDrawShape) => {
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

      shape?.bindPopup(e.tag+"");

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
          dibujarPadres(shapeSelect, e);
          setShapeSelected(e)
          setDisplayInfoSidebar(true)
          setCurrentShape(e);
          console.log("CURRENT ");
        }

      })
      shape?.addTo(map);
    }
  })

  const dibujarPadres = (shapeSelect:any, shapeChild:any) => {
    let shapesInfoParent = shapesInfo?.filter((info:any)=> {
        if(shapeChild.shapes_parents?.indexOf(info.id) < 0){
          return false;
        }
      return true;
    } );

    shapesInfoParent?.map((e: any) => {
      if (shapeSelect) {
  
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