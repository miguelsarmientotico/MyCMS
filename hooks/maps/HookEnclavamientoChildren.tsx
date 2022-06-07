import { useEffect, useReducer, useRef, useState } from 'react';
import { TypeShapeContent } from 'types/map/MapShape';

export const emptyEnclavamientoChildren: any = {
  id: "",
  item_shape: "",
  color_shape: "#B80000",
  tag: "",
  description: "",
  cause_shape: "",
  solution_shape: "",
  type_shape: TypeShapeContent.VOID,
  shapes_parents: []
}
const useMapEnclavamientoChildren = () => {

  const [shapes, setShapes] = useState<any[]>([]);
  const [currentShape, setCurrentShape] = useState<any>(emptyEnclavamientoChildren);

  const initShapes = (shapes: any[]) => {
    setShapes(shapes)
  }
  const addShape = (shape: any) => {
    let data = [...shapes];
    data.push(shape);
    setShapes(data);
    setCurrentShape(shape);
  }

  const editShape = (shape: any) => {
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
    setCurrentShape(emptyEnclavamientoChildren)

  }
  return { shapes, currentShape, addShape, editShape, deleteShape, setCurrentShape, setShapes }
}

export default useMapEnclavamientoChildren;
