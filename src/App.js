import './config/axiosConfig';

import * as React from 'react';

import CssBaseline from '@mui/material/CssBaseline';
import './App.css';

import FavoritesContext from './context/FavoritesContext';
import createFavoritesContext from './context/impl/createFavoritesContext';

import Router from './router/Router';

const favoritesContext = createFavoritesContext();

export default function App() {
    return <div className="App">
        <CssBaseline />
        <FavoritesContext.Provider value={favoritesContext}>
            <Router />
        </FavoritesContext.Provider>
    </div>;
};