import L, { DrawOptions, LeafletEvent } from "leaflet";

export const southWest = L.latLng(0, 0)
export const northEast = L.latLng(1160, 2048);
export const bounds = L.latLngBounds(southWest, northEast);
