import { useMap, useMapEvents } from "react-leaflet";
import { bounds } from "./StaticData";
import L, { DrawOptions, LeafletEvent } from "leaflet";
import { COLOR_DRAW_SHAPE } from "types/ConstantesShape";

export const CustomizationDetails = () => {
  const mapEvents = useMapEvents(
    {
      drag: () => {
       // mapEvents.panInsideBounds(bounds, { animate: false })
      },
    })
  const map = useMap();
  //map.setMaxBounds(bounds);
  //map.fitBounds(bounds)
  //map.setView(L.latLng(800, 1200), -1)
  return null;
}

interface PropsSetEditSystem {
  loaded: any;
  updateLoader: any;
  updateShape: any;
  setDisplayCreateShape: any
}
export const SetEditSystem = ({ loaded, updateLoader, updateShape, setDisplayCreateShape}: PropsSetEditSystem) => {
  if (!loaded) {
    const map = useMap();
    map.addLayer(new L.FeatureGroup())
    const itemcolor = COLOR_DRAW_SHAPE;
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


      //addCoordenada({shape, type});
      updateShape({ shape: shape, type: type });
      setDisplayCreateShape(true);
    })
    updateLoader(true);
  }

  return null;

}

