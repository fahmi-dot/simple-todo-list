export const LOAD_TODOS_REQUEST = "LOAD_TODOS_REQUEST";
export const LOAD_TODOS_SUCCESS = "LOAD_TODOS_SUCCESS";
export const LOAD_TODOS_FAILURE = "LOAD_TODOS_FAILURE";

export const ADD_TODO_REQUEST = "ADD_TODO_REQUEST";
export const ADD_TODO_SUCCESS = "ADD_TODO_SUCCESS";
export const ADD_TODO_FAILURE = "ADD_TODO_FAILURE";

export const UPDATE_TODO_REQUEST = "UPDATE_TODO_REQUEST";
export const UPDATE_TODO_SUCCESS = "UPDATE_TODO_SUCCESS";
export const UPDATE_TODO_FAILURE = "UPDATE_TODO_FAILURE";

export const DELETE_TODO_REQUEST = "DELETE_TODO_REQUEST";
export const DELETE_TODO_SUCCESS = "DELETE_TODO_SUCCESS";
export const DELETE_TODO_FAILURE = "DELETE_TODO_FAILURE";

export const TOGGLE_TODO_REQUEST = "TOGGLE_TODO_REQUEST";
export const TOGGLE_TODO_SUCCESS = "TOGGLE_TODO_SUCCESS";
export const TOGGLE_TODO_FAILURE = "TOGGLE_TODO_FAILURE";

export const REORDER_TODOS = 'REORDER_TODOS';

export const loadTodosRequest = () => ({
    type: LOAD_TODOS_REQUEST
});
export const loadTodosSuccess = (todos) => ({
    type: LOAD_TODOS_SUCCESS,
    payload: todos,
});
export const loadTodosFailure = (error) => ({
    type: LOAD_TODOS_FAILURE,
    payload: error,
});

export const addTodoRequest = (todo) => ({
    type: ADD_TODO_REQUEST,
    payload: todo,
});
export const addTodoSuccess = (todo) => ({
    type: ADD_TODO_SUCCESS,
    payload: todo,
});
export const addTodoFailure = (error) => ({
    type: ADD_TODO_FAILURE,
    payload: error,
});

export const updateTodoRequest = (todo) => ({
    type: UPDATE_TODO_REQUEST,
    payload: todo,
});
export const updateTodoSuccess = (todo) => ({
    type: UPDATE_TODO_SUCCESS,
    payload: todo,
});
export const updateTodoFailure = (error) => ({
    type: UPDATE_TODO_FAILURE,
    payload: error,
});

export const deleteTodoRequest = (id) => ({
    type: DELETE_TODO_REQUEST,
    payload: id,
});
export const deleteTodoSuccess = (id) => ({
    type: DELETE_TODO_SUCCESS,
    payload: id,
});
export const deleteTodoFailure = (error) => ({
    type: DELETE_TODO_FAILURE,
    payload: error,
});

export const toggleTodoRequest = (id) => ({
    type: TOGGLE_TODO_REQUEST,
    payload: id,
});
export const toggleTodoSuccess = (id) => ({
    type: TOGGLE_TODO_SUCCESS,
    payload: id,
});
export const toggleTodoFailure = (error) => ({
    type: TOGGLE_TODO_FAILURE,
    payload: error,
});

export const reorderTodos = (oldIndex, newIndex) => ({
    type: REORDER_TODOS,
    payload: {oldIndex, newIndex},
});
