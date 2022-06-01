import React, { useEffect, useRef, useState } from 'react'
import { ImageOverlay, MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import L from "leaflet";
import { PlantaVirtualStructure } from 'types/PlantaVirtualType';
import useCustomSession from 'hooks/useCustomSession';
import { editPlantById, editPlantLocationById, getPlants, getPlantTransformJson } from 'api/FetchData/plantasvirtuales/PlantaVirtualService';
import { CustomDraw } from './MapDraw/CustomDraw';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import CustomizationDetails, { bounds } from './MapDraw/CustomizationDetails';
import EditLocationPlant from './ModalEditLocationPlant';
import CustomSpinner, { CustomLoadMap } from 'components/evaluations/admin/utilities/CustomSpinner';
import { Toast } from 'primereact/toast';
import { UrlObject } from 'url';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { CustomActionMap } from './CustomActionMap';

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
  const [load, setLoad] = useState(true);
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
    <div className='mapas-planta-virtual'>
      <CustomSpinner state={stateLoading} />
      <CustomActionMap loadPlants={loadPlants} />
      <Toast ref={toast} />
      <MapContainer
        crs={L.CRS.Simple}
        minZoom={4}
        maxZoom={6}
        zoomDelta={0.25}
        zoomSnap={0.25}
        zoomControl={false}
        wheelPxPerZoomLevel={240}
        style={{ height: '100vh', width: '100wh' }}
        doubleClickZoom={false}
      >
        <ImageOverlay
          url={"/maps/PlantaVirtual.jpg"}
          bounds={bounds}
          opacity={0.9}
          zIndex={10}
        />
        <CustomizationDetails load={load} setLoad={setLoad} />
        <CustomDraw plants={plantas} area={router.query.file} openEditModal={openEdit} />
        <EditLocationPlant visible={visibleEdit} close={hideEdit} plants={plantas} save={save} currentLocation={currentLocation}></EditLocationPlant>
      </MapContainer>
    </div>
  )
}

export default MapVirtualEdit