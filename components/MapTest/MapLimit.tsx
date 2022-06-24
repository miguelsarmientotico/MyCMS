import React, { useState, useEffect, useRef } from 'react';


import { TileLayer, Map, VectorLayer, Marker, MapTool, control, Polygon, ui} from 'maptalks';

const IMG = "/maps/PlantaVirtual.jpg";
const MapLimit = () => {
    const myRef = useRef<any>(null);
    const [load, setLoad] = useState(true);

    const refAnimation = useRef(true);



    let map: Map;
    let pitch = 0;
    let bearing = 0;
    let d = 'up'
    useEffect(() => {
        renderMap();
    }, [])


    const toolbar = () => {
        var toolbar = new control.Toolbar({
            items: [
                {
                    'item': 'pause',
                    'click': function () {
                        refAnimation.current = false;
                    }
                },
                {
                    'item': 'start',
                    'click': function () {
                        refAnimation.current = true;
                        changeView();
                    }
                },
                {
                    'item': 'reset',
                    'click': function () {
                        reset();
                    }
                }
            ]
        }).addTo(map);
    }

    const changeView = () => {
        if (pitch > 50) {
            d = 'down';
        } else if (pitch < 0) {
            d = 'up';
        }
        if (d === 'down') {
            pitch--;
        } else {
            pitch++;
        }
        map.setPitch(pitch);
        map.setBearing(bearing++);
        if (refAnimation.current) {
            requestAnimationFrame(changeView);
        }
    }

    const reset = () => {
        requestAnimationFrame(function () {
            refAnimation.current = false;
            pitch = 0;
            bearing = 0;
            map.setPitch(0);
            map.setBearing(0);
        });
    }


    const objectFit = () =>{
        const currentMap:any = map;
        let extent = currentMap.getExtent();
        currentMap.setZoom(currentMap.getZoom() - 2, { animation: false });
        // set map's max extent to map's extent at zoom 14
        currentMap.setMaxExtent(extent);

        currentMap.getLayer('v')
            .addGeometry(
                new Polygon(extent.toArray(), {
                    symbol: { 'polygonOpacity': 0, 'lineWidth': 5 }
                })
            );

    }
    const renderMap = () => {
        if (load) {
            map = new Map(myRef.current, {
                center: [-0.113049, 51.498568],
                zoom: 14,

                baseLayer: new TileLayer('base', {
                    urlTemplate: IMG,
                    subdomains: ["a", "b", "c", "d"],
                    attribution: '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>'
                }),
                layers: [
                    new VectorLayer('v')
                ],

            });
            objectFit();
            //changePitch(50, 50);

          

            toolbar();
            addMarkersHtml();

            setLoad(false);
        }
    }

    const addMarkers = () => {
        let currentMap: any = map;
        var center = map.getCenter();
        var m1 = new Marker(center.add(-0.008, -0.008));
        var m2 = new Marker(center.add(0.008, -0.008));
        var m3 = new Marker(center.add(-0.008, 0.008));
        var m4 = new Marker(center.add(0.008, 0.008));
        currentMap.getLayer('v').addGeometry(m1, m2, m3, m4);
    }

    const addMarkersHtml = () => {
        let currentMap: any = map;
        var center = map.getCenter();
        var m1 = new Marker(center.add(-0.008, -0.008));
        var m2 = new Marker(center.add(0.008, -0.008));
        var m3 = new Marker(center.add(-0.008, 0.008));
        var m4 = new Marker(center.add(0.008, 0.008));
        currentMap.getLayer('v').addGeometry(m1, m2, m3, m4);


        let content = `<img class="place-icon" src="/maps/PlantaVirtual.jpg"> <a href="/a" class="place-title">Nombre Planta</a>`
        const marker = new ui.UIMarker([-0.113049,51.49856], {
            'draggable'     : false,
            'single'        : false,
            'content'       : content
          });
          marker.addTo(map).show();
    }



    return (
        <div >
            {console.log("Renderizando")}
            <div ref={myRef} className="bg-gray-400" style={{ width: "100vw", height: "100vh" }}>
            </div>
        </div>
    )
}

export default MapLimit;
