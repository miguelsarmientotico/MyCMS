import { MapContainer, ImageOverlay } from 'react-leaflet'
import L from "leaflet";
import 'leaflet-draw'
import { useEffect, useRef, useState } from 'react';
import { Shape } from 'types/ShapeType';
import { CustomizationDetails, SetEditSystem } from './Custom/CustomEditShape';
import { bounds } from './Custom/StaticData';
import CreateShape from './modals/CreateShape';
import ModalInformationShape from './modals/ModalInformationShape';
import { createShape, deleteShape, editeShape, getMapWithShape, getMapWithShapeEnclavamientoChild } from 'api/FetchData/maps_shapes/ShapesFetch';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import { DrawShapes } from './Custom/DrawShape';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { Toast } from 'primereact/toast';
import { MapMode, TYPE_INFORMATION_SHAPE } from 'types/ConstantesShape';
import ActionsButtonEnclavamiento from './Custom/ActionsButtonEnclavamiento';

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
  const toast = useRef<any>(null);
  const router = useRouter();
  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const [loaded, setLoaded] = useState(false);

  const [visibleCreate, setViewModal] = useState(false);
  const [visibleEdit, setVisibleEdit] = useState(false)
  const [visibleOnlyShapeEdit, setVisibleOnlyShapeEdit] = useState(false)
  const [visibleInfo, setVisibleInfo] = useState(false);

  const [mapUrl, setMapUrl] = useState<string>("")

  const [coordinates, setCoordinates] = useState<any>(null);

  const [isDrawing, setDrawing] = useState(false);
  const [load, setLoad] = useState(true);
  const [modeMap, setModeMap] = useState(MapMode.CREATE);

  const [shapes, setShapes] = useState<any[]>([]);
  const [currentShape, setCurrentShape] = useState<Shape | null>(empty);


  const [shapeSelected, setShapeSelected] = useState<L.Polygon | L.Circle | null>(null)
  let shapeSelect: L.Polygon | L.Circle | null = null;

  useEffect(() => {
    if (status == "authenticated" && router.query.map) {
      requesMapData();
    }
    if (!session && status != "loading") {
      router.push(`/login`);
    }
  }, [router, status])


  const requesMapData = async () => {
    const request = await getMapWithShapeEnclavamientoChild(router.query.map, session?.accessToken);
    const data = await request.data;
    const payload = data?.data;
    setMapUrl(payload?.image_url)
    const rshape = payload?.shapes_childs;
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
        newCurrentShape = { ...shape };
        return newCurrentShape;
      }
      return item;
    });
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
      toastShowOk()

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
  const edit = async (id: any, shape: any) => {
    setStateLoading(true);

    let data = { ...shape };

    try {
      const response = await editeShape(id, data, session?.accessToken);
      editShapes(data);
      setVisibleEdit(false)
      toastShowOk()

    } catch (error) {
      console.log("Ocurrion un error", error);
      toastShowError();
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
      toastShowError();
    } finally {
      setStateLoading(false);
    }
  }
  return (
    <div>
      <CustomSpinner state={stateLoading} />
      <Toast ref={toast} />
      <ActionsButtonEnclavamiento></ActionsButtonEnclavamiento>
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
        <DrawShapes shapes={shapes} shapeSelect={shapeSelect} setShapeSelected={setShapeSelected} setDisplayInfoSidebar={setVisibleInfo} setCurrentShape={setCurrentShape} />
      </MapContainer>
      <CreateShape displayCreateShape={visibleCreate} setDisplayCreateShape={setViewModal} currentShape={currentShape} save={save} />
      <ModalInformationShape displayInfoSidebar={visibleInfo} setDisplayInfoSidebar={setVisibleInfo} shapeSelected={shapeSelected} setShapeSelected={setShapeSelected} deleteShape={shapeDelete} edit={edit} currentShape={currentShape} visibleEdit={visibleEdit} setVisibleEdit={setVisibleEdit} />


    </div >
  )
}

export default PlaneSVG
