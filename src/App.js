import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';

import './App.css';
import './config/axiosConfig';

import Router from './router/Router';

export default function App() {

    return <div className="App">
        <CssBaseline />
        <Router />
    </div>;
};