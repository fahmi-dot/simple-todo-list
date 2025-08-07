import * as actions from '../actions/todoActions';

const initialState = {
    list: [],
    loading: false,
    error: null,
};

const todosReducer = (state = initialState, action) => {
    switch (action.type) {
        case actions.LOAD_TODOS_REQUEST:
        case actions.ADD_TODO_REQUEST:
        case actions.UPDATE_TODO_REQUEST:
        case actions.DELETE_TODO_REQUEST:
        case actions.TOGGLE_TODO_REQUEST:
            return {...state, loading: true, error: null};

        case actions.LOAD_TODOS_SUCCESS:
            return {...state, loading: false, list: action.payload};

        case actions.ADD_TODO_SUCCESS:
            return {...state, loading: false, list: [...state.list, action.payload]};

        case actions.UPDATE_TODO_SUCCESS:
            return {
                ...state,
                loading: false,
                list: state.list.map(todo =>
                    todo.id === action.payload.id ? action.payload : todo
                ),
            };

        case actions.DELETE_TODO_SUCCESS:
            return {
                ...state,
                loading: false,
                list: state.list.filter(todo => todo.id !== action.payload),
            };

        case actions.TOGGLE_TODO_SUCCESS:
            return {
                ...state,
                loading: false,
                list: state.list.map(todo =>
                    todo.id === action.payload ? {...todo, completed: !todo.completed} : todo
                ),
            };

        case actions.LOAD_TODOS_FAILURE:
        case actions.ADD_TODO_FAILURE:
        case actions.UPDATE_TODO_FAILURE:
        case actions.DELETE_TODO_FAILURE:
        case actions.TOGGLE_TODO_FAILURE:
            return {...state, loading: false, error: action.payload};

        case actions.REORDER_TODOS:
            const { oldIndex, newIndex } = action.payload;
            const reorderedTodos = [...state.list];
            const [movedTodo] = reorderedTodos.splice(oldIndex, 1);
            reorderedTodos.splice(newIndex, 0, movedTodo);
            return {
                ...state,
                list: reorderedTodos,
            };

        default:
            return state;
    }
};

export default todosReducer;