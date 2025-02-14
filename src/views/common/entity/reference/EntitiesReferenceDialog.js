import {
    useState,
    useMemo,
    useEffect,
    useCallback
} from 'react';

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Paper,
    Button
} from '@mui/material';

import EntitiesCatalog, {
    DEFAULT_PAGINATION,
    LINK_TYPES
} from '../catalog/EntitiesCatalog';

export default function EntitiesReferenceDialog({
    multiple = false,
    entityTypeId = -1,
    attributeSetId = -1,
    masks = [],
    onLoadData,
    onSelect,
    onClose
}) {
    const [loading, setLoading] = useState(true);
    
    const [data, setData] = useState(() => ({
        entityTypeId: entityTypeId,
        attributeSetId: attributeSetId,
        masks: masks,
        columns: [],
        filters: {},
        entities: [],
        pagination: DEFAULT_PAGINATION
    }));

    const [selected, setSelected] = useState(() => new Map());

    const selectedIds = useMemo(() => new Set(selected.keys()), [selected]);

    const changeDataParams = useCallback(newDataParams => setData(oldData => {
        const newData = {
            ...oldData,
            ...(newDataParams instanceof Function ? newDataParams(oldData) : newDataParams)
        };

        if (
            oldData.pagination?.rowsPerPage !== newData.pagination?.rowsPerPage ||
            JSON.stringify(oldData.filters) !== JSON.stringify(newData.filters)
        ) {
            newData.pagination = {
                ...(newData.pagination || DEFAULT_PAGINATION),
                page: 0
            };
        }

        if (onLoadData) {
            setLoading(true);
            onLoadData(newData.entityTypeId, newData.attributeSetId, newData.masks, newData.filters, newData.pagination)
                .then(setData)
                .catch(() => {}) // Ignore here
                .finally(() => setLoading(false));
        }

        return newData;
    }), [onLoadData]);

    const changeFilters = useCallback(newFilters => changeDataParams(oldDataParams => ({
        ...oldDataParams,
        filters: (newFilters instanceof Function ? newFilters(oldDataParams.filters || {}) : newFilters)
    })), [changeDataParams]);

    const resetFilters = useCallback(() => changeFilters({}), [changeFilters]);

    const changePagination = useCallback(newPagination => changeDataParams(oldDataParams => ({
        ...oldDataParams,
        pagination: (newPagination instanceof Function ? newPagination(oldDataParams.pagination || DEFAULT_PAGINATION) : newPagination)
    })), [changeDataParams]);

    const select = useCallback((entity, value) => setSelected(selected => {
        if (value) {
            if (!multiple) {
                selected.clear();
            }

            selected.set(entity.id, entity)
        } else {
            selected.delete(entity.id);
        }

        return new Map(selected);
    }), [multiple]);

    const apply = useCallback(() => {
        if (!onSelect) {
            return;
        }

        if (multiple) {
            onSelect(Array.from(selected.values()));
        } else {
            onSelect(selected.size > 0 ? selected.values().next().value : null);
        }
    }, [multiple, selected, onSelect]);

    useEffect(() => {
        changeDataParams({});
    }, [changeDataParams]);

    return <Dialog open maxWidth="xl" fullWidth onClose={onClose}>
        <DialogTitle>Select reference</DialogTitle>
        <DialogContent dividers>
            <Paper>
                <EntitiesCatalog
                    linkType={LINK_TYPES.NONE}
                    loading={loading}
                    entityTypeId={entityTypeId}
                    selectedIds={selectedIds}
                    columns={data.columns}
                    filters={data.filters}
                    entities={data.entities}
                    pagination={data.pagination}
                    onSelect={select}
                    onFiltersChange={changeFilters}
                    onPaginationChange={changePagination} />
            </Paper>
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="outlined"
                color="warning"
                disabled={loading}
                onClick={resetFilters}>Clear filters</Button>
            <Button
                size="small"
                variant="contained"
                color="primary"
                disabled={loading || selected.size === 0}
                onClick={apply}>Select</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={onClose}>Close</Button>
        </DialogActions>
    </Dialog>;
};