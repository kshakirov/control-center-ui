import {
    useState,
    useEffect,
	useCallback
} from 'react';

import axios from 'axios';

import HomeView from '../../views/home/Dashboard';

import MENUS from '../../navigation/menus';

export default function Home() {
	const [favoritesLoading, setFavoritesLoading] = useState(true);
    const [favorites, setFavorites] = useState([]);

	useEffect(() => {
        setFavoritesLoading(true);
        axios.get('/user-favorites')
            .then(({
                data
            }) => setFavorites(data))
            .catch(e => console.log(e))
            .finally(() => setFavoritesLoading(false));
    }, []);

	const removeFavorite = useCallback(viewId => axios.delete('/user-favorites', {
        data: {
            viewId
        }
    }).then(({
        data
    }) => {
		if (data.result) {
			setFavorites(favorites => favorites.filter(favorite => favorite.viewId !== viewId));
		}

        return data;
    }).catch(error => console.log('Remove favorite error:', error)), []);

	return <HomeView
		menu={MENUS.HOME}
		favoritesLoading={favoritesLoading}
		favorites={favorites}
		onFavoriteRemove={removeFavorite} />;
};
