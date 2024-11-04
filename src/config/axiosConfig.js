import axios from 'axios';

import config from './config';

axios.interceptors.request.use(value => {
  const token = localStorage.getItem('token');

  value.headers['Authorization'] = `Bearer ${token}`
  value.url = config.resolveBackendPath(value.url);

  return value;
}, error => Promise.reject(error));

axios.interceptors.response.use(response => response, error => {
  if (error.hasOwnProperty('response') &&
    error.response.hasOwnProperty('status') && error.response.status === 401) {
    window.location = '/login';
  }

  return Promise.reject(error);
});
