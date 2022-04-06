import { MapContainer, useMap, ImageOverlay, useMapEvents, useMapEvent, TileLayer } from 'react-leaflet'
import L, { DrawOptions, LeafletEvent } from "leaflet";
import 'leaflet-draw'
import { SetStateAction, useEffect, useState } from 'react';
import { Dialog } from 'primereact/dialog';
//import { ColorPicker } from 'primereact/colorpicker';
import { useFormik } from 'formik';
import { useRouter } from 'next/router';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import { getMapWithShape, getShapeById } from 'api/FetchData/maps_shapes/ShapesFetch';
import { Shape } from 'types/ShapeType';
import ModalInformationShape from './ModalInformationShape';
import { GithubPicker } from 'react-color'
import { useSession } from 'next-auth/react';

const PlaneSVG = () => {
  const route = useRouter()

  let emptyShape: Shape = {
    item_shape: "",
    name: "",
    instrument_shape: "",
    tag: "",
    description: "",
    cause_shape: "",
    solution_shape: "",
    types_shape: null,
    information_shape: null,
    type_shape: null,
    state_shape: null,
    category_id: null,
  }

  const { data: session, status } = useSession()

  const southWest = L.latLng(0, 0)
  const northEast = L.latLng(1685, 2384);
  const bounds = L.latLngBounds(southWest, northEast);

  const [shapes, setShapes] = useState<any[]>([]);

  const [viewModal, setViewModal] = useState(false);
  const [colorPick, setColorPick] = useState('#B80000');
  const [currentShape, setCurrentShape] = useState<Shape | any>(emptyShape);
  const [loaded, setLoaded] = useState(false);
  const [mapUrl, setMapUrl] = useState("")
  const [type_id, setTypeId] = useState(2)

  const [visibleInfo, setVisibleInfo] = useState(false)
  // const type_id = 1
  const hideInfo = () => {
    setVisibleInfo(false)
  }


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

  const getDataShape = async () => {
    if (session) {
      const map_id = route.query.map
      const request = await getMapWithShape(map_id, session?.accessToken);
      const resp = await request.data;
      //setShapes(resp.data.shapes_child)
      const shapesForDraw = resp?.data?.shapes_childs?.map((shape: any) => {
        if (shape.type_shape == 1 || shape.type_shape == 2) {
          let shapeForArray: any = null;
          let b = shape?.coordinates_shape.replaceAll('\\', "")
          let c = b.substring(1, b.length - 1)
          let coordenada: any = JSON.parse(c);
          let a = coordenada.data;
          let json = JSON.stringify({
            latlng: {
              lat: a[0].y,
              lng: a[0].x
            },
            radius: Math.sqrt(Math.pow((a[0].x - a[1].x), 2) + Math.pow((a[0].y - a[1].y), 2))
          })
          shapeForArray = {
            shape: json,
            type: "circle"
          };
          return {
            id: shape.id,
            shape: shapeForArray,
            color: shape.color_shape,
            item: shape.item_shape,
            tag: shape.tag,
            description: shape.description,
            causes_shape: shape.causes_shape,
            solution_shape: shape.solution_shape
          }
        }
      })
      //console.log(shapesForDraw)
      setShapes(shapesForDraw)
      setMapUrl(resp.data.image_url)
      setTypeId(resp.data.type_id)
      // console.log(resp)
    }
  }


  //Metodos para editar shape
  const getShapeId = async (id: any) => {
    if (session) {
      const response = await getShapeById(id, session?.accessToken)
      const responseData = await response.data
    }
  }

  useEffect(() => {
    if (shapes.length == 0 || shapes) {
      getDataShape();
    }
  }, [status])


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
          obj = {
            latlng,
            radius: layer._mRadius
          }
          shape = JSON.stringify(obj);
        }

        //itemcolor = "#341";
        //layer.addTo(map);
        //layer.options.color = itemcolor;
        //layer.bindPopup("Dsadas");
        setCurrentShape({ shape: shape, type: type });
        console.log({ coordinates_shape: shape, type: type })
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
      // let esmarkador = 0;

      if (e) {
        console.log(e)
        let tipo = e?.shape?.type;
        let coordenadas = JSON.parse(e?.shape?.shape);
        // let color = "#" + e?.color //ColorPicker
        let color = e?.color //React-color no necesita #

        if (tipo == "polygon" || tipo == "rectangle") {
          shape = L.polygon(coordenadas, {
            color: color,
            opacity: 1,
            fillColor: color,
            fillOpacity: 0.5,
            className: "animate-flicker"
          });
        }
        else if (tipo == "circle") {
          shape = L.circle(coordenadas.latlng, {
            radius: coordenadas.radius,
            color: color,
            opacity: 1,
            fillColor: color,
            fillOpacity: 0.5,
            className: "animate-flicker"
          });
        }

        shape?.bindPopup(e.tag);

        shape?.on('mouseover', (e: any) => {
          shape?.openPopup();
          shape?.setStyle({
            opacity: 1,
            fillOpacity: 0.3
          });
        })

        shape?.on('mouseout', (e: any) => {
          if (!(shapeSelected == shape)) {
            shape?.closePopup();
            shape?.setStyle({
              opacity: 0,
              fillOpacity: 0
            });
          }

        })
        shape?.on('click', () => {
          if (shapeSelected == shape) {
            console.log("ID DE SHAPE "+e.id)
            //console.log(shapeSelected);
            shapeSelected = null;
            shape.setStyle({
              opacity: 0,
              fillOpacity: 0
            });
            shape.closePopup();
            setVisibleInfo(true)
            this
          }
          else {
            //console.log(shapeSelected);
            if (shapeSelected) {
              shapeSelected.setStyle({
                opacity: 0,
                fillOpacity: 0
              });
            }
            shapeSelected = shape;
            shapeSelected.setStyle({
              opacity: 1,
              fillOpacity: 0.3
            });
          }

        })
        shape?.addTo(map);
      }
    })

    map.on('click', () => {
      if (shapeSelected) {
        shapeSelected.setStyle({
          opacity: 0,
          fillOpacity: 0
        });
        shapeSelected.closePopup();
        shapeSelected = null;
      }
    })

    return null;
  }

  if (type_id == 1) {
    return (
      <div>
        {/* Enclavamiento */}
        <Dialog header={<div className='font-bold'>Información de Shape</div>} visible={viewModal} style={{ width: '30vw' }} onHide={() => setViewModal(false)}>
          <div className='font-semibold mr-3'>Seleccione el Color del Shape</div>
          <GithubPicker
            triangle={"hide"}
            color={colorPick}
            colors={['#B80000', '#DB3E00', '#FCCB00', '#008B02', '#006B76', '#1273DE', '#004DCF']}
            onChange={updateColor => setColorPick(updateColor.hex)} />
          {/* <ColorPicker format="hex" value={colorPick} onChange={(e) => setColorPick(e.value)} /> */}
          <CustomInput
            label="Item"
            name="item"
            value={formik.values.item}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.item && formik.touched.item}
            errors={formik.errors.item}
          />
          <CustomInput
            label="Tag"
            name="tag"
            value={formik.values.tag}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.tag && formik.touched.tag}
            errors={formik.errors.tag}
          />
          <CustomInput
            label="Descripción"
            name="description"
            value={formik.values.description}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.description && formik.touched.description}
            errors={formik.errors.instruments_shape}
          />
          <CustomInput
            label="Causas"
            name="causes_shape"
            value={formik.values.causes_shape}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.causes_shape && formik.touched.causes_shape}
            errors={formik.errors.causes_shape}
          />
          <CustomInput
            label="Solución"
            name="solution_shape"
            value={formik.values.solution_shape}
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
                    item: formik.values.item,
                    tag: formik.values.item,
                    description: formik.values.description,
                    causes_shape: formik.values.causes_shape,
                    solution_shape: formik.values.solution_shape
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
            url={mapUrl}
            bounds={bounds}
            opacity={0.9}
            zIndex={10}
          />
          {/* <CustomizationDetails /> */}
          <SetEditSystem />
          <DrawShapes />
        </MapContainer>
        <ModalInformationShape visible={visibleInfo} close={hideInfo} />
      </div >
    )
  }

  else if (type_id == 2) {
    return (
      <div>
        {/* Enclavamiento */}
        <Dialog header={<div className='font-bold'>Información de Shape</div>} visible={viewModal} style={{ width: '30vw' }} onHide={() => setViewModal(false)}>
          <div className='font-semibold mr-3'>Seleccione el Color del Shape</div>
          <GithubPicker color={colorPick} onChange={updateColor => setColorPick(updateColor.hex)} />
          {/* <ColorPicker format="hex" value={colorPick} onChange={(e) => setColorPick(e.value)} /> */}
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
            url={mapUrl}
            bounds={bounds}
            opacity={0.9}
            zIndex={10}
          />
          {/* <CustomizationDetails /> */}
          <SetEditSystem />
          <DrawShapes />
        </MapContainer>
        <ModalInformationShape visible={visibleInfo} close={hideInfo} />
      </div >
    )
  }
  else
    return null;
}

export default PlaneSVG
