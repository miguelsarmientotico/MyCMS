import L, { DrawOptions, LeafletEvent } from "leaflet";

const southWest = L.latLng(0, 0)
const northEast = L.latLng(33, 51);
export const bounds = L.latLngBounds(southWest, northEast);
const southWest2 = L.latLng(32.99023555965106, 0.0439453125)
const northEast2 = L.latLng(0.13183582116662096, 50.71289062500001);
export const bounds2 = L.latLngBounds(southWest2, northEast2);
