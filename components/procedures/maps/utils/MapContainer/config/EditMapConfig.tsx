import { useMap, useMapEvents } from "react-leaflet";

import L, { DrawOptions, LeafletEvent } from "leaflet";


export interface PropsSetEditSystem {
  loaded: boolean;
  setLoaded: any;
  onDrawCreated?: (object: { shape: any, type: any }) => void;
  onDrawStart?: () => void;
  onDrawStop?: () => void;
}
export const SetEditSystem = ({ loaded, setLoaded, onDrawCreated, onDrawStart, onDrawStop }: PropsSetEditSystem) => {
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
    map.on(L.Draw.Event.DRAWSTART, (e: any) => {
      if (onDrawStart)
        onDrawStart();

    });
    map.on(L.Draw.Event.DRAWSTOP, (e: any) => {
      if (onDrawStop)
        onDrawStop();
    });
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
      if (onDrawCreated)
        onDrawCreated({ shape: shape, type: type });

    })
    setLoaded(true);
  }

  return null;

}

