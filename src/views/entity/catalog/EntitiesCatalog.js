import {
    useCallback
} from 'react';

import {
    Stack,
    ButtonGroup,
    Button
} from '@mui/material';

import {
    Link
} from "react-router-dom";

import AddIcon from '@mui/icons-material/Add';
import RefreshIcon from '@mui/icons-material/Refresh';

import PimsBreadcrumbs from "../../common/Breadcrumbs";
import GridItem from '../../common/GridItem';
import Autocomplete  from '../../common/Autocomplete';

import EntitiesCatalogData, {
    DEFAULT_PAGINATION as DATA_DEFAULT_PAGINATION
} from '../../common/entity/catalog/EntitiesCatalog';

export {
    DATA_DEFAULT_PAGINATION
};

export default function EntitiesCatalog({
    breadcrumbs = [],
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

    return <Stack spacing={1}>
        <GridItem>
            <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
        </GridItem>

        <GridItem>
            <Stack direction="row" spacing={1}>
                <Autocomplete
                    key="entity-type"
                    id="entity-type"
                    label="Entity type"
                    size="small"
                    loading={entityTypesLoading}
                    value={entityTypeId}
                    options={entityTypes}
                    onChange={changeEntityTypeId} />
                <Autocomplete
                    key="entity-type-attribute-set"
                    id="entity-type-attribute-set"
                    label="Attribute set"
                    size="small"
                    loading={attributeSetsLoading}
                    value={attributeSetId}
                    options={attributeSets}
                    onChange={changeAttributeSetId} />
                <ButtonGroup variant="contained">
                    <Button
                        component={Link}
                        startIcon={<AddIcon />}
                        disabled={entityTypesLoading}
                        to={`/entities/${entityTypeId}/new`}
                    >New</Button>
                    <Button
                        color="warning"
                        startIcon={<RefreshIcon />}
                        disabled={dataLoading}
                        onClick={resetDataFilters}
                    >Clear</Button>
                </ButtonGroup>
            </Stack>
        </GridItem>
        
        <EntitiesCatalogData
            loading={dataLoading}
            entityTypeId={entityTypeId}
            columns={data.columns}
            filters={data.filters}
            entities={data.entities}
            pagination={data.pagination}
            onFiltersChange={changeDataFilters}
            onPaginationChange={changeDataPagination} />
    </Stack>;
};