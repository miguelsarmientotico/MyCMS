import React, { useEffect, useState } from 'react'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import L from "leaflet";
import { PlantaVirtualStructure } from 'types/PlantaVirtualType';
import useCustomSession from 'hooks/useCustomSession';
import { getPlants } from 'api/FetchData/plantasvirtuales/PlantaVirtualService';

const MapVirtual = () => {
  const position = L.latLng(-31.8176, -70.5820)
  const { session, router } = useCustomSession('login');

  const [plantas, setPlantas] = useState<PlantaVirtualStructure[]>();


  const urlPlanta = (planta: PlantaVirtualStructure) => {
    let url = `/plantasvirtuales?path=${planta.description}`;
    return planta.description ? url : "#"
  }

  const SetIconsPoints = () => {
    const map = useMap();
    map.on('click', function (e: any) {
      var coord = e.latlng;
      var lat = coord.lat;
      var lng = coord.lng;
      console.log("You clicked the map at latitude: " + lat + " and longitude: " + lng);
    })
    let a = 0;
    map.eachLayer((layer: any) => {
      if (a > 0)
        map.removeLayer(layer)
      a++;
    })
    const myIcon = L.icon({
      iconUrl: "/maps/location2-main.png",
    });
    const myIconActive = new L.Icon({
      iconUrl: "/maps/location2.png",
      background: " radial-gradient(rgb(249, 61, 2), rgba(0, 0, 251, 0.01))",
      borderRadius: "50%",
      className: "shadow-2xl rounded-full"
    })
    let customOptions: any =
    {
      'className': 'place-detail',
    };

    if (router && session && plantas) {
      let area = parseInt(router.query?.area + "");
      plantas?.map((planta: PlantaVirtualStructure) => {
        let coordinates = JSON.parse(planta?.coordinates_plant + "");
        if (coordinates) {
          let marker = L.marker([coordinates.latitud, coordinates.longitud], { icon: area == planta.file_id ? myIconActive : myIcon })
          marker.bindPopup(`<img class="place-icon" src="${planta.image}"> <a href="${urlPlanta(planta)}" class="place-title">${planta.name}</a>`, customOptions);
          marker.addTo(map);
          if (planta.file_id == area) marker.openPopup();
        }
      })
    }


    return null;
  };

  useEffect(() => {
    if (session) {
      getPlantsFunction();
    }
  }, [session]);

  const getPlantsFunction = async () => {
    if (!plantas) {
      const request = await getPlants(session?.accessToken)
      const payload = await request.data;
      setPlantas(payload.data);
    }
  };

  return (
    <MapContainer
      center={position}
      zoom={16}
      zoomDelta={0.25}
      zoomSnap={0.25}
      zoomControl={false}
      wheelPxPerZoomLevel={240}
      style={{ height: '100vh', width: '100wh' }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <SetIconsPoints />

    </MapContainer>
  )
}

export default MapVirtual