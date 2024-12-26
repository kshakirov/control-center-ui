import {
    createContext
} from 'react';

const FavoritesContext = createContext({
    loadAll: () => Promise.resolve([])
});

export default FavoritesContext;