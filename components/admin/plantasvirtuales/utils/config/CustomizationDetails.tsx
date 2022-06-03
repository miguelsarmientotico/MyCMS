import React, { useEffect, useState } from 'react'
import { ImageOverlay, MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import L from "leaflet";
import { bounds, bounds2 } from './StaticData';

interface PropsCustomizationDetails {
  load: boolean;
  setLoad: (status: boolean) => void
}




const CustomizationDetails = ({ load, setLoad }: PropsCustomizationDetails) => {


  if (load) {
    const mapEvents = useMapEvents(
      {
        drag: () => {
          mapEvents.panInsideBounds(bounds, { animate: false })
        }
      })
    const map = useMap();
    map.setMaxBounds(bounds2);
    map.fitBounds(bounds)
    map.setView(L.latLng(20, 25), 4)
    setLoad(false);
  }
  return null;
}


export default CustomizationDetails