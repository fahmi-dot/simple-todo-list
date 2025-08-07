import {call, put, takeLatest, delay, all} from 'redux-saga/effects';
import * as actions from '../actions/todoActions';
import * as api from '../../todosDummy';

function* loadTodosSaga() {
    try {
        yield delay(2000);
        const todos = yield call(api.loadTodosAPI);
        yield put(actions.loadTodosSuccess(todos));
    } catch (error) {
        yield put(actions.loadTodosFailure(error.message));
    }
}

function* addTodoSaga(action) {
    try {
        yield delay(200);
        const newTodo = yield call(api.addTodoAPI, action.payload);
        yield put(actions.addTodoSuccess(newTodo));
    } catch (error) {
        yield put(actions.addTodoFailure(error.message));
    }
}

function* updateTodoSaga(action) {
    try {
        yield delay(200);
        const updatedTodo = yield call(api.updateTodoAPI, action.payload);
        yield put(actions.updateTodoSuccess(updatedTodo));
    } catch (error) {
        yield put(actions.updateTodoFailure(error.message));
    }
}

function* deleteTodoSaga(action) {
    try {
        yield delay(300);
        yield call(api.deleteTodoAPI, action.payload);
        yield put(actions.deleteTodoSuccess(action.payload));
    } catch (error) {
        yield put(actions.deleteTodoFailure(error.message));
    }
}

function* toggleTodoSaga(action) {
    try {
        yield delay(200);
        yield call(api.toggleTodoAPI, action.payload);
        yield put(actions.toggleTodoSuccess(action.payload));
    } catch (error) {
        yield put(actions.toggleTodoFailure(error.message));
    }
}


function* todoSaga() {
    yield all([
        takeLatest(actions.LOAD_TODOS_REQUEST, loadTodosSaga),
        takeLatest(actions.ADD_TODO_REQUEST, addTodoSaga),
        takeLatest(actions.UPDATE_TODO_REQUEST, updateTodoSaga),
        takeLatest(actions.DELETE_TODO_REQUEST, deleteTodoSaga),
        takeLatest(actions.TOGGLE_TODO_REQUEST, toggleTodoSaga),
    ]);
}

export default todoSaga;