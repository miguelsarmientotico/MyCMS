import React from 'react'
import { MapContainer, useMap, ImageOverlay, useMapEvent } from 'react-leaflet'
import * as L from "leaflet";
const PlaneSVG = () => {
  var southWest = L.latLng(0, 0)
  var northEast = L.latLng(1685, 2384);
  var bounds = L.latLngBounds(southWest, northEast);

  var southWest2 = L.latLng(0, -400)
  var northEast2 = L.latLng(1685, 2484);
  var bounds2 = L.latLngBounds(southWest2, northEast2);
  const DraggingEdit = () => {
    const map = useMapEvent('drag', () => {
      map.panInsideBounds(bounds2, { animate: false })
    })
    return null;
  }

  const CustomizationDetails = () => {
    const newMap = useMap()

    newMap.setMaxBounds(bounds2);
    newMap.fitBounds(bounds)
    newMap.setView([800, 1200], -1)
    return null;
  }


  return (
    <div>

      <MapContainer
        crs={L.CRS.Simple}
        minZoom={-1}
        maxZoom={1}
        zoomSnap={0}
        zoomDelta={0.25}
        zoomControl={false}
        bounds={[[0, 0], [1685, 2384]]}
        className="border-4 border-red-600"
        

      >
        <CustomizationDetails />
        <DraggingEdit />
        <ImageOverlay opacity={0.8} bounds={[[0, 0], [1685, 2384]]} url='/planos/PlanoPrueba.svg'></ImageOverlay>
      </MapContainer>
    </div>
  )
}

export default PlaneSVG
