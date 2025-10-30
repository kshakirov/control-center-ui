import axios from 'axios';

import config from './config';

axios.interceptors.request.use(value => {
  const token = localStorage.getItem('token');

  value.headers['Authorization'] = `Bearer ${token}`
  value.url = config.resolveBackendPath(value.url);

  return value;
}, error => Promise.reject(error));

axios.interceptors.response.use(response => response, error => {
  if (
    error.response?.status === 401 &&
    window.location?.pathname !== '/login' &&
    window.location?.pathname !== '/auth/pwd-reset'
  ) {
    window.location = '/login';
  }

  if (error.response?.status === 499) {
    window.location = '/must-change-password';
  }

  return Promise.reject(error);
});
