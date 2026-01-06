import axios from 'axios';
// import httpClient from './httpClient';
import { store } from '../redux/store';
import getHeaders from '../constants/headers';
import { clearToken } from '../redux/authSlice';
import { removeUserData } from './localStorage';

const UNAUTHORIZED = 401;
const { dispatch } = store;

export const requestInterceptorSuccess = (config) => {
    config.headers = getHeaders();
    return config;
};

export const requestInterceptorFailure = (error) => Promise.reject(error);

export const responseInterceptorSuccess = response => {
    const { code } = response.data;
    if (code === UNAUTHORIZED) {
        removeUserData();
        dispatch(clearToken());
    }
    return response;
};

export const responseInterceptorFailure = error => {
    const status = error.response?.status;  // safe optional chaining
    if (status === UNAUTHORIZED) {
        removeUserData();
        dispatch(clearToken());
    }
    return Promise.reject(error);
};


const interceptor = (instance) => {
    instance.interceptors.request.use(requestInterceptorSuccess, requestInterceptorFailure);

    instance.interceptors.response.use(responseInterceptorSuccess, responseInterceptorFailure);
};

const applyInterceptor = () => {
    interceptor(axios);
    // interceptor(httpClient);
}

export default applyInterceptor;