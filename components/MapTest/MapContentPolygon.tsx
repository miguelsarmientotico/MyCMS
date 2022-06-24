import React, { useState, useEffect, useRef } from 'react';


import { TileLayer, Map, VectorLayer, Marker, MapTool, control, Polygon } from 'maptalks';

const MapContentPolygon = () => {

    const myRef = useRef<any>(null);
    const [load, setLoad] = useState(true);
    let map: Map;
    const refMap = useRef<any>(null);
    const refPolygon = useRef<any>(null);

    useEffect(() => {
        renderMap();
    }, [])


    const drawPoligon = () => {
        const currentMap: any = map;
        const center = map.getCenter();
        const polygon = new Polygon([
            center.add(-0.005, 0.005),
            center.add(0.005, 0.005),
            center.add(0.005, -0.005),
            center.add(-0.005, -0.005)
        ], {
            symbol: {
                polygonFill: '#fff',
                polygonOpacity: 0
            }
        });
        currentMap.getLayer('v').addGeometry(polygon);
        refPolygon.current = polygon;
    }

    const renderMap = () => {
        if (load) {
            
            map = new Map(myRef.current, {
                center: [-0.113049, 51.498568],
                zoom: 14,
                baseLayer: new TileLayer('base', {
                    urlTemplate: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',
                    subdomains: ["a", "b", "c", "d"],
                    attribution: '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>'
                }),
                layers: [
                    new VectorLayer('v')
                ],

            });

            refMap.current = map;
            drawPoligon();
            setLoad(false);
        }
    }

    const onClick = () => {
        console.log(refMap.current);
        const map = refMap.current;
        const polygon = refPolygon.current;
        map.fitExtent(polygon.getExtent(), 0);
    }
    return (
        <div >
            <div className='absolute z-100 right-5 top-5'>
                <button className='p-3 bg-black text-white' onClick={onClick}>Centrar </button>

            </div>
            <div ref={myRef} className="bg-gray-400" style={{ width: "100vw", height: "100vh" }}>

            </div>

        </div>
    )
}


export default MapContentPolygon;
