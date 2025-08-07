import React, {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {loadTodosRequest} from './store/actions/todoActions';
import {fetchWeatherRequest} from './store/actions/weatherActions';

import Header from './components/layout/Header';
import TodoFilters from './components/todo/TodoFilters';
import TodoForm from './components/todo/TodoForm';
import TodoList from './components/todo/TodoList';
import Loader from './components/common/Loader';

const App = () => {
    const dispatch = useDispatch();
    const {list: todos, loading: todosLoading} = useSelector(state => state.todos);

    const [showAddForm, setShowAddForm] = useState(false);
    const [editingTodo, setEditingTodo] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterCategory, setFilterCategory] = useState('all');

    useEffect(() => {
        dispatch(loadTodosRequest());
        dispatch(fetchWeatherRequest());
    }, [dispatch]);

    const handleEdit = (todo) => {
        setEditingTodo(todo);
        setShowAddForm(true);
    };

    if (todosLoading && todos.length === 0) {
        return <Loader message="Memuat aplikasi to-do list..." subMessage="Tunggu sebentar pekerja keras..."/>;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
            <div className="max-w-4xl mx-auto">
                <Header/>

                <TodoFilters
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    filterStatus={filterStatus}
                    setFilterStatus={setFilterStatus}
                    filterCategory={filterCategory}
                    setFilterCategory={setFilterCategory}
                    setShowAddForm={setShowAddForm}
                />

                {showAddForm && (
                    <TodoForm
                        editingTodo={editingTodo}
                        setEditingTodo={setEditingTodo}
                        setShowAddForm={setShowAddForm}
                    />
                )}

                <TodoList
                    searchTerm={searchTerm}
                    filterStatus={filterStatus}
                    filterCategory={filterCategory}
                    handleEdit={handleEdit}
                />
            </div>
        </div>
    );
};

export default App;