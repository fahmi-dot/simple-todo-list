import React from 'react';
import { Edit2, Trash2, Check, Calendar, Tag, Clock, GripVertical } from 'lucide-react';

const TodoItem = ({ todo, onEdit, onDelete, onToggle }) => {
    const { title, category, status, completed, time, createdAt } = todo;

    return (
        <div
            className={`p-4 rounded-xl border-2 transition-all duration-300 flex items-center gap-3 ${
                completed ? 'bg-green-50 border-green-200' :
                    status === 'in-progress' ? 'bg-yellow-50 border-yellow-200' : 'bg-gray-50 border-gray-200'
            }`}
        >
            <div className="cursor-grab touch-none">
                <GripVertical className="w-5 h-5 text-gray-400" />
            </div>
            <div className="flex-1">
                <div className="flex items-center justify-between gap-4">
                    <button
                        onClick={() => onToggle(todo.id)}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                            completed ? 'bg-green-600 border-green-600 text-white' : 'border-gray-300 hover:border-blue-500'
                        }`}
                    >
                        {completed && <Check className="w-3 h-3" />}
                    </button>
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <h3 className={`text-lg font-medium ${completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                                {title}
                            </h3>
                        </div>

                        <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                            <span className="flex items-center gap-1"><Tag className="w-3 h-3" />{category.charAt(0).toUpperCase() + category.slice(1)}</span>
                            <span
                                className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    completed
                                        ? 'bg-green-100 text-green-800'
                                        : status === 'in-progress'
                                        ? 'bg-yellow-100 text-yellow-800'
                                        : 'bg-blue-100 text-blue-800'
                                }`}
                            >
                                {completed
                                    ? 'Selesai'
                                    : status === 'in-progress'
                                    ? 'Dalam proses'
                                    : 'Perlu diselesaikan'}
                            </span>
                            {time && <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{time}</span>}
                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(createdAt).toLocaleDateString('id-ID')}</span>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <button onClick={() => onEdit(todo)}
                                className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                                title="Edit tugas"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => onDelete(todo.id)}
                                className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                                title="Hapus tugas"><Trash2 className="w-4 h-4" /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TodoItem;