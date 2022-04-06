import { MapContainer, useMap, ImageOverlay, useMapEvents, useMapEvent, TileLayer } from 'react-leaflet'
import L, { DrawOptions, LeafletEvent } from "leaflet";
import 'leaflet-draw'
import { useEffect, useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { useFormik } from 'formik';
import { useRouter } from 'next/router';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import { Shape } from 'types/ShapeType';

import { useSession } from 'next-auth/react';
import { CustomizationDetails, DrawShapes, SetEditSystem } from './Custom/CustomEditShape';
import { bounds } from './Custom/StaticData';
import CreateShape from './CreateShape';
import ModalInformationShape from './ModalInformationShape';

const PlaneSVG = () => {
  //const response = await getShapeById(id, session?.accessToken)
  //const request = await getMapWithShape(map_id, session?.accessToken);

  const route = useRouter()
  const { data: session, status } = useSession()

  const [shapes, setShapes] = useState<any[]>([]);
  const [viewModal, setViewModal] = useState(false);
  const [currentShape, setCurrentShape] = useState<Shape | null>();
  const [loaded, setLoaded] = useState(false);

  const [visibleInfo, setVisibleInfo] = useState(false);
  //const [shapeSelected, setShapeSelected] = useState<L.Polygon | L.Circle | null>(null)
  let shapeSelected: L.Polygon | L.Circle | null = null;



  return (
    <div>
      <CreateShape shapes={shapes} setShapes={setShapes} viewModal={viewModal} setViewModal={setViewModal} currentShape={currentShape} />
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
        <SetEditSystem loaded={loaded} updateLoader={setLoaded} updateShape={setCurrentShape} displayModal={setViewModal} />
        <DrawShapes shapes={shapes} shapeSelected={shapeSelected} setViewModal={setVisibleInfo} />
      </MapContainer>
      <ModalInformationShape visible={visibleInfo} setViewModal={setVisibleInfo} />
    </div >
  )
}

export default PlaneSVG
