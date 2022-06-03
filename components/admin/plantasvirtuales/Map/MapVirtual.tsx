import React, { useEffect, useState } from 'react'
import { useMap } from 'react-leaflet'
import L from "leaflet";
import { PlantaVirtualStructure } from 'types/PlantaVirtualType';
import useCustomSession from 'hooks/useCustomSession';
import { getPlants } from 'api/FetchData/plantasvirtuales/PlantaVirtualService';
import CustomMapPlantContainer from '../utils/CustomMapContainer';
import { SetIconsPoints } from './SetIconsPoints';

const MapVirtual = () => {

  const { session, router } = useCustomSession('login');

  const [plantas, setPlantas] = useState<PlantaVirtualStructure[]>();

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

  //PlantaVirtual
  return (
    <div>
      <CustomMapPlantContainer >
        <SetIconsPoints plantas={plantas} area={router.query.area} />
      </CustomMapPlantContainer>
    </div>
  )
}

export default MapVirtual