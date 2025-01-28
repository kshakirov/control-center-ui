import {
    forwardRef,
    useRef,
    useImperativeHandle,
    useCallback
} from 'react';

import {
    Link
} from "react-router-dom";

import {
    Box,
    Container,
    Stack,
    Typography,
    Button
} from "@mui/material";

import AddIcon from '@mui/icons-material/Add';

import AppBar from "../common/appBar/AppBar";

import Favorite, {
    utils as favoriteUtils
} from "../common/favorite/Favorite";

import DataTable, {
    utils as dataTableUtils
} from '../common/dataTable/DataTableClient';

const DEFAULT_SLOTS = {
    topComponents: {
        left: [],
        right: []
    }
};

const DataList = forwardRef(({
    size = 'small',
    title = 'List',
    menu,
    favoriteContext,
    loading = false,
    columns = dataTableUtils.column.DEFAULT_ALL,
    rows = dataTableUtils.row.DEFAULT_ALL,
    defaultSorts = dataTableUtils.sort.DEFAULT_ALL,
    newUrl,
    slots = DEFAULT_SLOTS
}, ref) => {
    const dataTableRef = useRef();

    const changeSorts = useCallback((
        sorts = dataTableUtils.sort.DEFAULT_ALL
    ) => dataTableRef.current?.changeSorts(sorts), []);

    const clearAllFilters = useCallback(() => dataTableRef.current?.clearAllFilters(), []);

    const changePagination = useCallback((
        pagination = dataTableUtils.pagination.DEFAULT
    ) => dataTableRef.current?.changePagination(pagination), []);

    useImperativeHandle(ref, () => ({
        changeSorts,
        clearAllFilters,
        changePagination
    }), [changeSorts, clearAllFilters, changePagination]);

    const dataTableSlots = {
        navigation: [
            <Stack
                key="title-section"
                useFlexGap
                direction="row"
                alignItems="center"
                spacing={0.5}
            >
                <Typography variant="h5">{title}</Typography>
                {favoriteContext && <Favorite
                    size={size}
                    loading={favoriteContext.loading || false}
                    disabled={favoriteContext.disabled || false}
                    value={favoriteContext.value || false}
                    onAdd={favoriteContext.add || favoriteUtils.DEFAULT_ON_ADD}
                    onRemove={favoriteContext.remove || favoriteUtils.DEFAULT_ON_REMOVE} />}
            </Stack>,
            ...(slots?.topComponents?.left || []),
            newUrl?.length && <Button
                key="new-element"
                variant="contained"
                color="primary"
                startIcon={<AddIcon fontSize="inherit" />}
                size={size}
                component={Link}
                to={`/${newUrl}`}>New</Button>,
            ...(slots?.topComponents?.right || []),
        ]
    };

    return <Stack spacing={1} marginBottom={1}>
        <AppBar menu={menu} />
        <Box>
            <Container maxWidth={false}>
                <DataTable
                    ref={dataTableRef}
                    size={size}
                    loading={loading}
                    columns={columns}
                    rows={rows}
                    defaultSorts={defaultSorts}
                    slots={dataTableSlots} />
            </Container>
        </Box>
    </Stack>;
});

export default DataList;

export {
    dataTableUtils as utils
};