import React, { useEffect, useState } from 'react'
import { useMap } from 'react-leaflet'
import L from "leaflet";
import { PlantaVirtualStructure } from 'types/PlantaVirtualType';
import useCustomSession from 'hooks/useCustomSession';
import { getPlants } from 'api/FetchData/plantasvirtuales/PlantaVirtualService';
import CustomMapPlantContainer from '../utils/CustomMapContainer';
import { useRouter } from 'next/router';


interface PropsSetIconsPoints {
  plantas: any[] | undefined;
  area: any;
}

export const SetIconsPoints = ({ plantas, area }: PropsSetIconsPoints) => {

  const map = useMap();

  useEffect(() => {
    renderMap();
  }, [plantas]);


  const urlPlanta = (planta: any) => {
    let url = `/plantasvirtuales?path=${planta.description}`;
    return planta.description ? url : "#"
  }

  const resetMap = () => {
    let a = 0;
    map.eachLayer((layer: any) => {
      if (a > 0)
        map.removeLayer(layer)
      a++;
    })
     map.off('click');
  }

  const renderMap = () => {
    resetMap();
    map.on('click', function (e: any) {
      var coord = e.latlng;
      var lat = coord.lat;
      var lng = coord.lng;
      console.log("You clicked the map at latitude: " + lat + " and longitude: " + lng);
    })

    const myIcon = L.icon({
      iconUrl: "/maps/FreeIcon.png",
      className: "border-4 border-greenINCO rounded-full h-8 w-8"
    });
    const myIconActive = L.icon({
      iconUrl: "/maps/FreeIcon.png",
      className: "border-6 border-yellow-inco rounded-full animate-pulse h-8 w-8"
    })
    let customOptions: any =
    {
      'className': 'place-detail',/* 
        'maxWidth': '300',
        'bottom': '27px' */
    };

    plantas?.map((planta: PlantaVirtualStructure) => {

      if (planta?.coordinates_plant) {
        let coordinates = JSON.parse(planta?.coordinates_plant);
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

