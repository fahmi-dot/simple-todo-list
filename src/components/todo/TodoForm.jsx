import React, {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {Check, X, Loader as LoaderIcon} from 'lucide-react';
import {addTodoRequest, updateTodoRequest} from '../../store/actions/todoActions';

const categories = ['pribadi', 'kerjaan', 'belanja', 'kesehatan'];
const statuses = ['todo', 'in-progress', 'completed'];
const initialFormState = {title: '', category: 'personal', status: 'todo', time: ''};

const TodoForm = ({editingTodo, setEditingTodo, setShowAddForm}) => {
    const [formData, setFormData] = useState(initialFormState);
    const dispatch = useDispatch();
    const {loading} = useSelector(state => state.todos);
    const weatherData = useSelector(state => state.weather.data);

    useEffect(() => {
        if (editingTodo) {
            setFormData({
                title: editingTodo.title,
                category: editingTodo.category,
                status: editingTodo.status,
                time: editingTodo.time || ''
            });
        } else {
            setFormData(initialFormState);
        }
    }, [editingTodo]);

    const handleChange = (e) => {
        const {name, value} = e.target;
        if (name == "time") {
            const timeValue = value.replace("T", " ");
            setFormData(prev => ({...prev, [name]: timeValue}));
            return;
        }
        setFormData(prev => ({...prev, [name]: value}));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title.trim()) return;

        if (editingTodo) {
            dispatch(updateTodoRequest({...formData, id: editingTodo.id}));
        } else {
            dispatch(addTodoRequest(formData));
        }

        handleClose();
    };

    const handleClose = () => {
        setShowAddForm(false);
        setEditingTodo(null);
        setFormData(initialFormState);
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
                {editingTodo ? 'Edit Tugas' : 'Tambah Tugas Baru'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Judul Tugas</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Masukkan judul tugas..."
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
                        <select name="category" value={formData.category} onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            {categories.map(cat => <option key={cat}
                                                           value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                        <select name="status" value={formData.status} onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                            {statuses.map(status => <option key={status}
                                                            value={status}>{status === 'todo' ? 'Perlu diselesaikan' : status === 'in-progress' ? 'Dalam proses' : 'Selesai'}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Deadline</label>
                        <input type="datetime-local" name="time" value={formData.time} onChange={handleChange}
                               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"/>
                    </div>
                </div>

                <div className="flex justify-end gap-3">
                    <button type="button" onClick={handleClose}
                            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors">
                        <X className="w-4 h-4"/>
                        Batal
                    </button>
                    <button type="submit" disabled={loading}
                            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors">
                        {loading ? <LoaderIcon className="w-4 h-4 animate-spin"/> : <Check className="w-4 h-4"/>}
                        {editingTodo ? 'Update' : 'Simpan'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default TodoForm;