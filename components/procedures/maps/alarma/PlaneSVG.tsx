import { MapContainer, ImageOverlay } from 'react-leaflet'
import L from "leaflet";
import 'leaflet-draw'
import { useEffect, useRef, useState } from 'react';
import { Shape } from 'types/ShapeType';
import { CustomizationDetails, SetEditSystem } from './Custom/CustomEditShape';
import { bounds } from './Custom/StaticData';
import CreateShape from './modals/CreateShape';
import ModalInformationShape from './modals/ModalInformationShape';
import { createShape, deleteShape, editeShape, getMapWithShape } from 'api/FetchData/maps_shapes/ShapesFetch';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import { DrawShapes } from './Custom/DrawShape';
import CustomSpinner, { CustomLoadMap } from 'components/evaluations/admin/utilities/CustomSpinner';
import { Toast } from 'primereact/toast';
import { MapMode, MAP_MODE_CREATE, MAP_MODE_EDIT, TYPE_INFORMATION_SHAPE } from 'types/ConstantesShape';
import ActionsButtonEnclavamiento from './Custom/ActionsButtonAlarma';
import ActionsButtonAlarma from './Custom/ActionsButtonAlarma';
import ModalEditOnlyShape from './modals/ModalEditOnlyShape';
import { set } from 'nprogress';

export const emptyAlarma: any = {
  id: "",
  item_shape: "",
  color_shape: "#B80000",
  tag: "",
  instrument_shape: "",
  description: "",
  cause_shape: "",
  solution_shape: "",
  type_shape: TYPE_INFORMATION_SHAPE
}

const PlaneSVG = () => {



  const { data: session, status } = useSession()
  const toast = useRef<any>(null);
  const router = useRouter();
  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const [loaded, setLoaded] = useState(false);

  const [shapes, setShapes] = useState<any[]>([]);
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleEdit, setVisibleEdit] = useState(false)
  const [visibleOnlyShapeEdit, setVisibleOnlyShapeEdit] = useState(false)

  const [visibleInfo, setVisibleInfo] = useState(false);
  const [currentShape, setCurrentShape] = useState<Shape | null>(emptyAlarma);

  const [mapUrl, setMapUrl] = useState<any>("")

  const [coordinates, setCoordinates] = useState<any>(null);

  const [isDrawing, setDrawing] = useState(false);
  const [load, setLoad] = useState(true);
  const [modeMap, setModeMap] = useState<MapMode>(MapMode.CREATE);


  useEffect(() => {
    if (status == "authenticated" && router.query.map) {
      requesMapData();
    }
  }, [router, status])

  const changeModeMap = (modo: MapMode) => {
   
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
    
  }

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
    setLoad(false);
  }

  const addShapes = (shape: any) => {
    let data = [...shapes];
    data.push(shape);
    setShapes(data);
    setCurrentShape(shape);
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
    let map_id = router.query.map;
    let coordinates_shape = coordinates;
    let data = { ...shape, map_id, coordinates_shape };
    try {
      const response = await createShape(data, session?.accessToken);
      data = { ...data, id: response.data.data.id };
      addShapes(data);
      setVisibleCreate(false)
      setVisibleInfo(true);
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

  const edit = async (id: any, shape: any) => {
    setStateLoading(true);
    let data = { ...shape };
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
    const newArray = shapes.filter((shape: any) => shape.id !== currentShape?.id);
    setShapes(newArray);
  }
  const [openModal, setOpenModal] = useState(false);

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



  const openCreate = (coordinates: any) => {
    setCoordinates(coordinates);
    setOpenModal(true);
    // setVisibleEdit(true);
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
      <ActionsButtonAlarma changeModeMap={changeModeMap} modeMap={modeMap}></ActionsButtonAlarma>
      <div className="fixed top-10 left-4 z-100" >
        <button className='bg-blue-700' onClick={() => setVisibleOnlyShapeEdit(!visibleOnlyShapeEdit)}>IsDrawing: </button><b>{isDrawing ? "TRUE" : "FALSE"}</b>
      </div>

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
        <SetEditSystem loaded={loaded} setLoaded={setLoaded} openCreate={openCreate} setDrawing={setDrawing} />
        <DrawShapes
          shapes={shapes}
          currentShape={currentShape}
          setDisplayInfoSidebar={setVisibleInfo}
          setCurrentShape={setCurrentShape}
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
        currentShape={currentShape}
        visibleEdit={visibleEdit}
        setVisibleEdit={setVisibleEdit}
      />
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
