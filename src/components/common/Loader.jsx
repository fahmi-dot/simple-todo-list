import React from 'react';
import {Loader as LoaderIcon} from 'lucide-react';

const Loader = ({message, subMessage}) => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
            <LoaderIcon className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4"/>
            <p className="text-lg text-gray-600">{message || 'Memuat...'}</p>
            {subMessage && <p className="text-sm text-gray-500 mt-2">{subMessage}</p>}
        </div>
    </div>
);

export default Loader;