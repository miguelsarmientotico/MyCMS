import React, { useEffect, useRef, useState } from 'react'

import { editPlantLocationById, getPlantTransformJson } from 'api/FetchData/plantasvirtuales/PlantaVirtualService';
import { CustomDraw } from './MapDraw/CustomDraw';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import EditLocationPlant from './ModalEditLocationPlant';
import CustomSpinner, { CustomLoadMap } from 'components/evaluations/admin/utilities/CustomSpinner';
import { Toast } from 'primereact/toast';
import { UrlObject } from 'url';
import { HUD } from './HUD';
import CustomMapPlantContainer from '../utils/CustomMapContainer';

export interface ICoordenada {
  latitud: string;
  longitud: string;
}
export const emptyLocation = {
  latitud: "",
  longitud: ""
};
const MapVirtualEdit = () => {


  const router = useRouter();
  const { data: session, status } = useSession()
  const [plantas, setPlantas] = useState<any[]>([]);
  const [currentLocation, setCurrentLocation] = useState<ICoordenada>(emptyLocation);
  const [visibleEdit, setVisibleEdit] = useState(false);

  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const [loadPlants, setLoadPlants] = useState(true);
  const toast = useRef<any>(null);

  useEffect(() => {
    if (status == "authenticated") {
      getPlantsFunction();

    }
    if (status == "unauthenticated") {
      let loginWithOrigin: UrlObject = {
        pathname: `/login`,
      }
      router.push(loginWithOrigin);
    }
  }, [status, session])

  const getPlantsFunction = async () => {
    const plants = await getPlantTransformJson(session?.accessToken)
    setLoadPlants(false);
    setPlantas(plants);

  };
  const hideEdit = () => {
    setVisibleEdit(false);
  }
  const openEdit = (location: ICoordenada) => {
    setCurrentLocation(location)
    setVisibleEdit(true);
  }
  const errorResponse = (message: any) => {
    setStateLoading(false);
    toastShowError(message);
  };

  const editLocationPlant = (idPlant: any, coordinates_plant: ICoordenada) => {
    let data = plantas.map(item => {
      if (item.id == idPlant) {
        let newCurrentShape = { ...item, coordinates_plant };
        return newCurrentShape;
      }
      return item;
    });
    setPlantas(data);

  }
  const save = async (idPlant: any, form: { coordenada: ICoordenada, name: string }) => {
    setStateLoading(true);
    const responseOk = await editPlantLocationById(idPlant, form, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      editLocationPlant(idPlant, form.coordenada);
      setStateLoading(false);
      setVisibleEdit(false);
      toastShowOk();
    }
  }

  const toastShowOk = () => {
    toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 3000 });
  }
  const toastShowError = (message = 'Ocurrio un error') => {
    toast.current.show({ severity: 'error', summary: 'Error', detail: message, life: 2000 });
  }


  //PlantaVirtual
  return (
    <div >
      <CustomSpinner state={stateLoading} />
      <HUD loadPlants={loadPlants} />
      <Toast ref={toast} />
      <CustomMapPlantContainer>
        <CustomDraw plants={plantas} area={router.query.file} openEditModal={openEdit} />
      </CustomMapPlantContainer>

      <EditLocationPlant visible={visibleEdit} close={hideEdit} plants={plantas} save={save} currentLocation={currentLocation}></EditLocationPlant>
    </div>
  )
}

export default MapVirtualEdit