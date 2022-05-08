import { MapContainer, ImageOverlay } from 'react-leaflet'
import L from "leaflet";
import 'leaflet-draw'
import { useEffect, useReducer, useRef, useState } from 'react';
import { Shape } from 'types/ShapeType';
import { createShape, deleteShape, editeShape, getMapWithShape } from 'api/FetchData/maps_shapes/ShapesFetch';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import CustomSpinner, { CustomLoadMap } from 'components/evaluations/admin/utilities/CustomSpinner';
import { Toast } from 'primereact/toast';
import { MapMode, MAP_MODE_CREATE, MAP_MODE_EDIT, TYPE_INFORMATION_SHAPE } from 'types/ConstantesShape';
import { set } from 'nprogress';
import reducer, { initialState } from 'store/shapeReducer';
import { ShapeAlarm, TypeShapeContent } from 'types/map/MapShape';

export const emptyAlarma: ShapeAlarm = {
  id: 0,
  item_shape: "",
  color_shape: "#B80000",
  tag: "",
  instrument_shape: "",
  description: "",
  cause_shape: "",
  solution_shape: "",
  type_shape: TypeShapeContent.INFORMATION,
  map_id: null,
}

const useMapAlarma = () => {

  const [shapes, setShapes] = useState<ShapeAlarm[]>([]);
  const [currentShape, setCurrentShape] = useState<ShapeAlarm>(emptyAlarma);

  const initShapes = (shapes: ShapeAlarm[]) => {
    setShapes(shapes)
  }
  const addShape = (shape: ShapeAlarm) => {
    let data = [...shapes];
    data.push(shape);
    setShapes(data);
    setCurrentShape(shape);
  }

  const editShape = (shape: ShapeAlarm) => {
    let newCurrentShape = shape;
    let data = shapes.map(item => {
      if (item.id == shape.id) {
        newCurrentShape = { ...shape };
        return newCurrentShape;
      }
      return item;
    });
    setShapes(data);
    setCurrentShape(newCurrentShape);
  }

  const deleteShape = () => {
    const newArray = shapes.filter((shape => shape.id !== currentShape.id));
    setShapes(newArray);
    setCurrentShape(emptyAlarma)
  }
  return { shapes, currentShape, addShape, editShape, deleteShape, setCurrentShape, setShapes }
}

export default useMapAlarma;
