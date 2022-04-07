import { MapContainer, useMap, ImageOverlay, useMapEvents, useMapEvent, TileLayer } from 'react-leaflet'
import L from "leaflet";
import 'leaflet-draw'
import { useEffect, useState } from 'react';
import { Shape } from 'types/ShapeType';
import { CustomizationDetails, DrawShapes, SetEditSystem } from './Custom/CustomEditShape';
import { bounds } from './Custom/StaticData';
import CreateShape from './CreateShape';
import ModalInformationShape from './ModalInformationShape';
import { Dialog } from 'primereact/dialog';

const PlaneSVG = () => {
  //const response = await getShapeById(id, session?.accessToken)
  //const request = await getMapWithShape(map_id, session?.accessToken);

  const [shapes, setShapes] = useState<any[]>([]);
  const [viewModal, setViewModal] = useState(false);
  const [currentShape, setCurrentShape] = useState<Shape | null>();
  const [loaded, setLoaded] = useState(false);
  const [saveData, setSaveData] = useState(false)

  const [visibleInfo, setVisibleInfo] = useState(false);
  const [shapeSelected, setShapeSelected] = useState<L.Polygon | L.Circle | null>(null)
  let shapeSelect: L.Polygon | L.Circle | null = null;
  let mapa_id = 3;



  return (
    <div>
      <div className="fixed top-1/2 left-5 z-100" onClick={() => { setSaveData(true) }}>
        <i className="pi pi-save text-white bg-var2-pantone-inco p-2 rounded-lg shadow-navbtn hover:shadow-navbtn-focus transition duration-200 cursor-pointer"
          style={{ 'fontSize': '1.5em' }}
        />
      </div>
      <Dialog onHide={() => setSaveData(false)} visible={saveData} ></Dialog>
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
          url={"/planos/PlanoPrueba.svg"}
          bounds={bounds}
          opacity={0.9}
          zIndex={10}
        />
        <CustomizationDetails />
        <SetEditSystem loaded={loaded} updateLoader={setLoaded} updateShape={setCurrentShape} setDisplayCreateShape={setViewModal} />
        <DrawShapes shapes={shapes} shapeSelect={shapeSelect} shapeSelected={shapeSelected} setShapeSelected={setShapeSelected} setDisplayInfoSidebar={setVisibleInfo} />
      </MapContainer>
      <CreateShape shapes={shapes} setShapes={setShapes} displayCreateShape={viewModal} setDisplayCreateShape={setViewModal} currentShape={currentShape} />
      <ModalInformationShape displayInfoSidebar={visibleInfo} setDisplayInfoSidebar={setVisibleInfo} shapeSelected={shapeSelected} />
    </div >
  )
}

export default PlaneSVG
