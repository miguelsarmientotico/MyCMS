import { useMap, useMapEvents } from "react-leaflet";
import { bounds } from "./StaticData";
import L, { DrawOptions, LeafletEvent } from "leaflet";
import { MapMode, SHAPE_FILL_OPACITY, SHAPE_OPACITY } from "types/ConstantesShape";
import { useEffect } from "react";
import { emptyEnclavamientoChildren } from "hooks/maps/HookEnclavamientoChildren";

interface PropsDrawShape {
  shapes: any[];
  setDisplayInfoSidebar: any;
  setCurrentShape: any;
  currentShape: any;
  shapesParents: any[];
  isDrawing: boolean;
  modeMap: MapMode;
}

export const DrawShapes = ({ shapes, setDisplayInfoSidebar, currentShape, setCurrentShape, shapesParents, isDrawing, modeMap }: PropsDrawShape) => {

  const map = useMap();

  const resetMap = () => {
    let a = 0;
    map.eachLayer((layer) => {
      if (a > 1) {
        map.removeLayer(layer)
      }
      a++;
    })
    map.off('click');
  }

  const renderMapEdit = () => {
    resetMap();
    if (!isDrawing) {
      shapes?.map((shapeChildren: any) => {
        let shape: L.Polygon | L.Circle | null = null;

        if (shapeChildren) {
          let tipo;
          let coordenadas;
          if (shapeChildren?.map_id) {
            tipo = shapeChildren?.coordinates_shape?.type;
            coordenadas = JSON.parse(shapeChildren?.coordinates_shape?.shape);
          }
          else {
            let json = shapeChildren.coordinates_shape;
            tipo = json.type;
            coordenadas = JSON.parse(json.shape);
          }
          // let color = "#" + e?.color //ColorPicker
          let color = shapeChildren?.color_shape //React-color no necesita #

          if (tipo == "polygon" || tipo == "rectangle") {
            shape = L.polygon(coordenadas, {
              color: color,
              opacity: shapeChildren.id == currentShape?.id && !isDrawing ? SHAPE_OPACITY : 0,
              fillOpacity: shapeChildren.id == currentShape?.id && !isDrawing ? SHAPE_FILL_OPACITY : 0,
              fillColor: color,
              className: "animate-flicker"
            });
          }
          else if (tipo == "circle") {
            shape = L.circle(coordenadas.latlng, {
              radius: coordenadas.radius,
              color: color,
              opacity: shapeChildren.id == currentShape?.id && !isDrawing ? SHAPE_OPACITY : 0,
              fillOpacity: shapeChildren.id == currentShape?.id && !isDrawing ? SHAPE_FILL_OPACITY : 0,
              fillColor: color,
              className: "animate-flicker"
            });
          }

          shape?.bindPopup(shapeChildren.tag + "");

          shape?.on('mouseover', (e: any) => {
            shape?.openPopup();
            shape?.setStyle({
              opacity: SHAPE_OPACITY,
              fillOpacity: SHAPE_FILL_OPACITY
            });
          })

          shape?.on('mouseout', (e: any) => {
            shape?.closePopup();
            if (!(shapeChildren.id == currentShape?.id && !isDrawing)) {
              shape?.setStyle({
                opacity: 0,
                fillOpacity: 0
              });
            }

          })
          shape?.on('click', () => {
            setDisplayInfoSidebar(true)
            setCurrentShape(shapeChildren);

          })
          shape?.addTo(map);
        }

      })
    }
    map.on('click', () => {
      setDisplayInfoSidebar(false);
    })

  }




  const renderMapCreate = () => {
    resetMap();
    drawParents();
    shapes?.map((shapeChildren: any) => {
      let shape: L.Polygon | L.Circle | null = null;

      if (shapeChildren) {
        let tipo;
        let coordenadas;
        if (shapeChildren?.map_id) {
          tipo = shapeChildren?.coordinates_shape?.type;
          coordenadas = JSON.parse(shapeChildren?.coordinates_shape?.shape);
        }
        else {
          let json = shapeChildren.coordinates_shape;
          tipo = json.type;
          coordenadas = JSON.parse(json.shape);
        }
        // let color = "#" + e?.color //ColorPicker
        let color = shapeChildren?.color_shape //React-color no necesita #

        if (tipo == "polygon" || tipo == "rectangle") {
          shape = L.polygon(coordenadas, {
            color: color,
            opacity: shapeChildren.id == currentShape?.id && !isDrawing ? SHAPE_OPACITY : 0,
            fillOpacity: shapeChildren.id == currentShape?.id && !isDrawing ? SHAPE_FILL_OPACITY : 0,
            fillColor: color,
            className: "animate-flicker"
          });
        }
        else if (tipo == "circle") {
          shape = L.circle(coordenadas.latlng, {
            radius: coordenadas.radius,
            color: color,
            opacity: shapeChildren.id == currentShape?.id && !isDrawing ? SHAPE_OPACITY : 0,
            fillOpacity: shapeChildren.id == currentShape?.id && !isDrawing ? SHAPE_FILL_OPACITY : 0,
            fillColor: color,
            className: "animate-flicker"
          });
        }

        shape?.bindPopup(shapeChildren.tag + "");

        shape?.on('mouseover', (e: any) => {
          shape?.openPopup();
          shape?.setStyle({
            opacity: SHAPE_OPACITY,
            fillOpacity: SHAPE_FILL_OPACITY
          });
        })

        shape?.on('mouseout', (e: any) => {
          shape?.closePopup();
          if (!(shapeChildren.id == currentShape?.id && !isDrawing)) {
            shape?.setStyle({
              opacity: 0,
              fillOpacity: 0
            });
          }

        })
        shape?.on('click', () => {
          setDisplayInfoSidebar(true)
          setCurrentShape(shapeChildren);

        })
        shape?.addTo(map);
      }

    })
    map.on('click', () => {
      setDisplayInfoSidebar(false);
      setCurrentShape(emptyEnclavamientoChildren)
    })

  }

  const renderMapShowAll = () => {
    resetMap();
    shapes?.map((shapeChildren: any) => {
      let shape: L.Polygon | L.Circle | null = null;

      if (shapeChildren) {
        let tipo;
        let coordenadas;
        if (shapeChildren?.map_id) {
          tipo = shapeChildren?.coordinates_shape?.type;
          coordenadas = JSON.parse(shapeChildren?.coordinates_shape?.shape);
        }
        else {
          let json = shapeChildren.coordinates_shape;
          tipo = json.type;
          coordenadas = JSON.parse(json.shape);
        }
        // let color = "#" + e?.color //ColorPicker
        let color = shapeChildren?.color_shape //React-color no necesita #

        if (tipo == "polygon" || tipo == "rectangle") {
          shape = L.polygon(coordenadas, {
            color: color,
            opacity: SHAPE_OPACITY,
            fillOpacity: SHAPE_FILL_OPACITY,
            fillColor: color,
            className: "animate-flicker"
          });
        }
        else if (tipo == "circle") {
          shape = L.circle(coordenadas.latlng, {
            radius: coordenadas.radius,
            color: color,
            opacity: SHAPE_OPACITY,
            fillOpacity: SHAPE_FILL_OPACITY,
            fillColor: color,
            className: "animate-flicker"
          });
        }

        shape?.bindPopup(shapeChildren.tag + "");

        shape?.on('mouseover', (e: any) => {
          shape?.openPopup();
        })

        shape?.on('mouseout', (e: any) => {
          shape?.closePopup();
        })
        shape?.on('click', () => {
          setDisplayInfoSidebar(true)
          setCurrentShape(shapeChildren);

        })
        shape?.addTo(map);
      }

    })
    map.on('click', () => {
      setDisplayInfoSidebar(false);
      setCurrentShape(emptyEnclavamientoChildren)
    })

  }

  //Editar
  useEffect(() => {
    if (modeMap == MapMode.EDIT) {
      renderMapEdit();
    }
  }, [shapes, currentShape, isDrawing, modeMap]);
  //Create
  useEffect(() => {
    if (modeMap == MapMode.CREATE) {
      renderMapCreate();
    }
  }, [shapes, currentShape, isDrawing, modeMap]);

  // Show All
  useEffect(() => {
    if (modeMap == MapMode.SHOW_ALL) {
      renderMapShowAll();
    }
  }, [shapes, modeMap]);


  const drawParents = () => {
    if (!isDrawing && currentShape.shapes_parents && currentShape.shapes_parents.length > 0) {
      dibujarPadres();
    }
  }
  const dibujarPadres = () => {
    let shapeChild = currentShape;

    let shapesInfoParent = shapesParents?.filter((info: any) => {
      if (shapeChild.shapes_parents?.indexOf(info.id) < 0) {
        return false;
      }
      return true;
    });

    shapesInfoParent?.map((e: any) => {

      let shape: L.Polygon | L.Circle | null = null;
      if (e) {
        let tipo;
        let coordenadas;
        if (e?.map_id) {
          tipo = e?.coordinates_shape?.type;
          coordenadas = JSON.parse(e?.coordinates_shape?.shape);
        }
        else {
          let json = e.coordinates_shape;
          tipo = json.type;
          coordenadas = JSON.parse(json.shape);
        }
        // let color = "#" + e?.color //ColorPicker
        let color = e?.color_shape //React-color no necesita #

        if (tipo == "polygon" || tipo == "rectangle") {
          shape = L.polygon(coordenadas, {
            color: color,
            opacity: SHAPE_OPACITY,
            fillOpacity: SHAPE_FILL_OPACITY,
            fillColor: color,
            className: "animate-flicker"
          });
        }
        else if (tipo == "circle") {
          shape = L.circle(coordenadas.latlng, {
            radius: coordenadas.radius,
            color: color,
            opacity: SHAPE_OPACITY,
            fillOpacity: SHAPE_FILL_OPACITY,
            fillColor: color,
            className: "animate-flicker"
          });
        }

        shape?.addTo(map);
      }
    }
    )
  }


  return null;
}