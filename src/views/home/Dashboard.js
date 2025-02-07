import {
    useMemo
} from 'react';

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import {
    Container,
    Box,
    Grid,
    Stack,
    Typography
} from '@mui/material';

import AppBar from '../common/appBar/AppBar';

import DashboardCard from './DashboardCard';
import DashboardFavorite from './DashboardFavorite';

import productImage from './product.jpg';
import categoryImage from './category.png';
import attributeImage from './attribute.png';
import attributesGroupImage from './attributesGroup.png';
import operationsImage from './operations.png';

import routeUtils from '../../router/route';

const createTopCards = (
    admin = false
) => [
    {
        id: 'entities',
        url: '/entities',
        title: 'Entities',
        image: productImage
    },
    ...(admin ? [
        {
            id: 'users',
            url: '/users',
            title: 'User management',
            image: categoryImage
        }
    ] : []),
    {
        id: 'attributes',
        url: '/attributes',
        title: 'Attributes',
        image: attributeImage
    },
    {
        id: 'attribute-sets',
        url: '/attribute-sets',
        title: 'Attribute Sets',
        image: attributesGroupImage
    },
    {
        id: 'sync-operations',
        url: '/sync-operations',
        title: 'Operations',
        image: operationsImage
    }
];

export default function Dashboard({
    menu,
    admin = false,
    favorites = [],
    onFavoriteRemove
}) {
    const topCards = useMemo(() => createTopCards(admin), [admin]);

    const availableFavorites = useMemo(() => favorites.map(favorite => ({
        ...favorite,
        url: routeUtils.createPath(favorite.routeId, favorite.routeParameters, favorite.routeSearchParameters)
    })), [favorites]);

    return <Stack spacing={1} marginBottom={1}>
        <AppBar menu={menu} />
        <Box>
            <Container maxWidth="lg">
                <Box>
                    <Grid container spacing={1}>
                        {topCards.map(topCard => <Grid
                            key={topCard.id}
                            item
                            xs={12 / topCards.length}
                        >
                            <DashboardCard
                                url={topCard.url}
                                image={topCard.image}
                                title={topCard.title} />
                        </Grid>)}
                        {favorites.length > 0 && <>
                            <Grid item xs={12}>
                                <Typography variant="h4">Favorites</Typography>
                            </Grid>
                            {availableFavorites.map(favorite => <Grid
                                key={favorite.viewId}
                                item
                                xs={12}
                                sm={6}
                                md={4}
                            >
                                <DashboardFavorite
                                    viewId={favorite.viewId}
                                    url={favorite.url}
                                    title={favorite.name}
                                    onRemove={onFavoriteRemove} />
                            </Grid>)}
                        </>}
                    </Grid>
                </Box>
            </Container>
        </Box>
    </Stack>;
};
