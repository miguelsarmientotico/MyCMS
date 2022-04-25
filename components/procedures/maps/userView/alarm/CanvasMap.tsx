import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react'
import { ImageOverlay, MapContainer } from 'react-leaflet';
import { Shape } from 'types/ShapeType';
import L from "leaflet";
import 'leaflet-draw'
import { bounds } from '../../alarm/Custom/StaticData';
import { getMapTypes, getProcedureByIdType } from 'api/FetchData/procedures/MapService';
import { Map, Procedure } from 'types/ProcedureTypes';
import InfoPanel from '../alarm/components/InfoPanel';
import InfoShape from './components/InfoShape';

const CanvasMap = () => {
  const { data: session, status } = useSession()
  //const response = await getShapeById(id, session?.accessToken)
  //const request = await getMapWithShape(map_id, session?.accessToken);
  const router = useRouter();
  const [fullMaps, setFullMaps] = useState<Map[]>([])
  const [showSideInfo, setShowSideInfo] = useState(false)
  const [showInfoShape, setShowInfoShape] = useState(false)
  //url de mapa de alarma
  const [mapUrl, setMapUrl] = useState();

  useEffect(() => {
    if (status == "authenticated" && router.query.file && router.query.type) {
      requesMapData();
    }
  }, [router, status])

  //activa panel de info de shape
  const visibleInfoShape = () =>{
    setShowInfoShape(true)
    console.log("Active info shape")
    console.log(showInfoShape)
  }

  const requesMapData = async () => {
    const file_id = router.query.file;
    const type_id = router.query.type;
    const request = await getProcedureByIdType(file_id, type_id, session?.accessToken);
    const payload: Procedure[] = await request.data.data;
    let flistMap: Map[] = [];
    payload.map((procedure: Procedure, index) => {
      console.log(procedure)
      if (procedure.filter_maps) {
        for (const mapa of procedure?.filter_maps)
          flistMap.push(mapa)
      }
    })
    setFullMaps(flistMap);
  }

  return (
    <div>
      <button onClick={visibleInfoShape} className='border-4 p-3'>Click</button>
      <InfoPanel visible={showSideInfo} setVisible={setShowSideInfo} fullMaps={fullMaps} mapUrl={setMapUrl} />
      <InfoShape visible={showInfoShape} setVisible={setShowInfoShape} shapeSelected={undefined} />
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
      </MapContainer>
    </div >
  )
}

export default CanvasMap