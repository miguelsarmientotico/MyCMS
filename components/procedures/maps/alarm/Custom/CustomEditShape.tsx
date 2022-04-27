import { useMap, useMapEvents } from "react-leaflet";
import { bounds } from "./StaticData";
import L, { DrawOptions, LeafletEvent } from "leaflet";

export const CustomizationDetails = () => {
  const mapEvents = useMapEvents(
    {
      drag: () => {
        mapEvents.panInsideBounds(bounds, { animate: false })
      },
    })
  const map = useMap();
  map.setMaxBounds(bounds);
  //map.fitBounds(bounds)
  //map.setView(L.latLng(800, 1200), -1)
  return null;
}

export const SetEditSystem = ({ loaded, updateLoader, updateShape, setDisplayCreateShape }: any | boolean) => {
  if (!loaded) {
    const map = useMap();
    map.addLayer(new L.FeatureGroup())
    const itemcolor = "red";
    const draw: L.Control.DrawOptions = {
      polyline: false,
      marker: false,
      circlemarker: false,
      polygon: {
        allowIntersection: false, // Restricts shapes to simple polygons
        shapeOptions: {
          color: itemcolor
        }
      },
      circle: {
        shapeOptions: {
          color: itemcolor,
          fill: true,
          weight: 8,
          fillOpacity: 0.1,
        }
      }, // Turns off this drawing tool
      rectangle: {
        shapeOptions: {
          color: itemcolor
        }
      }

    }
    const options: L.Control.DrawConstructorOptions = {
      position: 'bottomright',
      draw: draw,
      edit: {
        featureGroup: new L.FeatureGroup(),
        edit: false,
        remove: false
        //REQUIRED!!
      }
    };

    const drawer = new L.Control.Draw(options);
    map.addControl(drawer)
    map.on(L.Draw.Event.CREATED, (e: any) => {
      let itemcolor = "000"
      let type = e.layerType;//tipo
      let layer = e.layer;
      e.layer.options.color = itemcolor;
      let shape, latlng, obj;

      if (type == "polygon" || type == "rectangle") {
        shape = JSON.stringify(layer._latlngs[0]);
      }
      else if (type == "circle") {
        latlng = layer._latlng;
        obj = {
          latlng,
          radius: layer._mRadius
        }
        shape = JSON.stringify(obj);
      }

      updateShape({ shape: shape, type: type });
      setDisplayCreateShape(true);
    })
    updateLoader(true);
  }

  return null;

}

export const DrawShapes = ({ shapes, shapeSelect, shapeSelected, setShapeSelected, setDisplayInfoSidebar }: any) => {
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
          setShapeSelected({ ...e })
          setDisplayInfoSidebar(true)
        }

      })
      shape?.addTo(map);
    }
  })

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