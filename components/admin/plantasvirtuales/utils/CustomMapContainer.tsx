import { MapContainer, ImageOverlay, useMap } from 'react-leaflet'
import L from "leaflet";
import { bounds } from './config/StaticData';
import { useState } from 'react';
import CustomizationDetails from './config/CustomizationDetails';


export interface PropsCustomMapPlantContainer {
  url?: string;
  maxZoom?: number;
  minZoom?: number;
  children?: any;
  doubleClickZoom?:boolean
}

const CustomMapPlantContainer = ({ children, maxZoom = 6, minZoom = 4, doubleClickZoom=true, url="/maps/PlantaVirtual.jpg" }: PropsCustomMapPlantContainer) => {
  const [load, setLoad] = useState(true);
  return (
    <div className='mapas-planta-virtual'>
      <MapContainer
        crs={L.CRS.Simple}
        minZoom={minZoom}
        maxZoom={maxZoom}
        zoomDelta={0.25}
        zoomSnap={0.25}
        zoomControl={false}
        wheelPxPerZoomLevel={240}
        style={{ height: '100vh', width: '100wh' }}
        doubleClickZoom={doubleClickZoom} 
        >

        <ImageOverlay
          url={url}
          bounds={bounds}
          opacity={0.9}
          zIndex={10}
        />
       <CustomizationDetails load={load} setLoad={setLoad} />
        {children}


      </MapContainer >
    </div>
  );
}

export default CustomMapPlantContainer
