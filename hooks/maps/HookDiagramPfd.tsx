import 'leaflet-draw'
import {  useState } from 'react';
import { DiagramaMainPfdStore, MapPfd } from 'types/map/Pfd';


export const emptyMapPfd: MapPfd = {
  id: 0,
  code: "",
  title:"",
  color_shape: "#B80000",
  coordinates_shape: "",
}

const useDiagramPfd = () => {

  const [maps, setMaps] = useState<MapPfd[]>([]);
  const [currentMap, setCurrentMap] = useState<MapPfd>(emptyMapPfd);

  const initShapes = (maps: MapPfd[]) => {
    setMaps(maps)
  }

  const editMap = (store: DiagramaMainPfdStore) => {
    let newCurrentShape = { ...emptyMapPfd};
    let data = maps.map(item => {
      if (item.id == store.map_id) {
        newCurrentShape = { ...item, ...store };
        return newCurrentShape;
      }
      return item;
    });
    setMaps(data);
    setCurrentMap(newCurrentShape);
  }


  return { maps, currentMap, editMap, setCurrentMap, setMaps }
}

export default useDiagramPfd;
