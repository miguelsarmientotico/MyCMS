import { TYPE_INFORMATION_SHAPE } from "types/ConstantesShape";

const emptyAlarma: any = {
  id: "",
  item_shape: "",
  color_shape: "#B80000",
  tag: "",
  instrument_shape: "",
  description: "",
  cause_shape: "",
  solution_shape: "",
  type_shape: TYPE_INFORMATION_SHAPE
}

interface State {
  shapes: any[];
  currentShape: any;
}
export const initialState: State = {
  shapes: [],
  currentShape: emptyAlarma
}




type Action =
  | { type: 'initial', shapes: any[] }
  | { type: 'select', id: any }
  | { type: 'reset-select' }
  | { type: 'add', shape: any }
  | { type: 'edit', payload: { id: any, shape: any } }
  | { type: 'delete', payload: { id: any } }

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'initial':
      return { ...state, shapes: action.shapes };
    case 'select':
      return { ...state };
    case 'reset-select':
      return { ...state };
    case 'add':
      let shapes = state.shapes;
      let newShape = action.shape;
      let newShapes = [...shapes, newShape];
      return { ...state, shapes: newShapes, currentShape: newShape }
    case 'edit':
      return { ...state };
    case 'delete':
      return { ...state };
    default:
      return state;
  }
}



export default reducer;