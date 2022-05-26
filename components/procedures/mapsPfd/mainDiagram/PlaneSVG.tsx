import { MapContainer, ImageOverlay } from 'react-leaflet'
import L from "leaflet";
import 'leaflet-draw'
import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { CustomizationDetails, SetEditSystem } from './Custom/CustomEditShape';
import { bounds } from './Custom/StaticData';
import CreateShape from './modals/CreateShape';
import ModalInformationShape from './modals/ModalInformationShape';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import { DrawShapes } from './Custom/DrawShape';
import CustomSpinner, { CustomLoadMap } from 'components/evaluations/admin/utilities/CustomSpinner';
import { Toast } from 'primereact/toast';
import { MapMode } from 'types/ConstantesShape';
import ActionsButtonAlarma from './Custom/ActionsButton';
import { DiagramaMainPfdStore, DiagramaMainPfdUpdate, EnumDiagramLocation  } from 'types/map/Pfd';
import useDiagramPfd from 'hooks/maps/HookDiagramPfd';
import { editMapUbication, getMapsPfd, resetMapUbication } from 'api/FetchData/pfds/DiagramMainPfdService';

const PlaneSVG = () => {

  const { data: session, status } = useSession()
  const toast = useRef<any>(null);
  const router = useRouter();
  const [stateLoading, setStateLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleEdit, setVisibleEdit] = useState(false)

  const [visibleInfo, setVisibleInfo] = useState(false);

  const [mapUrl, setMapUrl] = useState<string>("/planos/diagramaPfd/diagramMainPfds.png")

  const [coordinates, setCoordinates] = useState<any>(null);

  const [isDrawing, setDrawing] = useState(false);
  const [load, setLoad] = useState(true);
  const [modeMap, setModeMap] = useState(MapMode.CREATE);

  const { maps, currentMap, setMaps, setCurrentMap, editMap } = useDiagramPfd();


  useEffect(() => {
    if (status == "authenticated" && router.query.map) {
      requesMapData();
    }
    if (!session && status != "loading") {
      router.push(`/login`);
    }
  }, [router, status])


  const changeModeMapMemo = useCallback(
    (modo: MapMode) => {
      setModeMap(modo);
      let summary = "";
      switch (modo) {
        case MapMode.CREATE: {
          summary = "Modo Creación"
          break;
        }
        case MapMode.SHOW_ALL: {
          summary = "Modo Visualizar"
          // setVisibleInfo(false);
          break;
        }
      }
      toast.current.show({ severity: 'info', summary, detail: '', life: 1200 });
    },
    [],
  );

  const requesMapData = async () => {
    const maps = await getMapsPfd(session?.accessToken);
    setMaps(maps);
    setLoad(false);
  }

  const save = async (shape: DiagramaMainPfdStore) => {
    setStateLoading(true);
    let coordinates_shape = coordinates;
    let data = { ...shape, coordinates_shape };

    try {
      const response = await editMapUbication(shape.map_id, data, session?.accessToken);

      editMap(data);
      setVisibleCreate(false)
      toastShowOk();

    } catch (error) {
      toastShowError();
    } finally {
      setStateLoading(false);
    }
  }
  const toastShowOk = () => {
    toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 3000 });
  }
  const toastShowError = () => {
    toast.current.show({ severity: 'error', summary: 'Error', detail: 'Ocurrio un error', life: 2000 });
  }

  const edit = async (id: number, shape: DiagramaMainPfdUpdate) => {
    setStateLoading(true);
    let data = { ...shape };
    try {
      const response = await editMapUbication(id, data, session?.accessToken);
      let mapUpdate = { ...currentMap, ...data};
      editMap(mapUpdate);
      setVisibleEdit(false)
      toastShowOk();

    } catch (error) {
      console.log("Ocurrion un error", error);
      toastShowError();
    } finally {
      setStateLoading(false);
    }
  }


  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    if (openModal) {
      if (modeMap == MapMode.CREATE) {
        setVisibleCreate(true);
      }
    }
    if (!visibleCreate) {
      setOpenModal(false);
    }

  }, [openModal, visibleCreate])



  const openCreate = (coordinates: any) => {
    setCoordinates(coordinates);
    setOpenModal(true);
    // setVisibleEdit(true);
  }
  const shapeDelete = async () => {
    setStateLoading(true);
    try {
      if (currentMap?.id) {
        let body: DiagramaMainPfdStore = {
            coordinates_shape: "",
            color_shape:"",
            map_id: currentMap.id,
            location: EnumDiagramLocation.LOCATION_1
        }
        await resetMapUbication(currentMap?.id, session?.accessToken);
        editMap(body);
        setVisibleInfo(false);
        toastShowOk();
      }

    } catch (error) {
      console.log("Ocurrion un error", error);
      toastShowError();
    } finally {
      setStateLoading(false);
    }
  }

  return (
    <div>
      <CustomLoadMap load={load} />
      <CustomSpinner state={stateLoading} />
      <Toast ref={toast} />
      <ActionsButtonAlarma changeModeMap={changeModeMapMemo} modeMap={modeMap}></ActionsButtonAlarma>


      <MapContainer
        crs={L.CRS.Simple}
        minZoom={-2}
        maxZoom={4}
        zoom={-1}

        zoomDelta={0.25}
        zoomSnap={0.25}
        zoomControl={false}
        wheelPxPerZoomLevel={240}
        bounds={bounds}

        style={{ height: '100vh', width: '100wh' }}
        className="bg-white"
      >
        <ImageOverlay
          url={mapUrl}
          bounds={bounds}
          opacity={0.9}
          zIndex={10}
        />
        <CustomizationDetails />
        <SetEditSystem loaded={loaded} setLoaded={setLoaded} openCreate={openCreate} setDrawing={setDrawing} />
        <DrawShapes
          shapes={maps}
          currentShape={currentMap}
          setDisplayInfoSidebar={setVisibleInfo}
          setCurrentShape={setCurrentMap}
          isDrawing={isDrawing}
          modeMap={modeMap}
        />
      </MapContainer>

      <CreateShape visible={visibleCreate}
        close={() => setVisibleCreate(false)}
        save={save}
      />

      <ModalInformationShape visible={visibleInfo}
        close={() => setVisibleInfo(false)}
        deleteShape={shapeDelete}
        edit={edit}
        currentShape={currentMap}
        visibleEdit={visibleEdit}
        setVisibleEdit={setVisibleEdit}
      />
     



    </div >
  )
}

export default PlaneSVG
