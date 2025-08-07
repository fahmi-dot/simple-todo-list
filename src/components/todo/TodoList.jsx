import React, {useMemo} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {Loader as LoaderIcon} from 'lucide-react';
import TodoItem from './TodoItem';
import {deleteTodoRequest, toggleTodoRequest} from '../../store/actions/todoActions';

const TodoList = ({searchTerm, filterStatus, filterCategory, handleEdit}) => {
    const dispatch = useDispatch();
    const {list: todos, loading} = useSelector(state => state.todos);

    const filteredTodos = useMemo(() => {
        return todos.filter(todo => {
            const matchesSearch = todo.title.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus = filterStatus === 'all' ||
                (filterStatus === 'completed' && todo.completed) ||
                (filterStatus === 'active' && !todo.completed) ||
                (filterStatus === todo.status);
            const matchesCategory = filterCategory === 'all' || todo.category === filterCategory;
            return matchesSearch && matchesStatus && matchesCategory;
        });
    }, [todos, searchTerm, filterStatus, filterCategory]);

    const handleDelete = (id) => {
        if (window.confirm('Yakin ingin menghapus tugas ini?')) {
            dispatch(deleteTodoRequest(id));
        }
    };

    const handleToggle = (id) => {
        dispatch(toggleTodoRequest(id));
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-800">Daftar Tugas ({filteredTodos.length})</h2>
                {loading && <LoaderIcon className="w-5 h-5 animate-spin text-blue-600"/>}
            </div>

            {filteredTodos.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">Tidak ada tugas yang ditemukan</p>
                    <p className="text-gray-400 text-sm mt-2">
                        {todos.length === 0 ? 'Mulai dengan menambahkan tugas pertama' : 'Coba ubah filter pencarian'}
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredTodos.map((todo) => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            onToggle={handleToggle}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default TodoList;