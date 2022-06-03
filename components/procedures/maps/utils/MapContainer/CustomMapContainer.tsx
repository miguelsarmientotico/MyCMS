import { MapContainer, ImageOverlay, useMap } from 'react-leaflet'
import L from "leaflet";
import 'leaflet-draw'
import { Children, useCallback, useEffect, useRef, useState } from 'react';
import { bounds } from './config/StaticData';
import { createShape, deleteShape as deleteShapeById, editeShape, getMapWithShape } from 'api/FetchData/maps_shapes/ShapesFetch';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { Toast } from 'primereact/toast';
import { MapMode } from 'types/ConstantesShape';
import useMapAlarma from 'hooks/maps/HookAlarma';
import { ShapeAlarm, ShapeAlarmStore, ShapeAlarmUpdate, TypeShapeContent } from 'types/map/MapShape';
import { CustomizationDetails } from './config/CustomizationDetails';




export const emptyAlarma: ShapeAlarm = {
  id: 0,
  item_shape: "",
  color_shape: "#B80000",
  tag: "",
  instrument_shape: "",
  description: "",
  cause_shape: "",
  solution_shape: "",
  map_id: null,
  type_shape: TypeShapeContent.INFORMATION
}

interface PropsCustomMapContainer {
  url: string;
  maxZoom?: number;
  children?: any;
  
}

const CustomMapContainer = ({ url, maxZoom = 1, children  }: PropsCustomMapContainer) => {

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
      style={{ height: '100vh', width: '100wh' }}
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
