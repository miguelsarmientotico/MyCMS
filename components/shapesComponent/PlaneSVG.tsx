import { MapContainer, useMap, ImageOverlay, useMapEvents, useMapEvent, TileLayer } from 'react-leaflet'
import L, { DrawOptions, LeafletEvent } from "leaflet";
import 'leaflet-draw'
import { useEffect, useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { ColorPicker } from 'primereact/colorpicker';
import { InputText } from 'primereact/inputtext';
import { useFormik } from 'formik';
import useCustomSession from 'hooks/useCustomSession';
import { getAllIcons } from 'api/FetchData/rest/FilesFetch';
import { getShapes } from 'api/FetchData/rest/MapsFetch';
import { useRouter } from 'next/router';
import ViewShape from './ViewShape';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';

const PlaneSVG = () => {
  let a = 1;
  const { session } = useCustomSession("login");

  const southWest = L.latLng(0, 0)
  const northEast = L.latLng(1685, 2384);
  const bounds = L.latLngBounds(southWest, northEast);

  const [shapes, setShapes] = useState<any[]>([]);
  const [viewModal, setViewModal] = useState(false);
  const [colorPick, setColorPick] = useState("f00f0f");
  const [currentShape, setCurrentShape] = useState<any>();
  const [loaded, setLoaded] = useState(false);

  let shapeSelected: any = null;

  const formik = useFormik({
    initialValues: {
      item: "",
      tag: "",
      description: "",
      instruments_shape: "",
      causes_shape: "",
      solution_shape: ""
    },
    onSubmit: (values) => {

    }
  })

  const route = useRouter()
  const mapWithShape = async () => {
    if (session) {
      const map_id = route.query.map
      const request = await getShapes(map_id, session?.accessToken);
      const resp = await request.data;
      //setShapes(resp.data.shapes_child)
    }
  }

  useEffect(() => {
    if (shapes.length == 0 || shapes) {
      mapWithShape();
    }
  }, [session])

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

    shapes?.map((e: any) => {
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
          setViewModal(true);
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

  const type_id = 1
  // //Type_id del mapa extraido del anterior
  // let type_id = 1;

  if (type_id == 1) {
    return (
      <div>
        <ViewShape />
        {/* Alarmas */}
        <Dialog header={<div className='font-bold'>Información de Shape</div>} visible={viewModal} style={{ width: '30vw' }} onHide={() => setViewModal(false)}>
          <div className='font-semibold mr-3'>Seleccione el Color del Shape</div>
          <ColorPicker format="hex" value={colorPick} onChange={(e) => setColorPick(e.value)} />
          <CustomInput
            label="Item"
            name="item"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.item && formik.touched.item}
            errors={formik.errors.item}
          />
          <CustomInput
            label="Tag"
            name="tag"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.tag && formik.touched.tag}
            errors={formik.errors.tag}
          />
          <CustomInput
            label="Descripción"
            name="description"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.description && formik.touched.description}
            errors={formik.errors.instruments_shape}
          />
          <CustomInput
            label="Causas"
            name="causes"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.causes_shape && formik.touched.causes_shape}
            errors={formik.errors.causes_shape}
          />
          <CustomInput
            label="Solución"
            name="solution"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.solution_shape && formik.touched.solution_shape}
            errors={formik.errors.solution_shape}
          />
          <div className='space-y-3 mb-16'>
            <div className='flex space-y-5'>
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
        {/* Enclavamiento */}
        <ViewShape />
        <Dialog header={<div className='font-bold'>Información de Shape</div>} visible={viewModal} style={{ width: '30vw' }} onHide={() => setViewModal(false)}>
          <div className='font-semibold mr-3'>Seleccione el Color del Shape</div>
          <ColorPicker format="hex" value={colorPick} onChange={(e) => setColorPick(e.value)} />
          <CustomInput
            label="Item"
            name="item"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.item && formik.touched.item}
            errors={formik.errors.item}
          />
          <CustomInput
            label="Tag"
            name="tag"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.tag && formik.touched.tag}
            errors={formik.errors.tag}
          />
          <CustomInput
            label="Descripción"
            name="description"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.description && formik.touched.description}
            errors={formik.errors.causes_shape}
          />
          {/* Campo solucion para consecuencias en enclavamientos */}
          <CustomInput
            label="Consecuencias"
            name="Consecuencias"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.solution_shape && formik.touched.solution_shape}
            errors={formik.errors.solution_shape}
          />
          <div className='space-y-3 mb-16'>
            <div className='flex space-y-5'>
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

}

export default PlaneSVG
