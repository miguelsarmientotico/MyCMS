import { useMap, useMapEvents } from "react-leaflet";
import { parseText, parseTextArea } from 'api/Utils/ParseTextArea';
import { MapMode, SHAPE_FILL_OPACITY, SHAPE_OPACITY } from "types/ConstantesShape";
import { useEffect } from "react";
import { ShapeAlarm } from "types/map/MapShape";
import L from "leaflet";
import { ICoordenada } from "../MapVirtualEdit";
interface PropsCustomDraw {
  plants: any[];
  area: any;
  openEditModal: (location: ICoordenada) => void
}
export const CustomDraw = ({ plants, area, openEditModal }: PropsCustomDraw) => {
  const map = useMap();

  const urlPlanta = (planta: any) => {
    let url = `/plantasvirtuales?path=${planta.description}`;
    return planta.description ? url : "#"
  }

  const resetMap = () => {
    let a = 0;
    map.eachLayer((layer) => {
      if (a > 0) {
        map.removeLayer(layer)
      }
      a++;
    })
    map.off('dblclick');
  }
  const renderMap = () => {

    resetMap();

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
      'className': 'place-detail',
    };



    plants.map((planta: any) => {
      let coordinates = planta?.coordinates_plant;
      if (coordinates) {
        let marker = L.marker([coordinates.latitud, coordinates.longitud], { icon: area == planta.file_id ? myIconActive : myIcon })
        /* let marker = L.marker([23, 27], { icon: area == planta.file_id ? myIconActive : myIcon }) */
        marker.bindPopup(`<img class="place-icon" src="${planta.image}"> <a href="${urlPlanta(planta)}" class="place-title">${planta.name}</a>`, customOptions);
        marker.addTo(map);
        if (planta.file_id == area) marker.openPopup();
      }
    })

    map.on('dblclick', function (e: any) {
      let coord: any = e.latlng;
      let latitud = coord.lat;
      let longitud = coord.lng;
      let data = { latitud, longitud };
      openEditModal(data);
    })
  }





  //Editar
  useEffect(() => {
    console.log("Render", plants);
    renderMap();

  }, [plants]);

  return null;
}
