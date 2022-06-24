import React, { useState, useEffect, useRef } from 'react';


import { TileLayer, Map, VectorLayer, Marker, MapTool, control } from 'maptalks';

const SimpleMapMarker = () => {

    const myRef = useRef<any>(null);
    const [load, setLoad] = useState(true);
    let map: Map;

    useEffect(() => {
        renderMap();
    }, [])


    const up = () => {
        map.panBy([0, -200]);
    }

    const down = () => {
        map.panBy([0, 200]);
    }

    const left = () => {
        map.panBy([-200, 0]);
    }

    const right = () => {
        map.panBy([200, 0]);
    }

    const toCoordinate = () => {
        let currentMap: any = map;
        const symbol = {
            markerType: 'X',
            markerLineColor: '#f00',
            markerLineWidth: 4,
            markerWidth: 20,
            markerHeight: 20
        };
        const coordinate = map.getCenter().add(0.008, 0.008);
        currentMap.getLayer('v')
            .clear()
            .addGeometry(new Marker(coordinate, { 'symbol': symbol }));
        map.panTo(coordinate);
    }

    const toolbar = () => {
        let toolbar = new control.Toolbar({
            items: [
                {
                    item: '↑',
                    click: up
                },
                {
                    item: '↓',
                    click: down
                },
                {
                    item: '←',
                    click: left
                },
                {
                    item: '→',
                    click: right
                },
                {
                    item: 'pan to',
                    click: toCoordinate
                }
            ]
        }).addTo(map);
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
            toolbar();

            setLoad(false);
        }
    }
    return (
        <div >
            <div ref={myRef} className="bg-gray-400" style={{ width: "100vw", height: "100vh" }}>
            </div>
        </div>
    )
}


export default SimpleMapMarker;
