import React from 'react';
import {Plus, Search} from 'lucide-react';

const categories = ['pribadi', 'pekerjaan', 'belanja', 'kesehatan'];

const TodoFilters = ({
                         searchTerm,
                         setSearchTerm,
                         filterStatus,
                         setFilterStatus,
                         filterCategory,
                         setFilterCategory,
                         setShowAddForm
                     }) => {
    return (
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <div className="flex flex-wrap gap-4 items-center">
                <div className="flex-1 min-w-64">
                    <div className="relative">
                        <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400"/>
                        <input
                            type="text"
                            placeholder="Cari tugas..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                </div>

                <div className="flex gap-2">
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="all">Semua status</option>
                        <option value="todo">Perlu diselesaikan</option>
                        <option value="in-progress">Dalam proses</option>
                        <option value="completed">Selesai</option>
                        <option value="active">Aktif</option>
                    </select>

                    <select
                        value={filterCategory}
                        onChange={(e) => setFilterCategory(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="all">Semua Kategori</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>
                                {cat.charAt(0).toUpperCase() + cat.slice(1)}
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    onClick={() => setShowAddForm(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                    <Plus className="w-4 h-4"/>
                    Tambah Tugas
                </button>
            </div>
        </div>
    );
};

export default TodoFilters;