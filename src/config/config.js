const backendPath = (window.CONFIGURATION || {}).backendPath || 'http://control-center-backend:3001';
const backendWSPath = (window.CONFIGURATION || {}).backendWSPath || 'ws://control-center-backend:3001';

const resolveBackendPath = (
    url = ''
) => backendPath + url;

const resolveBackendWSPath = (
    url = ''
) => backendWSPath + url;

const config = {
    resolveBackendPath,
    resolveBackendWSPath
};

export default config;