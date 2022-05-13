import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react'
import { ImageOverlay, MapContainer } from 'react-leaflet';
import { Shape } from 'types/ShapeType';
import L from "leaflet";
import 'leaflet-draw'
import { bounds } from '../../alarm/Custom/StaticData';
import { getProcedureByIdType } from 'api/FetchData/procedures/MapService';
import { InformationLazo, Map, Procedure } from 'types/ProcedureTypes';
import InfoPanel from './components/InfoPanel';
import { getMapWithShapeEnclavamientoChild } from 'api/FetchData/maps_shapes/ShapesFetch';
import InfoShapePanel from './components/InfoShapePanel';
import { DrawLazoShapes } from './components/DrawLazoShapes';
import { ENCLAVAMIENTO } from 'types/ConstantesShape';
import DataImagenesButton from '../imagenes/DataImagenesButton';

const CanvasMap = () => {
  const { data: session, status } = useSession()
  //const response = await getShapeById(id, session?.accessToken)
  //const request = await getMapWithShape(map_id, session?.accessToken);
  const router = useRouter();
  const [fullMaps, setFullMaps] = useState<Map[]>([])
  const [showSideInfo, setShowSideInfo] = useState(false)
  const [currentMap, setCurrentMap] = useState<Map | null>();
  const [currenMapShapes, setCurrenMapShapes] = useState<any[]>([]);
  const [currentShape, setCurrentShape] = useState<any>(null);
  const [loader, setLoader] = useState(true);
  const [shapeSelect, setShapeSelect] = useState<any>();
  const [showShapeInfo, setShowShapeInfo] = useState(false);
  let shapeSelected: any = null;

  const handleSetShape = (e: any) => {
    setShapeSelect(e)
  }

  useEffect(() => {
    setShapeSelect(shapeSelected)

  }, [shapeSelected])

  useEffect(() => {
    if (status == "authenticated" && router.query.file) {
      setShowShapeInfo(false);
      requesMapData();
    }
  }, [router, status])

  const requesMapData = async () => {
    const file_id = router.query.file;
    const request = await getProcedureByIdType(file_id, ENCLAVAMIENTO, session?.accessToken);
    const payload: Procedure[] = await request.data.data;

    let flistMap: Map[] = [];
    payload.map((procedure: Procedure, index) => {
      if (procedure.filter_maps) {
        for (const mapa of procedure?.filter_maps)
          flistMap.push(mapa)
      }
    })
    setFullMaps(flistMap);
    setCurrentMap(flistMap[0]);
  }

  const requestShapesFromMap = async () => {
    if (currentMap) {
      setLoader(true);
      const request = await getMapWithShapeEnclavamientoChild(currentMap?.id, session?.accessToken);
      const response = await request.data.data;
      const resShapes: Shape[] = response.shapes_childs;
      setCurrenMapShapes(resShapes);
      /* setCurrentInfo({
         color: resShapes.color_shape,
         tag: resShapes.tag,
         strategy: resShapes.cause_shape,
         purpose: resShapes.description,
         autoControl: resShapes.solution_shape,
         actions: resShapes.actions
       })*/
      setLoader(false)
    }
  }

  useEffect(() => {
    if (showShapeInfo) {
      setShowSideInfo(false)
    }
    if (showSideInfo) {
      setShowShapeInfo(false)
    }
  }, [showShapeInfo, showSideInfo])


  return (

    <div>
      <div id="map" className={`preloader ${loader ? 'z-1100' : 'complete z-0'}`}></div>
      <InfoPanel
        visible={showSideInfo}
        setVisible={setShowSideInfo}
        mapas={fullMaps}
        currentMap={currentMap}
        setCurrentMap={setCurrentMap}
        requestShape={requestShapesFromMap}
      />
      <InfoShapePanel
        information={currentShape}
        visible={showShapeInfo}
        setVisible={setShowShapeInfo}
      />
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
        style={{ height: 'calc(100vh - 80px)', width: '100vw' }}
        className="bg-white"
      >
        <ImageOverlay
          url={currentMap?.image_url + ""}
          bounds={bounds}
          opacity={0.9}
          zIndex={10}
        />

        <DrawLazoShapes
          shapes={currenMapShapes}
          shapeSelect={shapeSelect}
          setStatusView={setShowShapeInfo}
          setCurrentShape={setCurrentShape}
        />
         <DataImagenesButton map={currentMap}></DataImagenesButton>
      </MapContainer>
     
    </div >
  )
}

export default CanvasMap