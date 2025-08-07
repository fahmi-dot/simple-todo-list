import {call, put, takeLatest} from 'redux-saga/effects';
import axios from 'axios';
import {
    FETCH_WEATHER_REQUEST,
    fetchWeatherSuccess,
    fetchWeatherFailure,
} from '../actions/weatherActions';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function* fetchWeather(action) {
    try {
        const city = action.payload;
        const response = yield call(
            axios.get,
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        yield put(fetchWeatherSuccess(response.data));
    } catch (e) {
        yield put(fetchWeatherFailure(e.message));
    }
}

function* weatherSaga() {
    yield takeLatest(FETCH_WEATHER_REQUEST, fetchWeather);
}

export default weatherSaga;