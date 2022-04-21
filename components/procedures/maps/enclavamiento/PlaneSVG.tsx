import { MapContainer, useMap, ImageOverlay, useMapEvents, useMapEvent, TileLayer } from 'react-leaflet'
import L from "leaflet";
import 'leaflet-draw'
import { useEffect, useRef, useState } from 'react';
import { Shape } from 'types/ShapeType';
import { CustomizationDetails, SetEditSystem } from './Custom/CustomEditShape';
import { bounds } from './Custom/StaticData';
import CreateShape from './CreateShape';
import ModalInformationShape from './ModalInformationShape';
import { Dialog } from 'primereact/dialog';
import ModalSaveShapes from './ModalSaveShapes';
import { createShape, deleteShape, editeShape, getMapWithShape } from 'api/FetchData/maps_shapes/ShapesFetch';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import { DrawShapes } from './Custom/DrawShape';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { Toast } from 'primereact/toast';
import ConfirmSaveShape from './modals/ConfirmSaveShape';
import { TYPE_INFORMATION_SHAPE } from 'types/ConstantesShape';

const PlaneSVG = () => {

  let empty: any = {
    id: "",
    item_shape: "",
    color_shape: "#B80000",
    tag: "",
    description: "",
    cause_shape: "",
    solution_shape: "",
    type_shape: TYPE_INFORMATION_SHAPE
  }
  const { data: session, status } = useSession()
  //const response = await getShapeById(id, session?.accessToken)
  //const request = await getMapWithShape(map_id, session?.accessToken);
  const toast = useRef<any>(null);
  const router = useRouter();
  const [stateLoading, setStateLoading] = useState<boolean>(false);

  const [shapes, setShapes] = useState<any[]>([]);
  const [viewModal, setViewModal] = useState(false);
  const [currentShape, setCurrentShape] = useState<Shape | null>(empty);
  const [loaded, setLoaded] = useState(false);
  const [saveData, setSaveData] = useState(false)

  const [maps_id, setMaps_id] = useState<any>();
  const [mapUrl, setMapUrl] = useState<any>("")

  const [visibleInfo, setVisibleInfo] = useState(false);
  const [shapeSelected, setShapeSelected] = useState<L.Polygon | L.Circle | null>(null)
  let shapeSelect: L.Polygon | L.Circle | null = null;
  const [visibleSave, setVisibleSave] = useState(false)
  useEffect(() => {
    if (status == "authenticated" && router.query.map) {
      requesMapData();
      setMaps_id(router.query.map);
    }
  }, [router, status])

  const [visibleEdit, setVisibleEdit] = useState(false)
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

  }
  const addShapes = (shape: any) => {
    let data = [...shapes];
    data.push(shape);
    setShapes(data);
  }

  const editShapes = (shape: any) => {
   
    let newCurrentShape = null;
    let data = shapes.map(item => {
      if (item.id == shape.id) {
        newCurrentShape = { ...shape};
        return newCurrentShape;
      }
      return item;
    });
    console.log("Sincronizando", newCurrentShape);
    setShapes(data);
    setCurrentShape(newCurrentShape);
  }

  const save = async (shape: any) => {
    setStateLoading(true);
    let idMapa = router.query.map;
    let data = { ...shape, map_id: idMapa };

    try {
      const response = await createShape(data, session?.accessToken);
      data = { ...data, id: response.data.data.id };
      addShapes(data);
      setViewModal(false)
      toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 3000 });

    } catch (error) {
      console.log("Ocurrion un error", error);
      toast.current.show({ severity: 'error', summary: 'Error', detail: 'Ocurrio un error', life: 2000 });
    } finally {
      setStateLoading(false);
    }
  }

  const edit = async (id: any, shape: any) => {
    setStateLoading(true);
    let idMapa = router.query.map;
    let data = { ...shape, map_id: idMapa };

    try {
      console.log("EDITAR");
      const response = await editeShape(id, data, session?.accessToken);
      editShapes(data);
      setVisibleEdit(false)
      toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 3000 });

    } catch (error) {
      console.log("Ocurrion un error", error);
      toast.current.show({ severity: 'error', summary: 'Error', detail: 'Ocurrio un error', life: 2000 });
    } finally {
      setStateLoading(false);
    }
  }


  const saveShape = async () => {
    setStateLoading(true);
    let idMapa = router.query.map;
    let data = { ...currentShape, map_id: idMapa };

    try {
      if (currentShape?.id) {
        console.log("EDITAR");
        const response = await editeShape(currentShape?.id, data, session?.accessToken);
        const shape = response.data.data;
        editShapes(shape);

        setVisibleSave(false)
        toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 3000 });

      } else {
        console.log("CREATE");
        const response = await createShape(data, session?.accessToken);
        const shape = response.data.data;
        addShapes(shape);


        //  setInfoShape({ ...infoShape, id: id_shape })
        setVisibleSave(false)
        toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 3000 });
      }
    } catch (error) {
      console.log("Ocurrion un error", error);
      toast.current.show({ severity: 'error', summary: 'Error', detail: 'Ocurrio un error', life: 2000 });
    } finally {
      setStateLoading(false);
    }
  }

  const deleteShapes = () => {
    const newArray = shapes.filter((shape: any) => shape !== currentShape);
    setShapes(newArray);
  }

  const shapeDelete = async () => {
    setStateLoading(true);
    try {
      if (currentShape?.id) {
        await deleteShape(currentShape?.id, session?.accessToken);
        deleteShapes();
      } else {
        deleteShapes();
      }

    } catch (error) {
      console.log("Ocurrion un error", error);
      toast.current.show({ severity: 'error', summary: 'Error', detail: 'Ocurrio un error', life: 2000 });
    } finally {
      setStateLoading(false);
    }
  }
  return (
    <div>
      {console.log(currentShape)}
      <CustomSpinner state={stateLoading} />
      <Toast ref={toast} />
      <ModalSaveShapes shapes={shapes} setShapes={setShapes} displayModalShapeSave={saveData} setDisplayModalShapeSave={setSaveData}></ModalSaveShapes>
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
        <CustomizationDetails />
        <SetEditSystem loaded={loaded} updateLoader={setLoaded} updateShape={setCurrentShape} setDisplayCreateShape={setViewModal} />
        <DrawShapes shapes={shapes} shapeSelect={shapeSelect} shapeSelected={shapeSelected} setShapeSelected={setShapeSelected} setDisplayInfoSidebar={setVisibleInfo} setCurrentShape={setCurrentShape} />
      </MapContainer>
      <CreateShape shapes={shapes} setShapes={setShapes} displayCreateShape={viewModal} setDisplayCreateShape={setViewModal} currentShape={currentShape} map={maps_id} save={save} />
      <ModalInformationShape displayInfoSidebar={visibleInfo} setDisplayInfoSidebar={setVisibleInfo} shapeSelected={shapeSelected} shapes={shapes} setShapes={setShapes} setShapeSelected={setShapeSelected} setVisibleSave={setVisibleSave} deleteShape={shapeDelete} edit={edit} currentShape={currentShape} visibleEdit={visibleEdit} setVisibleEdit={setVisibleEdit}/>

      <ConfirmSaveShape
        saveShape={saveShape}
        infoShape={currentShape}
        visible={visibleSave}
        close={() => setVisibleSave(false)}
      />

    </div >
  )
}

export default PlaneSVG
