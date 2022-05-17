import React, { useEffect, useState } from 'react'
import { ImageOverlay, MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import L from "leaflet";
import { PlantaVirtualStructure } from 'types/PlantaVirtualType';
import useCustomSession from 'hooks/useCustomSession';
import { getPlants } from 'api/FetchData/plantasvirtuales/PlantaVirtualService';

const MapVirtual = () => {
  const position = L.latLng(-31.8176, -70.5820)
  const { session, router } = useCustomSession('login');

  const [plantas, setPlantas] = useState<PlantaVirtualStructure[]>();

  const southWest = L.latLng(0, 0)
  const northEast = L.latLng(33, 51);
  const bounds = L.latLngBounds(southWest, northEast);
  const southWest2 = L.latLng(32.99023555965106, 0.0439453125)
  const northEast2 = L.latLng(0.13183582116662096, 50.71289062500001);
  const bounds2 = L.latLngBounds(southWest2, northEast2);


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
      'className': 'place-detail',/* 
      'maxWidth': '300',
      'bottom': '27px' */
    };

    if (router && session && plantas) {
      let area = parseInt(router.query?.area + "");
      plantas?.map((planta: PlantaVirtualStructure) => {
        let coordinates = JSON.parse(planta?.coordinates_plant + "");
        if (coordinates) {
          let marker = L.marker([coordinates.latitud, coordinates.longitud], { icon: area == planta.file_id ? myIconActive : myIcon })
          /* let marker = L.marker([23, 27], { icon: area == planta.file_id ? myIconActive : myIcon }) */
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
  const CustomizationDetails = () => {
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
    return null;
  }
  //PlantaVirtual
  return (
    <div className='mapas-planta-virtual'>
      <MapContainer
        crs={L.CRS.Simple}
        minZoom={4}
        maxZoom={6}
        zoomDelta={0.25}
        zoomSnap={0.25}
        zoomControl={false}
        wheelPxPerZoomLevel={240}
        style={{ height: '100vh', width: '100wh' }}>
        <ImageOverlay
          url={"/maps/PlantaVirtual.jpg"}
          bounds={bounds}
          opacity={0.9}
          zIndex={10}
        />
        <CustomizationDetails />
        <SetIconsPoints />
      </MapContainer>
    </div>
  )
}

export default MapVirtual