import { useMap, useMapEvents } from "react-leaflet";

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

