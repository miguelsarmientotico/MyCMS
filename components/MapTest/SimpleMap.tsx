import React, { useState, useEffect, useRef } from 'react';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';

import { TileLayer, Map, VectorLayer } from 'maptalks';

const SimpleMap = () => {

    const myRef = useRef<any>(null);
    const [load, setLoad] = useState(true);
    let mapa: Map;

    useEffect(() => {
        renderMap();
    }, [])


    const renderMap = () => {
        if (load) {
            mapa = new Map(myRef.current, {
                center: [0, 0],
                zoom: 2,
                baseLayer: new TileLayer('base', {
                    'urlTemplate': 'http://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',
                    'subdomains': ['a', 'b', 'c', 'd'],
                    'attribution': '&copy; <a href="http://www.osm.org/copyright">OSM</a> contributors, ' +
                        '&copy; <a href="https://carto.com/attributions">CARTO</a>'
                })
            });
            setLoad(false);
        }
    }
    return (
        <div >
           

                <div ref={myRef} className="bg-gray-400" style={{width:"100vw", height:"100vh"}}>
                </div>

           

        </div>
    )
}


export default SimpleMap;
