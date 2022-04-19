import { MapContainer, useMap, ImageOverlay, useMapEvents, useMapEvent, TileLayer } from 'react-leaflet'
import L from "leaflet";
import 'leaflet-draw'
import { useEffect, useRef, useState } from 'react';
import { Shape } from 'types/ShapeType';
import { CustomizationDetails, SetEditSystem } from './Custom/CustomEditShape';
import { bounds } from './Custom/StaticData';
import CreateShape from './modals/CreateShape';
import ModalInformationShape from './ModalInformationShape';
import { Dialog } from 'primereact/dialog';
import ModalSaveShapes from './modals/ModalSaveShapes';
import { createShape, editeShape, getMapWithShape } from 'api/FetchData/maps_shapes/ShapesFetch';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import { DrawShapes } from './Custom/DrawShape';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { route } from 'next/dist/server/router';
import { Toast } from 'primereact/toast';
import ModalEditShape from "./modals/ModalEditShape"
import { createAction, deleteActionById, editActionById } from 'api/FetchData/procedures/ActionsService';
const PlaneSVG = () => {
  const { data: session, status } = useSession()
  //const response = await getShapeById(id, session?.accessToken)
  //const request = await getMapWithShape(map_id, session?.accessToken);
  let empty: any = {
    id: "",
    item_shape: "",
    color_shape: "#B80000",
    tag: "",
    description: "",
    cause_shape: "",
    solution_shape: ""
  }

  const router = useRouter();
  const [shapes, setShapes] = useState<any[]>([]);
  const [viewModal, setViewModal] = useState(false);
  const [currentShape, setCurrentShape] = useState<Shape | null>();
  const [loaded, setLoaded] = useState(false);
  const [visibleSave, setVisitbleSave] = useState(false)

  const [maps_id, setMaps_id] = useState<any>();
  const [mapUrl, setMapUrl] = useState<any>("")

  const [visibleInfo, setVisibleInfo] = useState(false);
  const [shapeSelected, setShapeSelected] = useState<L.Polygon | L.Circle | null>(null)
  let shapeSelect: L.Polygon | L.Circle | null = null;
  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const [coordenas, setCoordenass] = useState<any>([]);
  const [currentCoordenada, setCurrentCoordenada] = useState<any>([]);
  const [infoShape, setInfoShape] = useState<Shape | null | any>(empty);
  const toast = useRef<any>(null);
  const [visibleEdit, setVisibleEdit] = useState(false)

  const [actions, setActions] = useState<any[]>([]);
  useEffect(() => {
    if (status == "authenticated" && router.query.map) {
      requesMapData();
      setMaps_id(router.query.map);
    }
  }, [router, status])


  const requesMapData = async () => {
    const request = await getMapWithShape(router.query.map, session?.accessToken);
    const data = await request.data;
    const payload = data?.data;
    setMapUrl(payload?.image_url)
    const rshape = payload?.shapes_childs.map((shape: any) => {
      if (shape.coordinates_shape) {
        return { ...shape, coordinates_shape: JSON.parse(shape.coordinates_shape) }
      }
    })
    setShapes(rshape);

    if (rshape.length > 0) {
      let shape = rshape[0];
      setInfoShape({ ...shape });
      setCoordenass([...shape.coordinates_shape]);
      setActions([...shape.actions]);
    }
  }
  const addCoordenada = (coordenada: any) => {
    console.log(coordenada);
    let data = [...coordenas];
    data.push(coordenada);
    setCoordenass(data);
    console.log("Coordendas", coordenas);
  }

  const addActions = (action: any) => {
    let data = [...actions];
    data.push(action);
    setActions(data);
  }
  const editActions = (action: any) => {
    console.log("EDITAR ACTION", action);
    let data = actions.map(item => {
      if (item.id == action.id) {
        return {...action};
      }
      return item;
    });
  
    setActions(data);
  }

  const deleteCoordenada = () => {
    console.log("Eliminando", currentCoordenada);
    const newArray = coordenas.filter((sItem: any) => sItem !== currentCoordenada);
    if (newArray == coordenas.length) {

    };
    setCoordenass(newArray);
  }

  const saveShape = async () => {
    setStateLoading(true);
    let idMapa = router.query.map;
    let id_actions = actions.map((item: any) => item.id);
    let data = { ...infoShape, coordinates_shape: coordenas, map_id: idMapa, actions: id_actions };
    console.log(infoShape);
    try {
      if (infoShape?.id) {
        console.log("EDITAR");
        await editeShape(infoShape?.id, data, session?.accessToken);
        setVisitbleSave(false)
        toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 3000 });

      } else {
        console.log("CREATE");
        const response = await createShape(data, session?.accessToken);
        const id_shape = response.data.data.id
        console.log(response.data.data.id);

        setInfoShape({ ...infoShape, id: id_shape })
        setVisitbleSave(false)
        toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 3000 });
      }
    } catch (error) {
      console.log("Ocurrion un error", error);
      toast.current.show({ severity: 'error', summary: 'Error', detail: 'Ocurrio un error', life: 2000 });
    } finally {
      setStateLoading(false);
    }
  }

  const editShape = (shape: any) => {
    setInfoShape(shape);
    setVisibleEdit(false);
  }

  const saveAction = async (formData: any) => {
    setStateLoading(true);
    try {
      const response = await createAction(formData, session?.accessToken);
      const action = response.data.data;
      addActions(action);

    } catch (error) {
      console.log("Ocurrion un error", error);
      toast.current.show({ severity: 'error', summary: 'Error', detail: 'Ocurrio un error', life: 2000 });
    } finally {
      setStateLoading(false);
    }
  }


  const editAction = async (id: any, formData: any) => {
    setStateLoading(true);
    try {
      const response = await editActionById(id, formData, session?.accessToken);
      const action = response.data.data;
      editActions(action);

    } catch (error) {
      console.log("Ocurrion un error", error);
      toast.current.show({ severity: 'error', summary: 'Error', detail: 'Ocurrio un error', life: 2000 });
    } finally {
      setStateLoading(false);
    }
  }



  const deleteActions = (id: any) => {
    let data = actions.filter((item: any) => item.id != id);
    setActions(data);
  }
  const deleteAction = async (id: any) => {
    setStateLoading(true);
    try {
      await deleteActionById(id, session?.accessToken);
      deleteActions(id);

    } catch (error) {
      console.log("Ocurrion un error", error);
      toast.current.show({ severity: 'error', summary: 'Error', detail: 'Ocurrio un error', life: 2000 });
    } finally {
      setStateLoading(false);
    }
  }

  return (
    <div>

      <div className="fixed top-button left-5 z-100" >
        <div onClick={() => { setVisibleEdit(true) }}>
          <i className="pi pi-pencil text-white bg-colorcardactivate1 p-2 rounded-lg shadow-navbtn hover:shadow-navbtn-focus transition duration-200 cursor-pointer"
            style={{ 'fontSize': '1.5em' }}

          />
        </div>
        <div className='mt-2' onClick={() => { setVisitbleSave(true) }}>
          <i className="pi pi-save text-white bg-var2-pantone-inco p-2 rounded-lg shadow-navbtn hover:shadow-navbtn-focus transition duration-200 cursor-pointer"
            style={{ 'fontSize': '1.5em' }}

          />
        </div>
      </div>
      <Toast ref={toast} />
      <CustomSpinner state={stateLoading} />
      {console.log(coordenas)}
      <ModalSaveShapes
        saveShape={saveShape}
        infoShape={infoShape}
        visible={visibleSave}
        close={() => setVisitbleSave(false)}

      ></ModalSaveShapes>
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
        <DrawShapes shapes={shapes} shapeSelect={shapeSelect} shapeSelected={shapeSelected} setShapeSelected={setShapeSelected} setDisplayInfoSidebar={setVisibleInfo} coordenadas={coordenas} setCurrentCoordenada={setCurrentCoordenada} infoShape={infoShape} />
        <CustomizationDetails />
        <SetEditSystem loaded={loaded} updateLoader={setLoaded} updateShape={setCurrentShape} setDisplayCreateShape={setViewModal} setShapes={setCoordenass} shapes={coordenas} />



      </MapContainer>

      <CreateShape shapes={shapes} setShapes={setShapes} displayCreateShape={viewModal} setDisplayCreateShape={setViewModal} currentShape={currentShape} map={maps_id} coordenas={coordenas} addCoordenada={addCoordenada} />
      <ModalInformationShape actions={actions} displayInfoSidebar={visibleInfo} setDisplayInfoSidebar={setVisibleInfo} shapeSelected={shapeSelected} shapes={shapes} setShapes={setShapes} setShapeSelected={setShapeSelected} coordenadas={coordenas} deleteCoordenada={deleteCoordenada} infoShape={infoShape} setInfoShape={setInfoShape} />
      <ModalEditShape
        shape={infoShape}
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
