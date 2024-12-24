import {
    useMemo,
    useState,
    useEffect
} from 'react';

// TODO Move from here to container or state management
import axios from 'axios';

import {
    Divider,
    Popover,
    Stack
} from '@mui/material';

import AppBarNavigationMenuList from './AppBarNavigationMenuList';

import MENUS from "../../../navigation/menus";
import routeUtils from '../../../router/route';

const MENUS_AS_ARRAY = Object.values(MENUS);
const DEFAULT_CALLBACK = () => {};

export default function AppBarNavigationMenu({
    open = false,
    anchorEl,
    menu,
    onClose = DEFAULT_CALLBACK
}) {
    const [selectedMenuId, setSelectedMenuId] = useState(menu?.id);

    const [favoritesLoading, setFavoritesLoading] = useState(true);
    const [favorites, setFavorites] = useState([]);

    const availableMenus = useMemo(() => [
        {
            id: 'favorites',
            loading: favoritesLoading,
            name: 'Favorites',
            url: MENUS.HOME.url,
            children: favorites.map(favorite => ({
                id: favorite.viewId,
                name: favorite.name,
                url: routeUtils.createPath(favorite.routeId, favorite.routeParameters, favorite.routeSearchParameters)
            })).concat({
                id: 'manage-favorites',
                name: 'Manage',
                url: MENUS.HOME.url
            })
        },
        ...MENUS_AS_ARRAY
    ], [favoritesLoading, favorites]);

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
        axios.get('/user-favorites?size=10')
            .then(({
                data
            }) => setFavorites(data))
            .catch(e => console.log(e))
            .finally(() => setFavoritesLoading(false));
    }, [open]);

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