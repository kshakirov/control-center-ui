import {
    useState,
    useMemo,
	useCallback,
    useEffect,
    useContext
} from 'react';

import axios from 'axios';

import HomeView from '../../views/home/Dashboard';

import UserContext from '../../context/UserContext';

import useDocumentTitle from '../hooks/useDocumentTitle';

import {
    createHomeMenu
} from '../../navigation/menus';

export default function Home() {
    const {
        admin: adminUser
    } = (useContext(UserContext) || {});

	const [favoritesLoading, setFavoritesLoading] = useState(true);
    const [favorites, setFavorites] = useState([]);

    const menu = useMemo(() => createHomeMenu(adminUser), [adminUser]);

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

    useDocumentTitle('Home');

	return <HomeView
		menu={menu}
        admin={adminUser}
		favoritesLoading={favoritesLoading}
		favorites={favorites}
		onFavoriteRemove={removeFavorite} />;
};
