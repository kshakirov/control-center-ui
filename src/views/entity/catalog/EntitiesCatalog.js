import {
    useCallback
} from 'react';

import {
    Box,
    Stack,
    Container,
    Paper,
    Button,
    Typography
} from '@mui/material';

import {
    Link
} from "react-router-dom";

import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';

import AppBar from "../../common/AppBar";
import Navigation from "../../common/navigation/Navigation";
import LineSeparator from "../../common/LineSeparator";
import Autocomplete  from '../../common/Autocomplete';

import EntitiesCatalogData, {
    DEFAULT_PAGINATION as DATA_DEFAULT_PAGINATION
} from '../../common/entity/catalog/EntitiesCatalog';

export {
    DATA_DEFAULT_PAGINATION
};

export default function EntitiesCatalog({
    title = 'Entities',
    menu,
    entityTypesLoading = false,
    entityTypes = [],
    entityTypeId = -1,
    onEntityTypeIdChange = () => {},
    attributeSetsLoading = false,
    attributeSets = [],
    attributeSetId = -1,
    onAttributeSetIdChange = () => {},
    dataLoading = false,
    data = {
        columns: [],
        filters: {},
        entities: [],
        pagination: DATA_DEFAULT_PAGINATION
    },
    onDataParamsChange = () => {}
}) {
    const changeEntityTypeId = useCallback(
        newEntityTypeId => onEntityTypeIdChange && onEntityTypeIdChange(newEntityTypeId), [onEntityTypeIdChange]);

    const changeAttributeSetId = useCallback(
        newAttributeSetId => onAttributeSetIdChange && onAttributeSetIdChange(newAttributeSetId), [onAttributeSetIdChange]);

    const changeDataFilters = useCallback(newFilters => onDataParamsChange && onDataParamsChange(oldDataParams => ({
        ...oldDataParams,
        filters: (newFilters instanceof Function ? newFilters(oldDataParams.filters || {}) : newFilters)
    })), [onDataParamsChange]);

    const resetDataFilters = useCallback(() => changeDataFilters({}), [changeDataFilters]);

    const changeDataPagination = useCallback(newPagination => onDataParamsChange && onDataParamsChange(oldDataParams => ({
        ...oldDataParams,
        pagination: (newPagination instanceof Function ? newPagination(oldDataParams.pagination || DATA_DEFAULT_PAGINATION) : newPagination)
    })), [onDataParamsChange]);

    return <Stack spacing={1} marginBottom={1}>
        <AppBar menu={menu} />
        <Box>
            <Container maxWidth={false}>
                <Paper>
                    <Stack spacing={1} paddingTop={1}>
                        <Navigation
                            paddingLeft={2}
                            paddingRight={2}
                        >
                            <Typography variant="h5">{title}</Typography>
                            <Stack direction="row" width="100%" spacing={1}>
                                <Autocomplete
                                    label="Entity type"
                                    size="small"
                                    loading={entityTypesLoading}
                                    value={entityTypeId}
                                    options={entityTypes}
                                    onChange={changeEntityTypeId} />
                                <Autocomplete
                                    label="Attribute set"
                                    size="small"
                                    loading={attributeSetsLoading}
                                    value={attributeSetId}
                                    options={attributeSets}
                                    onChange={changeAttributeSetId} />
                            </Stack>
                            <Button
                                size="small"
                                variant="contained"
                                component={Link}
                                startIcon={<AddIcon fontSize="small" />}
                                disabled={entityTypesLoading}
                                to={`/entities/${entityTypeId}/new`}
                            >New</Button>
                            <Button
                                size="small"
                                variant="outlined"
                                color="warning"
                                startIcon={<RefreshIcon fontSize="small" />}
                                disabled={dataLoading}
                                onClick={resetDataFilters}
                            >Clear</Button>
                        </Navigation>
                        <LineSeparator>
                            <EntitiesCatalogData
                                loading={dataLoading}
                                entityTypeId={entityTypeId}
                                columns={data.columns}
                                filters={data.filters}
                                entities={data.entities}
                                pagination={data.pagination}
                                onFiltersChange={changeDataFilters}
                                onPaginationChange={changeDataPagination} />
                        </LineSeparator>
                    </Stack>
                </Paper>
            </Container>
        </Box>
    </Stack>;
};