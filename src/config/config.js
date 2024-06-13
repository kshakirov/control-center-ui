const backendPath = (window.CONFIGURATION || {}).backendPath || 'http://control-center-backend:3001';
const backendWSPath = (window.CONFIGURATION || {}).backendWSPath || 'ws://control-center-backend:3001';

const config = {
    backendPath,
    backendWSPath
};

export default config;