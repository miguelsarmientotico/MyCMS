import { useEffect, useReducer, useRef, useState } from 'react';



const useMapLazo = () => {

  const [coordinates, setCoordinates] = useState<any[]>([]);
  const [currentCoordinate, setCurrentCoordenada] = useState<any>(null);

  const addCoordenada = (coordenada: any) => {
    let data = [...coordinates];
    data.push(coordenada);
    setCoordinates(data);
    setCurrentCoordenada(coordenada);
  }

  const deleteCoordenada = () => {
    const newArray = coordinates.filter((sItem: any) => sItem !== currentCoordinate);
    setCoordinates(newArray);
  }
  return { coordinates, currentCoordinate, addCoordenada,  deleteCoordenada, setCurrentCoordenada, setCoordinates }
}

export default useMapLazo;
