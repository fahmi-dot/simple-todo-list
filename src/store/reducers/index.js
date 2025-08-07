import {combineReducers} from 'redux';
import todosReducer from './todosReducer';
import weatherReducer from './weatherReducer';

const rootReducer = combineReducers({
    todos: todosReducer,
    weather: weatherReducer,
});

export default rootReducer;