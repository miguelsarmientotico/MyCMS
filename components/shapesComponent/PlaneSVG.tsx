import { MapContainer, useMap, ImageOverlay, useMapEvents, useMapEvent, TileLayer } from 'react-leaflet'
import L, { LeafletEvent } from "leaflet";
import 'leaflet-draw'
import { useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { ColorPicker } from 'primereact/colorpicker';
import { InputText } from 'primereact/inputtext';
import { useFormik } from 'formik';
import { GetServerSideProps } from 'next';
import { getSession } from 'next-auth/react';


// export const getServerSideProps: GetServerSideProps = async (context) => {
//   const queryID = context.query.id;
//   const session = await getSession(context);

//   if (session) {
//     const res = await getMap(1);
//     const data = await res.data;
//     const dataFile = data.data[0]
//     console.log(dataFile)
//     return {
//       props: { dataFile, session }
//     }
    
//   } else {
//     return {
//       redirect: {
//         destination: "/login",
//         permanent: false,
//       },
//     }
//   }
// }

const PlaneSVG = () => {
  const southWest = L.latLng(0, 0)
  const northEast = L.latLng(1685, 2384);
  const bounds = L.latLngBounds(southWest, northEast);

  const [shapes, setShapes] = useState<any[]>([]);

  const [viewModal, setViewModal] = useState(false);
  const [colorPick, setColorPick] = useState("f00f0f");
  const [currentShape, setCurrentShape] = useState<any>();
  const [loaded, setLoaded] = useState(false);
  const [control, setControl] = useState(false);
  let shapeSelected: any = null;

  const formik = useFormik({
    initialValues: {
      item:'',
      tag: '',
      instrumentos: '',
      causas: '',
      solucion: ''
    },
    onSubmit: (values) => {
      
    }
  })


  const CustomizationDetails = () => {
    const mapEvents = useMapEvents(
      {
        drag: () => {
          mapEvents.panInsideBounds(bounds, { animate: false })
        },
      })
    const map = useMap();
    map.setMaxBounds(bounds);
    map.fitBounds(bounds)
    map.setView(L.latLng(800, 1200), -1)
    return null;
  }

  const SetEditSystem = () => {
    if (!loaded) {
      const map = useMap();
      map.addLayer(new L.FeatureGroup())
      const itemcolor = "red";
      const draw = {
        polyline: {
          shapeOptions: {
            color: itemcolor,
            weight: 5
          }
        },
        polygon: {
          allowIntersection: false, // Restricts shapes to simple polygons
          shapeOptions: {
            color: itemcolor
          }
        },
        circle: {
          shapeOptions: {
            color: itemcolor,
            fill: true,
            weight: 8,
            fillOpacity: 0.1,
          }
        }, // Turns off this drawing tool
        rectangle: {
          shapeOptions: {
            color: itemcolor
          }
        }
        
      }
      const options: L.Control.DrawConstructorOptions = {
        position: 'bottomright',
        draw: draw,
        edit: {
          featureGroup: new L.FeatureGroup(),
          //REQUIRED!!
        }
      };

      const drawer = new L.Control.Draw(options);
      map.addControl(drawer)
      map.on(L.Draw.Event.CREATED, (e: any) => {
        let itemcolor = "000"
        let type = e.layerType;//tipo
        let layer = e.layer;
        e.layer.options.color = itemcolor;
        let shape, latlng, obj;

        if (type == "marker") {
          shape = JSON.stringify(layer._latlng);
        }
        else if (type == "polyline") {
          shape = JSON.stringify(layer._latlngs);
        }
        else if (type == "polygon" || type == "rectangle") {
          shape = JSON.stringify(layer._latlngs[0]);
        }
        else if (type == "circle") {
          latlng = layer._latlng;
          obj = { latlng, radius: layer._mRadius }
          shape = JSON.stringify(obj);
        }

        //itemcolor = "#341";
        //layer.addTo(map);
        //layer.options.color = itemcolor;
        //layer.bindPopup("Dsadas");
        setCurrentShape({ shape: shape, type: type });
        setViewModal(true);
      })
      setLoaded(true);
    }

    return null;

  }

  const DrawShapes = () => {
    const map = useMap();
    let a = 0;
    map.eachLayer((layer: any) => {
      if (a > 1)
        map.removeLayer(layer)
      a++;
    })

    shapes.map((e: any) => {
      let shape: any = null;
      let esmarkador = 0;
      let tipo = e?.shape?.type;
      let coordenadas = JSON.parse(e?.shape?.shape);
      let color = "#" + e?.color

      if (tipo == "marker" || tipo == "") {
        shape = L.marker(coordenadas);
        esmarkador = 1;
      } else if (tipo == "polyline") {
        shape = L.polyline(coordenadas);
      } else if (tipo == "polygon" || tipo == "rectangle") {
        shape = L.polygon(coordenadas, { color: color, opacity: 1, fillColor: color, fillOpacity: 0.5, className: "animate-flicker" });
      } else if (tipo == "circle") {
        shape = L.circle(coordenadas.latlng, {
          radius: coordenadas.radius,
          color: color, opacity: 1, fillColor: color, fillOpacity: 0.5, className: "animate-flicker"
        });
      }
      shape?.bindPopup(e.description);
      shape?.on('mouseover', (e: any) => {
        shape?.openPopup();
        shape?.setStyle({ opacity: 1, fillOpacity: 0.3 });
      })
      shape?.on('mouseout', (e: any) => {
        if (!(shapeSelected == shape)) {
          shape?.closePopup();
          shape?.setStyle({ opacity: 0, fillOpacity: 0 });
        }

      })
      shape?.on('click', () => {
        if (shapeSelected == shape) {
          console.log(shapeSelected);
          shapeSelected = null;
          shape.setStyle({ opacity: 0, fillOpacity: 0 });
          shape.closePopup();
          this
        } else {
          console.log(shapeSelected);
          if (shapeSelected) {
            shapeSelected.setStyle({ opacity: 0, fillOpacity: 0 });
          }
          shapeSelected = shape;
          shapeSelected.setStyle({ opacity: 1, fillOpacity: 0.3 });
        }

      })
      shape?.addTo(map);
    })

    map.on('click', () => {
      if (shapeSelected) {
        shapeSelected.setStyle({ opacity: 0, fillOpacity: 0 });
        shapeSelected.closePopup();
        shapeSelected = null;
      }
    })
    return null;
  }

  //Type_id del mapa extraido del anterior
  let type_id = 1;

  if (type_id == 1) {
    return (
      <div>
        {/* Alarmas */}
        <Dialog header={<div className='font-bold'>Información de Shape</div>} visible={viewModal} style={{ width: '30vw' }} onHide={() => setViewModal(false)}>
          <div>
            <div className='space-y-3 mb-16'>
              <div className='flex'>
                <div className='font-semibold mr-3'>Seleccione el Color del Shape</div>
                <ColorPicker format="hex" value={colorPick} onChange={(e) => setColorPick(e.value)} />
              </div>
              <div className='flex space-y-5'>
                <span>
                <label htmlFor="item">Item</label>
                  <InputText id="item" value={formik.values.item} onChange={formik.handleChange} className='h-10' />
                </span>
              </div>
              <div className='flex space-y-5'>
                <span >
                <label htmlFor="tag">TAG</label>
                  <InputText id="tag" value={formik.values.tag} onChange={formik.handleChange} className='h-10' />
                </span>
              </div>
              <div className='flex space-y-5'>
                <span>
                <label htmlFor="instrumentos">Instrumentos</label>
                  <InputText id="instrumentos" value={formik.values.instrumentos} onChange={formik.handleChange} className='h-10' />
                  
                </span>
              </div>
              <div className='flex space-y-5'>
                <span>
                <label htmlFor="causas">Causas</label>
                  <InputText id="causas" value={formik.values.causas} onChange={formik.handleChange} className='h-10' />
                  
                </span>
              </div>
              <div className='flex space-y-5'>
                <span>
                <label htmlFor="solucion">Solución</label>
                  <InputText id="solucion" value={formik.values.solucion} onChange={formik.handleChange} className='h-10' />
                  
                </span>
              </div>
            </div>
            <div className='flex m-3 p-3 absolute bottom-0 right-0'>
              <button className='text-white bg-green-500 rounded-md hover:bg-green-600 p-2 m-2'
                onClick={async () => {
                  let readyShape = {
                    id: Date.now(),
                    shape: currentShape,
                    color: colorPick,
                    item: formik.values.item
                  }
                  setShapes([...shapes, readyShape]);
                  formik.resetForm();
                  setViewModal(false);
                }} >
                Agregar
              </button>
              <button className='text-white bg-red-500 rounded-md hover:bg-red-600 p-2 m-2'
                onClick={() => {
                  setViewModal(false);
                }}>Cancelar</button>
            </div>
          </div>
        </Dialog>

        <MapContainer
          crs={L.CRS.Simple}
          minZoom={-1}
          maxZoom={2}
          zoomDelta={0.25}
          bounds={bounds}
          style={{ height: '100vh', width: '100wh' }}
          className="bg-white"
        >
          <ImageOverlay
            url="/planos/PlanoPrueba.svg"
            bounds={bounds}
            opacity={0.9}
            zIndex={10}
          />
          {/* <CustomizationDetails /> */}
          <SetEditSystem />
          <DrawShapes />
        </MapContainer>
      </div >
    )
  }
  if (type_id == 2) {
    return (

      <div>

        {/* Alarmas */}
        <Dialog header={<div className='font-bold'>Información de Shape</div>} visible={viewModal} style={{ width: '30vw' }} onHide={() => setViewModal(false)}>
          <div>
            <div className='space-y-3 mb-16'>
              <div className='flex'>
                <div className='font-semibold mr-3'>Seleccione el Color del Shape</div>
                <ColorPicker format="hex" value={colorPick} onChange={(e) => setColorPick(e.value)} />
              </div>
              <div className='flex space-y-5'>
                <span className="p-float-label">
                  <InputText id="description" value={formik.values.item} onChange={formik.handleChange} className='h-10' />
                  <label htmlFor="item">Item</label>
                </span>
              </div>
              <div className='flex space-y-5'>
                <span className="p-float-label">
                  <InputText id="description" value={formik.values.tag} onChange={formik.handleChange} className='h-10' />
                  <label htmlFor="tag">TAG</label>
                </span>
              </div>
              <div className='flex space-y-5'>
                <span className="p-float-label">
                  <InputText id="description" value={formik.values.instrumentos} onChange={formik.handleChange} className='h-10' />
                  <label htmlFor="instrumentos">Descripción</label>
                </span>
              </div>
              <div className='flex space-y-5'>
                <span className="p-float-label">
                  <InputText id="description" value={formik.values.causas} onChange={formik.handleChange} className='h-10' />
                  <label htmlFor="causas">Consecuencia</label>
                </span>
              </div>
            </div>
            <div className='flex m-3 p-3 absolute bottom-0 right-0'>
              <button className='text-white bg-green-500 rounded-md hover:bg-green-600 p-2 m-2'
                onClick={async () => {
                  let readyShape = {
                    id: Date.now(),
                    shape: currentShape,
                    color: colorPick,
                    item: formik.values.item
                  }
                  setShapes([...shapes, readyShape]);
                  formik.resetForm();
                  setViewModal(false);
                }} >
                Agregar
              </button>
              <button className='text-white bg-red-500 rounded-md hover:bg-red-600 p-2 m-2'
                onClick={() => {
                  setViewModal(false);
                }}>Cancelar</button>
            </div>
          </div>
        </Dialog>

        <MapContainer
          crs={L.CRS.Simple}
          minZoom={-1}
          maxZoom={2}
          zoomDelta={0.25}
          bounds={bounds}
          style={{ height: '100vh', width: '100wh' }}
          className="bg-white"
        >
          <ImageOverlay
            url="/planos/PlanoPrueba.svg"
            bounds={bounds}
            opacity={0.9}
            zIndex={10}
          />
          <CustomizationDetails />
          <SetEditSystem />
          <DrawShapes />
        </MapContainer>
      </div >
    )
  }
  if (type_id == 3) {
    return (

      <div>

        {/* Alarmas */}
        <Dialog header={<div className='font-bold'>Información de Shape</div>} visible={viewModal} style={{ width: '30vw' }} onHide={() => setViewModal(false)}>
          <div>
            <div className='space-y-3 mb-16'>
              <div className='flex'>
                <div className='font-semibold mr-3'>Seleccione el Color del Shape</div>
                <ColorPicker format="hex" value={colorPick} onChange={(e) => setColorPick(e.value)} />
              </div>
              <div className='flex space-y-5'>
                <span className="p-float-label">
                  <InputText id="description" value={formik.values.item} onChange={formik.handleChange} className='h-10' />
                  <label htmlFor="item">Lazo de Control</label>
                </span>
              </div>
              <div className='flex space-y-5'>
                <span className="p-float-label">
                  <InputText id="description" value={formik.values.tag} onChange={formik.handleChange} className='h-10' />
                  <label htmlFor="tag">TAG</label>
                </span>
              </div>
              <div className='flex space-y-5'>
                <span className="p-float-label">
                  <InputText id="description" value={formik.values.instrumentos} onChange={formik.handleChange} className='h-10' />
                  <label htmlFor="instrumentos">Descripción</label>
                </span>
              </div>
              <div className='flex space-y-5'>
                <span className="p-float-label">
                  <InputText id="description" value={formik.values.causas} onChange={formik.handleChange} className='h-10' />
                  <label htmlFor="causas">Consecuencia</label>
                </span>
              </div>
            </div>
            <div className='flex m-3 p-3 absolute bottom-0 right-0'>
              <button className='text-white bg-green-500 rounded-md hover:bg-green-600 p-2 m-2'
                onClick={async () => {
                  let readyShape = {
                    id: Date.now(),
                    shape: currentShape,
                    color: colorPick,
                    item: formik.values.item
                  }
                  setShapes([...shapes, readyShape]);
                  formik.resetForm();
                  setViewModal(false);
                }} >
                Agregar
              </button>
              <button className='text-white bg-red-500 rounded-md hover:bg-red-600 p-2 m-2'
                onClick={() => {
                  setViewModal(false);
                }}>Cancelar</button>
            </div>
          </div>
        </Dialog>

        <MapContainer
          crs={L.CRS.Simple}
          minZoom={-0.65}
          maxZoom={2}
          zoomDelta={0.25}
          bounds={bounds}
          style={{ height: '100vh', width: '100wh' }}
          className="bg-white"
        >
          <ImageOverlay
            url="/planos/PlanoPrueba.svg"
            bounds={bounds}
            opacity={0.9}
            zIndex={10}
          />
          <CustomizationDetails />
          <SetEditSystem />
          <DrawShapes />
        </MapContainer>
      </div >
    )
  }

}

export default PlaneSVG
