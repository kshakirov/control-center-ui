import {
    Stack,
    Box,
    CircularProgress
} from '@mui/material';

import AppBarNavigationMenuButton from './AppBarNavigationMenuButton';

export default function AppBarNavigationMenuList({
    width = 200,
    sx = {},
    variant = 'body1',
    loading = false,
    menus = [],
    selectedMenuId,
    onSelectedMenuId
}) {
    return <Stack
        direction="column"
        spacing={0.5}
        p={1}
        width={width}
        sx={sx}
    >
        {loading && <Box alignSelf="center">
            <CircularProgress />
        </Box>}
        {!loading && menus.map(menu => <AppBarNavigationMenuButton
            key={menu.id}
            variant={variant}
            url={menu.url}
            label={menu.name}
            active={selectedMenuId === menu.id}
            onMouseOver={() => onSelectedMenuId && onSelectedMenuId(menu.id)} />)}
    </Stack>;
};