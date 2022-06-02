import { useMap, useMapEvents } from "react-leaflet";
import { bounds } from "./StaticData";
import L, { DrawOptions, LeafletEvent } from "leaflet";

export const CustomizationDetails = () => {
  const mapEvents = useMapEvents(
    {
      drag: () => {
        //      mapEvents.panInsideBounds(bounds, { animate: false })
      },
    })
  const map = useMap();
  // map.setMaxBounds(bounds);
  //map.fitBounds(bounds)
  //map.setView(L.latLng(800, 1200), -1)
  return null;
}
export interface PropsSetEditSystem {
  loaded: boolean;
  setLoaded: any;
  openCreate: (coordinates: any) => void;
  setDrawing: (boolean: any) => void;
}
export const SetEditSystem = ({ loaded, setLoaded, openCreate, setDrawing }: PropsSetEditSystem) => {
  if (!loaded) {

    const map = useMap();
    map.addLayer(new L.FeatureGroup())
    const itemcolor = "red";
    const draw: L.Control.DrawOptions = {
      polyline: {
        shapeOptions: {
          color: itemcolor,
          fill: true,
          weight: 8,
          fillOpacity: 0.1
        }
      },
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
    map.on(L.Draw.Event.DRAWSTART, (e: any) => {
      console.log("Drawing")
      setDrawing(true);
    });
    map.on(L.Draw.Event.DRAWSTOP, (e: any) => {
      console.log("Drawing OFF")
      setDrawing(false);
    });
    map.on(L.Draw.Event.CREATED, (e: any) => {
      console.log("CREANDO");
      let itemcolor = "000"
      let type = e.layerType;//tipo
      let layer = e.layer;
      console.log(e)
      e.layer.options.color = itemcolor;
      let shape, latlng, obj;

      if (type == "polygon" || type == "rectangle") {
        shape = JSON.stringify(layer._latlngs[0]);
        openCreate({ shape: shape, type: type });
      }
      else if (type == "circle") {
        latlng = layer._latlng;
        obj = {
          latlng,
          radius: layer._mRadius
        }
        shape = JSON.stringify(obj);
        openCreate({ shape: shape, type: type });
      } else if (type == "polyline") {
        shape = JSON.stringify(layer._latlngs);
        openCreate({ shape: shape, type: type, leyend: "create" })
      }
    })
    setLoaded(true);
  }

  return null;

}

