import {createStore} from 'redux';
import reducers from './reducers';
const inititialState = {
  todos: [],
};

const store = createStore(reducers, inititialState);

export default store;
