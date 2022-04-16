import { MapContainer, useMap, ImageOverlay, useMapEvents, useMapEvent, TileLayer } from 'react-leaflet'
import L from "leaflet";
import 'leaflet-draw'
import { useEffect, useState } from 'react';
import { Shape } from 'types/ShapeType';
import { CustomizationDetails, SetEditSystem } from './Custom/CustomEditShape';
import { bounds } from './Custom/StaticData';
import CreateShape from './CreateShape';
import ModalInformationShape from './ModalInformationShape';
import { Dialog } from 'primereact/dialog';
import ModalSaveShapes from './ModalSaveShapes';
import { getMapWithShape } from 'api/FetchData/maps_shapes/ShapesFetch';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import { DrawShapes } from './Custom/DrawShape';

const PlaneSVG = () => {
  const { data: session, status } = useSession()
  //const response = await getShapeById(id, session?.accessToken)
  //const request = await getMapWithShape(map_id, session?.accessToken);

  const router = useRouter();
  const [shapes, setShapes] = useState<any[]>([]);
  const [viewModal, setViewModal] = useState(false);
  const [currentShape, setCurrentShape] = useState<Shape | null>();
  const [loaded, setLoaded] = useState(false);
  const [saveData, setSaveData] = useState(false)

  const [maps_id, setMaps_id] = useState<any>();
  const [mapUrl, setMapUrl] = useState<any>("")

  const [visibleInfo, setVisibleInfo] = useState(false);
  const [shapeSelected, setShapeSelected] = useState<L.Polygon | L.Circle | null>(null)
  let shapeSelect: L.Polygon | L.Circle | null = null;

  const [coordenas, setCoordenass] = useState<any>([]);
  const [currentCoordenada, setCurrentCoordenada] = useState<any>([]);
  const [infoShape, setInfoShape] =  useState<Shape | null>();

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

    if(rshape.length > 0){
      let shape = rshape[0];
      setInfoShape({...shape});
      setCoordenass([...shape.coordinates_shape]);
    }
  }
  const addCoordenada = (coordenada: any) => {
    console.log(coordenada);
    let data = [...coordenas];
    data.push(coordenada);
    setCoordenass(data);
    console.log("Coordendas", coordenas);
  }

  const deleteCoordenada = () => {
    console.log("Eliminando", currentCoordenada);
    const newArray = coordenas.filter((sItem: any) => sItem !== currentCoordenada);
    if(newArray == coordenas.length) {
      
    };
    setCoordenass(newArray);
  }

  


  return (
    <div>
      {console.log(coordenas)}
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
        <DrawShapes shapes={shapes} shapeSelect={shapeSelect} shapeSelected={shapeSelected} setShapeSelected={setShapeSelected} setDisplayInfoSidebar={setVisibleInfo} coordenadas={coordenas} setCurrentCoordenada={setCurrentCoordenada} infoShape={infoShape}/>
        <CustomizationDetails />
        <SetEditSystem loaded={loaded} updateLoader={setLoaded} updateShape={setCurrentShape} setDisplayCreateShape={setViewModal} setShapes={setCoordenass} shapes={coordenas} />



      </MapContainer>

      <CreateShape shapes={shapes} setShapes={setShapes} displayCreateShape={viewModal} setDisplayCreateShape={setViewModal} currentShape={currentShape} map={maps_id} coordenas={coordenas} addCoordenada={addCoordenada} />
      <ModalInformationShape displayInfoSidebar={visibleInfo} setDisplayInfoSidebar={setVisibleInfo} shapeSelected={shapeSelected} shapes={shapes} setShapes={setShapes} setShapeSelected={setShapeSelected} coordenadas={coordenas} deleteCoordenada={deleteCoordenada} infoShape={infoShape} setInfoShape={setInfoShape} />
    </div >
  )
}

export default PlaneSVG
