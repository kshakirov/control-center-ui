import {
    useMemo,
    useState,
    useEffect,
    useContext
} from 'react';

import {
    Divider,
    Popover,
    Stack
} from '@mui/material';

import AppBarNavigationMenuList from './AppBarNavigationMenuList';

import UserContext from '../../../context/UserContext';
import FavoritesContext from '../../../context/FavoritesContext';

import {
    createHomeMenu,
    createMenus
} from "../../../navigation/menus";

import routeUtils from '../../../router/route';

const HOME_MENU = createHomeMenu(); // Default home menu for url only

const DEFAULT_CALLBACK = () => {};

export default function AppBarNavigationMenu({
    open = false,
    anchorEl,
    menu,
    onClose = DEFAULT_CALLBACK
}) {
    const {
        admin: adminUser
    } = (useContext(UserContext) || {});

    const {
        loadAll: loadAllFavorites
    } = useContext(FavoritesContext);

    const [selectedMenuId, setSelectedMenuId] = useState(menu?.id);

    const [favoritesLoading, setFavoritesLoading] = useState(true);
    const [favorites, setFavorites] = useState([]);

    const menusAsArray = useMemo(() => Object.values(createMenus(adminUser)), [adminUser]);

    const availableMenus = useMemo(() => [
        {
            id: 'favorites',
            loading: favoritesLoading,
            name: 'Favorites',
            url: HOME_MENU.url,
            children: favorites.map(favorite => ({
                id: favorite.viewId,
                name: favorite.name,
                url: routeUtils.createPath(favorite.routeId, favorite.routeParameters, favorite.routeSearchParameters)
            })).concat({
                id: 'manage-favorites',
                name: 'Manage',
                url: HOME_MENU.url
            })
        },
        ...menusAsArray
    ], [favoritesLoading, favorites, menusAsArray]);

    const selectedMenu = useMemo(() => availableMenus.find(menu => menu.id === selectedMenuId), [availableMenus, selectedMenuId]);

    useEffect(() => {
        if (open) {
            setSelectedMenuId(menu?.id);
        }
    }, [open, menu?.id]);

    useEffect(() => {
        if (!open) {
            setFavorites([]);
            return;
        }

        setFavoritesLoading(true);
        
        loadAllFavorites({
            size: 10
        })
            .then(setFavorites)
            .catch(console.log)
            .finally(() => setFavoritesLoading(false));
    }, [open, loadAllFavorites]);

    return <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={onClose}
        anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
        }}
        transformOrigin={{
            vertical: 'top',
            horizontal: 'left',
        }}
    >
        <Stack
            direction="row"
            divider={<Divider orientation="vertical" flexItem />}
        >
            <AppBarNavigationMenuList
                variant="body1"
                menus={availableMenus}
                selectedMenuId={selectedMenuId}
                onSelectedMenuId={setSelectedMenuId} />
            
            <AppBarNavigationMenuList
                width={400}
                sx={{
                    backgroundColor: '#f4f4f4'
                }}
                variant="body2"
                loading={selectedMenu?.loading || false}
                menus={selectedMenu?.children || []} />
        </Stack>
    </Popover>;
};