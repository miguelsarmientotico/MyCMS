import { MapContainer, ImageOverlay, useMap } from 'react-leaflet'
import L from "leaflet";
import 'leaflet-draw'
import { bounds } from './config/StaticData';
import { CustomizationDetails } from './config/CustomizationDetails';




export interface PropsCustomMapContainer {
  url: string;
  maxZoom?: number;
  children?: any;
  style?:any;
}

const CustomMapContainer = ({ url, children, maxZoom = 1, style={ height: '100vh', width: '100wh' }}: PropsCustomMapContainer) => {

  return (
    <MapContainer
      crs={L.CRS.Simple}
      minZoom={-2}
      maxZoom={maxZoom}
      zoom={-1}
      zoomDelta={0.25}
      zoomSnap={0.25}
      zoomControl={false}
      wheelPxPerZoomLevel={240}
      bounds={bounds}
      style={style}
      className="bg-white"

    >
      <ImageOverlay
        url={url}
        bounds={bounds}
        opacity={0.9}
        zIndex={10}
      />
      <CustomizationDetails />
      {children}


    </MapContainer>
  );
}

export default CustomMapContainer
