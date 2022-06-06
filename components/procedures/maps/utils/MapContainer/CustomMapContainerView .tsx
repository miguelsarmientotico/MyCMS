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
import CustomMapContainer, { PropsCustomMapContainer } from './CustomMapContainer';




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



const CustomMapContainerView = ({ url, children, maxZoom = 1, style = { height: 'calc(100vh - 80px)', width: '100vw' } }: PropsCustomMapContainer) => {

  return (
    <CustomMapContainer
      url={url}
      maxZoom={maxZoom}
      style={style}
    >
      {children}
    </CustomMapContainer>

  );
}

export default CustomMapContainerView
