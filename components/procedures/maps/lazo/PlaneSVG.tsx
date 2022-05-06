import { MapContainer, ImageOverlay } from 'react-leaflet'
import L from "leaflet";
import 'leaflet-draw'
import { useEffect, useRef, useState } from 'react';
import { Shape } from 'types/ShapeType';
import { CustomizationDetails, SetEditSystem } from './Custom/CustomEditShape';
import { bounds } from './Custom/StaticData';
import CreateShape from './modals/CreateShape';
import ModalInformationShape from './modals/ModalInformationShape';
import { createShape, editeShape, getMapWithShape } from 'api/FetchData/maps_shapes/ShapesFetch';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import { DrawShapes } from './Custom/DrawShape';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { Toast } from 'primereact/toast';
import ModalEditShape from "./modals/ModalEditShape"
import { createAction, deleteActionById, editActionById } from 'api/FetchData/procedures/ActionsService';
import ActionsButtonLazo from './Custom/ActionsButtonLazo';
import ConfirmSaveShape from './modals/ConfirmSaveShape';
import useMapLazo from 'hooks/maps/HookLazo';
import { ActionShape, ShapeLazo, ShapeLazoStore, TypeShapeContent } from 'types/map/MapShape';


const PlaneSVG = () => {
  const { data: session, status } = useSession()

  const empty = {
    id: 0,
    item_shape: "",
    color_shape: "#B80000",
    tag: "",
    description: "",
    cause_shape: "",
    solution_shape: "",
    map_id: null,
    type_shape: TypeShapeContent.INFORMATION
  }

  const router = useRouter();
  const [loaded, setLoaded] = useState(false);
  const [mapUrl, setMapUrl] = useState<any>("")

  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const toast = useRef<any>(null);

  const [coordinate, setCoordinate] = useState<any>();

  const [visibleEdit, setVisibleEdit] = useState(false)
  const [viewCreate, setViewCreate] = useState(false);
  const [visibleSave, setVisitbleSave] = useState(false)
  const [visibleInfo, setVisibleInfo] = useState(false);

  const [shape, setShape] = useState<ShapeLazo>(empty);
  const [actions, setActions] = useState<ActionShape[]>([]);

  const { coordinates, setCoordinates, currentCoordinate, setCurrentCoordenada, addCoordenada, deleteCoordenada } = useMapLazo();
  
  const [load, setLoad] = useState(true);


  useEffect(() => {
    if (status == "authenticated" && router.query.map) {
      getMapData();
    }
    if (!session && status != "loading") {
      router.push(`/login`);
    }
  }, [router, status])

  const setInformationShapeMap = (rshape: any) => {
    if (rshape.length > 0) {
      let shape = rshape[0];
      setShape({ ...shape });
      setCoordinates([...shape.coordinates_shape]);
      setActions([...shape.actions]);
     
    }
  }
  const getMapData = async () => {
    const request = await getMapWithShape(router.query.map, session?.accessToken);
    const data = await request.data;
    const payload = data?.data;
    setMapUrl(payload?.image_url)
    const rshape = payload?.shapes_childs.map((shape: any) => {
      if (shape.coordinates_shape) {
        return { ...shape, coordinates_shape: JSON.parse(shape.coordinates_shape) }
      }
    })
    setInformationShapeMap(rshape);
    setLoad(false);
  }

  const addActions = (action: ActionShape) => {
    let data = [...actions];
    data.push(action);
    setActions(data);
  }

  const editActions = (action: ActionShape) => {
    let data = actions.map(item => {
      if (item.id == action.id) {
        return { ...action };
      }
      return item;
    });
    setActions(data);
  }

  const addCoordinateLocal = () => {
    setViewCreate(false);
    addCoordenada(coordinate);
  }

  const saveShape = async () => {
    setStateLoading(true);
    let idMapa = router.query.map;
    let id_actions = actions.map((item: any) => item.id);
    let data: ShapeLazoStore = { ...shape, coordinates_shape: coordinates, map_id: idMapa, actions: id_actions };

    try {
      if (shape?.id) {
        console.log("EDITAR");
        await editeShape(shape?.id, data, session?.accessToken);
        setVisitbleSave(false)
      toastOk()

      } else {
        console.log("CREATE");
        const response = await createShape(data, session?.accessToken);
        const id_shape = response.data.data.id
        console.log(response.data.data.id);

        setShape({ ...shape, id: id_shape })
        setVisitbleSave(false)
        toastOk();
      }
    } catch (error) {
      console.log("Ocurrion un error", error);
      toastError();
    } finally {
      setStateLoading(false);
    }
  }

  const editShape = (shape: ShapeLazo) => {
    setShape(shape);
    setVisibleEdit(false);
  }

  const toastOk = ()=> {
    toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 3000 });
  }
  const toastError = () => {
    toast.current.show({ severity: 'error', summary: 'Error', detail: 'Ocurrio un error', life: 2000 });
  }

  const saveAction = async (formData: FormData) => {
    setStateLoading(true);
    try {
      const response = await createAction(formData, session?.accessToken);
      const action = response.data.data;
      addActions(action);

    } catch (error) {
      console.log("Ocurrion un error", error);
      toastError();
    } finally {
      setStateLoading(false);
    }
  }


  const editAction = async (id: number, formData: FormData) => {
    setStateLoading(true);
    try {
      const response = await editActionById(id, formData, session?.accessToken);
      const action = response.data.data;
      editActions(action);

    } catch (error) {
      console.log("Ocurrion un error", error);
      toastError();
    } finally {
      setStateLoading(false);
    }
  }

  const deleteActions = (id: number) => {
    let data = actions.filter(item => item.id != id);
    setActions(data);
  }
  const deleteAction = async (id: number) => {
    setStateLoading(true);
    try {
      await deleteActionById(id, session?.accessToken);
      deleteActions(id);

    } catch (error) {
      console.log("Ocurrion un error", error);
      toastError();
    } finally {
      setStateLoading(false);
    }
  }
  const items = [
    {
      label: 'Editar',
      icon: 'pi pi-pencil',
      command: () => {
        setVisibleEdit(true)
      }
    },
    {
      label: 'Guardar',
      icon: 'pi pi-save',
      command: () => {
        setVisitbleSave(true)
      }
    }];


  const openCreateShape = (coordinate: any) => {
    setCoordinate(coordinate);
    setViewCreate(true);
  }

  const selectCoordinateShape = (coordinate: any) => {
    if (coordinate == null) {
      setVisibleInfo(false);
    } else {
      setVisibleInfo(true)
    }
    setCurrentCoordenada(coordinate)
  }

  const deleteCoordenadaLocal = ()=>{
    deleteCoordenada();
    setVisibleInfo(false);
  }

  return (
    <div>

      <Toast ref={toast} />
      <CustomSpinner state={stateLoading} />
      <ActionsButtonLazo actions={items} load={load}></ActionsButtonLazo>
      <MapContainer
        crs={L.CRS.Simple}
        minZoom={-2}
        maxZoom={1}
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
        <DrawShapes
          selectCoordinateShape={selectCoordinateShape}
          infoShape={shape}
          coordenadas={coordinates}
          currentCoordenada={currentCoordinate} />
        <CustomizationDetails />
        <SetEditSystem loaded={loaded} updateLoader={setLoaded} openCreate={openCreateShape} />
      </MapContainer>

      <CreateShape
        visible={viewCreate}
        close={() => setViewCreate(false)}
        addCoordinate={addCoordinateLocal} />

      <ConfirmSaveShape
        save={saveShape}
        shape={shape}
        visible={visibleSave}
        close={() => setVisitbleSave(false)}
      />
      <ModalInformationShape actions={actions}
        displayInfoSidebar={visibleInfo}
        setDisplayInfoSidebar={setVisibleInfo}
        deleteCoordenada={deleteCoordenadaLocal}
        shape={shape} />

      <ModalEditShape
        shape={shape}
        visible={visibleEdit}
        editShape={editShape}
        close={() => setVisibleEdit(false)}
        createAction={saveAction}
        actions={actions}
        deleteAction={deleteAction}
        editAction={editAction}
      />

    </div >
  )
}

export default PlaneSVG
