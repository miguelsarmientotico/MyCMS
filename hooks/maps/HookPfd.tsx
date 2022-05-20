import { MapContainer, ImageOverlay } from 'react-leaflet'
import L from "leaflet";
import 'leaflet-draw'
import {  useState } from 'react';
import { TypeShapeContent } from 'types/map/MapShape';
import { ShapePfd } from 'types/map/Pfd';


export const emptyShapePfd: ShapePfd = {
  id: 0,
  item_shape: "",
  color_shape: "#B80000",
  name:"",
  tag: "",
  description: "",
  type_shape: TypeShapeContent.INFORMATION,
  map_id: 0,
  coordinates_shape:null,
}

const useMapPfd = () => {

  const [shapes, setShapes] = useState<ShapePfd[]>([]);
  const [currentShape, setCurrentShape] = useState<ShapePfd>(emptyShapePfd);

  const initShapes = (shapes: ShapePfd[]) => {
    setShapes(shapes)
  }
  const addShape = (shape: ShapePfd) => {
    let data = [...shapes];
    data.push(shape);
    setShapes(data);
    setCurrentShape(shape);
  }

  const editShape = (shape: ShapePfd) => {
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
    setCurrentShape(emptyShapePfd)
  }
  return { shapes, currentShape, addShape, editShape, deleteShape, setCurrentShape, setShapes }
}

export default useMapPfd;
