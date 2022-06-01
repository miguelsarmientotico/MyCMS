import React, { useEffect, useState } from 'react'
import { ImageOverlay, MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import L from "leaflet";
import { PlantaVirtualStructure } from 'types/PlantaVirtualType';
import useCustomSession from 'hooks/useCustomSession';
import { getPlants } from 'api/FetchData/plantasvirtuales/PlantaVirtualService';
import { CustomDraw } from './CustomDraw';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';

interface PropsCustomizationDetails {
  load: boolean;
  setLoad: (status: boolean) => void
}


const southWest = L.latLng(0, 0)
const northEast = L.latLng(33, 51);
export const bounds = L.latLngBounds(southWest, northEast);
const southWest2 = L.latLng(32.99023555965106, 0.0439453125)
const northEast2 = L.latLng(0.13183582116662096, 50.71289062500001);
const bounds2 = L.latLngBounds(southWest2, northEast2);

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