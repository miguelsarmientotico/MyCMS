import { MapContainer, ImageOverlay } from 'react-leaflet'
import L from "leaflet";
import 'leaflet-draw'
import { useCallback, useEffect, useRef, useState } from 'react';
import { Shape } from 'types/ShapeType';
import { CustomizationDetails, SetEditSystem } from './Custom/CustomEditShape';
import { bounds } from './Custom/StaticData';
import CreateShape from './modals/CreateShape';
import ModalInformationShape from './modals/ModalInformationShape';
import { createShape, deleteShape, editeShape, getMapWithShape, getMapWithShapeEnclavamientoChild } from 'api/FetchData/maps_shapes/ShapesFetch';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import { DrawShapes } from './Custom/DrawShape';
import CustomSpinner, { CustomLoadMap } from 'components/evaluations/admin/utilities/CustomSpinner';
import { Toast } from 'primereact/toast';
import { MapMode, TYPE_INFORMATION_SHAPE } from 'types/ConstantesShape';
import ActionsButtonEnclavamiento from './Custom/ActionsButtonEnclavamientoChildren';
import ModalEditOnlyShape from '../modals/ModalEditOnlyShape';
export const emptyEnclavamientoChildren: any = {
  id: "",
  item_shape: "",
  color_shape: "#B80000",
  tag: "",
  description: "",
  cause_shape: "",
  solution_shape: "",
  type_shape: TYPE_INFORMATION_SHAPE,
  shapes_parents: []
}
const PlaneSVG = () => {

  const { data: session, status } = useSession()
  const toast = useRef<any>(null);
  const router = useRouter();
  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const [visibleOnlyShapeEdit, setVisibleOnlyShapeEdit] = useState(false)



  const [coordinates, setCoordinates] = useState<any>(null);
  const [shapes, setShapes] = useState<any[]>([]);
  const [shapesInfo, setShapesInfo] = useState<any[]>([]);
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleInfo, setVisibleInfo] = useState(false);
  const [visibleEdit, setVisibleEdit] = useState(false)

  const [currentShape, setCurrentShape] = useState<Shape | null>(emptyEnclavamientoChildren);
  const [loaded, setLoaded] = useState(false);

  const [maps_id, setMaps_id] = useState<any>();
  const [mapUrl, setMapUrl] = useState<any>("")


  const [shapeSelected, setShapeSelected] = useState<L.Polygon | L.Circle | null>(null)

  const [isDrawing, setDrawing] = useState(false);
  const [load, setLoad] = useState(true);
  const [modeMap, setModeMap] = useState(MapMode.CREATE);

  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    if (status == "authenticated" && router.query.map) {
      requesMapData();
      setMaps_id(router.query.map);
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
        case MapMode.EDIT: {
          summary = "Modo Edición"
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
    const request = await getMapWithShapeEnclavamientoChild(router.query.map, session?.accessToken);
    const data = await request.data;
    const payload = data?.data;
    setMapUrl(payload?.image_url)
    const rshape = payload?.shapes_childs;
    setShapesInfo(rshape);
    setShapes(payload.shapes_enclavamiento_childs);
    console.log("Shapes Childs", payload.shapes_enclavamiento_childs);
    setLoad(false);
  }

  const toastShowOk = () => {
    toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 3000 });
  }
  const toastShowError = () => {
    toast.current.show({ severity: 'error', summary: 'Error', detail: 'Ocurrio un error', life: 2000 });
  }
  const openCreate = (coordinates: any) => {
    setCoordinates(coordinates);
    setOpenModal(true);
    // setVisibleEdit(true);
  }

  useEffect(() => {
    if (openModal) {
      if (modeMap == MapMode.CREATE) {
        setVisibleCreate(true);
      }
      if (modeMap == MapMode.EDIT) {
        // setVisibleInfo(true);
        if (currentShape?.id) {
          console.log("ABRIR", currentShape);
          setVisibleOnlyShapeEdit(true);
        }
        else {
          toast.current.show({ severity: 'error', summary: 'Seleccione Forma a Editar', detail: 'Seleccione una forma antes de dibujar', life: 2000 })
        }
      }

    }
    if (!visibleCreate || !visibleOnlyShapeEdit) {
      setOpenModal(false);
    }

  }, [openModal, visibleCreate, visibleOnlyShapeEdit])

  const addShapes = (shape: any) => {
    let data = [...shapes];
    data.push(shape);
    setCurrentShape(shape);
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
    let coordinates_shape = coordinates;
    let data = { ...shape, coordinates_shape };
    try {
      const response = await createShape(data, session?.accessToken);
      data = { ...data, id: response.data.data.id };
      addShapes(data);
      setVisibleCreate(false)
      toastShowOk()

    } catch (error) {
      toastShowError();
    } finally {
      setStateLoading(false);
    }
  }

  const edit = async (id: any, shape: any) => {
    setStateLoading(true);
    let data = { ...shape, id };

    try {
      const response = await editeShape(id, data, session?.accessToken);
      editShapes(data);
      setVisibleEdit(false)
      toastShowOk();

    } catch (error) {
      console.log("Ocurrion un error", error);
      toastShowError();
    } finally {
      setStateLoading(false);
    }
  }

  const editOnlyShape = async (id: any, values: any) => {
    setStateLoading(true);
    let coordinates_shape = coordinates;;
    let dataSimple = { ...values, coordinates_shape };
    let data = { ...currentShape, ...dataSimple };
    try {
      const response = await editeShape(id, dataSimple, session?.accessToken);
      editShapes(data);
      setVisibleOnlyShapeEdit(false)
      setVisibleInfo(true);
      toastShowOk();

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
        setVisibleInfo(false);
        toastShowOk();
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
      <CustomSpinner state={stateLoading} />
      <Toast ref={toast} />
      <CustomLoadMap load={load}></CustomLoadMap>
      <ActionsButtonEnclavamiento modeMap={modeMap} changeModeMap={changeModeMapMemo}></ActionsButtonEnclavamiento>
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
        <SetEditSystem
          loaded={loaded}
          setLoaded={setLoaded}
          openCreate={openCreate}
          setDrawing={setDrawing} />
        <DrawShapes
          shapes={shapes}
          currentShape={currentShape}
          setCurrentShape={setCurrentShape}
          setDisplayInfoSidebar={setVisibleInfo}
          shapesParents={shapesInfo}
          isDrawing={isDrawing}
          modeMap={modeMap}
        />
      </MapContainer>

      <CreateShape
        visible={visibleCreate}
        close={() => setVisibleCreate(false)}
        save={save}
        shapes={shapesInfo} />
      <ModalInformationShape
        displayInfoSidebar={visibleInfo}
        setDisplayInfoSidebar={setVisibleInfo}
        deleteShape={shapeDelete}
        edit={edit}
        currentShape={currentShape}
        visibleEdit={visibleEdit}
        setVisibleEdit={setVisibleEdit}
        shapesInfo={shapesInfo} />
      <ModalEditOnlyShape
        visible={visibleOnlyShapeEdit}
        close={() => setVisibleOnlyShapeEdit(false)}
        edit={editOnlyShape}
        currentShape={currentShape}
      ></ModalEditOnlyShape>

    </div >
  )
}

export default PlaneSVG
