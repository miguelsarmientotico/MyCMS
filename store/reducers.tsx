import {combineReducers} from 'redux';

function todos(state = [], action:any){
  switch(action.type){
    case 'ADD_TODO':
      const copy:any = Array.from(state);
      copy.push(action.payload.text);
      return copy;
    default:
      return state;
  }
}
const reducers = combineReducers({
  todos,
});
export default reducers;
