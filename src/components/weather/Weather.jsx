import React, {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {fetchWeatherRequest} from '../../store/actions/weatherActions';

const Weather = () => {
    const [city, setCity] = useState('');
    const dispatch = useDispatch();
    const {data, loading, error} = useSelector((state) => state.weather);

    useEffect(() => {
        dispatch(fetchWeatherRequest(city || 'Jakarta'));
    }, [dispatch]);

    const handleFetchWeather = (e) => {
        e.preventDefault();
        dispatch(fetchWeatherRequest(city));
    }

    return (
        <div className="w-2/5">
            <form onSubmit={handleFetchWeather} className="flex items-center mb-2 gap-4">
                <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Masukkan kota..."
                    className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors">
                    Simpan
                </button>
            </form>
            {error && <div className="text-red-500 text-xs">Error: {error.message}</div>}
            {data && data.main && (
                <div className="flex justify-between items-center bg-blue-50 rounded-lg pl-3 pr-5 py-2">
                    <img
                        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}.png`}
                        alt={data.weather[0].description}
                        className="w-8 h-8"
                    />
                    <div className="font-bold text-gray-700">{data.name}</div>
                    <div className="text-sm font-semibold text-gray-700">{Math.round(data.main.temp)}°C</div>
                </div>
            )}
        </div>
    );
};

export default Weather;
