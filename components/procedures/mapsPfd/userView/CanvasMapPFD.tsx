
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react'
import { ImageOverlay, MapContainer } from 'react-leaflet';
import { Map } from 'types/ProcedureTypes';
import InfoShapePanel from './components/InfoShapePanel';
import L from "leaflet";
import 'leaflet-draw'
import { bounds } from '../pfds/Custom/StaticData';
import { getShapesFromByMapID } from 'api/FetchData/procedures/MapService';
import DrawPFD from './components/DrawPFD';
import { Shape } from 'types/ShapeType';
import LeyendButtons from '../pfds/Custom/LeyendButtons';

const CanvasMapPFD = () => {

  const { data: session, status } = useSession()
  const router = useRouter();

  const [currentShape, setCurrentShape] = useState<Shape>();
  const [mapInfo, setMapInfo] = useState<Map>();
  const [shapes, setShapes] = useState<Shape[]>([]);

  const [viewShapesPanel, setViewShapesPanel] = useState(false);
  const [loader, setLoader] = useState(false);
  const [currentPFDLine, setCurrentPFDLine] = useState<any>();

  const getMapInfo = async () => {
    let mapID = router.query.map;
    console.log(mapID)
    try {
      if (mapID && status == "authenticated") {
        setLoader(true);
        const requestMap = await getShapesFromByMapID(mapID, session?.accessToken);
        const payload = await requestMap.data.data;

        let childs = payload?.shapes_childs;
        let { shapes_childs, ...infoShapes } = payload;
        childs = childs.map((e: Shape) => {
          if (e.coordinates_shape) {
            let shapeObj = JSON.parse(e.coordinates_shape);
            let shape: Shape = { ...e, coordinates_shape: shapeObj }
            return shape;
          }
        })
        setMapInfo(infoShapes);
        setShapes(childs);
      }
    } catch (error) {

    } finally {
      setLoader(false)
    }
  }

  useEffect(() => {
    getMapInfo();
  }, [router, status])



  return (
    <div>
      <div id="map" className={`preloader ${loader ? 'z-1100' : 'complete z-0'}`}></div>
      <InfoShapePanel
        information={currentShape}
        visible={viewShapesPanel}
        setVisible={setViewShapesPanel}
      />
      <LeyendButtons shapes={shapes} current={currentPFDLine} setCurrent={setCurrentPFDLine} />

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
        style={{ height: '100vh', width: '100vw' }}
        className="bg-white"
      >
        <ImageOverlay
          url={`${mapInfo?.image_url}`}
          bounds={bounds}
          opacity={0.9}
          zIndex={10}
        />

        <DrawPFD
          shapes={shapes}
          currentShape={currentShape}
          setStatusView={setViewShapesPanel}
          setCurrentShape={setCurrentShape}
          leyend={currentPFDLine}
        />
      </MapContainer>
    </div >
  )
}

export default CanvasMapPFD