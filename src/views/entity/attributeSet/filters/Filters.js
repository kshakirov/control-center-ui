import {
    useState,
    useCallback,
    useMemo
} from 'react';

import {
    Box,
    Stack,
    Button
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';

import DragDropList from '../../../common/dragDropList/DragDropList';

import FilterRow from './FilterRow';
import FilterSelectionDialog from './FilterSelectionDialog';

const filtersForLoading = Array.from({
    length: 2
}, (_value, index) => ({
    id: `filter-for-loading-${index}`
}));

export default function Enums({
    loading = false,
    disabled = false,
    attributeSet = {},
    filters = [],
    onChange = () => {}
}) {
    const filtersAsMapById = useMemo(() => (filters || []).reduce((result, filter) => {
        result.set(filter.id, filter);
        return result;
    }, new Map()), [filters]);

    const selectedFilterIds = useMemo(() => attributeSet.filterIds || [], [attributeSet.filterIds]);

    const availableFilters = useMemo(
        () => filters.filter(filter => !selectedFilterIds.includes(filter.id)), [filters, selectedFilterIds]);

    const selectedFilters = useMemo(() => selectedFilterIds.map(selectedFilterId => filtersAsMapById.get(selectedFilterId) || ({
        id: selectedFilterId
    })), [selectedFilterIds, filtersAsMapById]);

    const [selectFilters, setSelectFilters] = useState(false);

    const changeFilters = useCallback((
        filterIds = []
    ) => {
        onChange({
            filterIds: [...new Set(filterIds)]
        });
    }, [onChange]);

    const add = useCallback(newFilterIds => changeFilters([
        ...selectedFilterIds,
        ...newFilterIds
    ]), [selectedFilterIds, changeFilters]);

    const remove = useCallback(
        id => changeFilters(selectedFilterIds.filter(selectedFilterId => selectedFilterId !== id)),
        [selectedFilterIds, changeFilters]);

    const reorder = useCallback((sourceIndex, destinationIndex) => {
        const newFilterIds = [
            ...selectedFilterIds
        ];

        const [filterIdsToMove] = newFilterIds.splice(sourceIndex, 1);
        newFilterIds.splice(destinationIndex, 0, filterIdsToMove);

        changeFilters(newFilterIds);
    }, [selectedFilterIds, changeFilters]);

    return <>
        <Stack spacing={2}>
            <Box alignSelf="flex-start">
                <Button
                    size="small"
                    variant="outlined"
                    startIcon={<AddIcon fontSize="inherit" />}
                    disabled={loading || disabled}
                    onClick={() => setSelectFilters(true)}>Filter</Button>
            </Box>
            <DragDropList
                droppableId="filters"
                emptyMessage="The list of filters is empty. Use the button above to add filter"
                loading={loading}
                disabled={disabled}
                items={selectedFilters}
                itemsForLoading={filtersForLoading}
                itemRenderer={filterRow => <FilterRow
                    loading={loading}
                    disabled={disabled}
                    filterRow={filterRow}
                    onRemove={remove} />}
                onChange={reorder} />
        </Stack>
        {selectFilters && <FilterSelectionDialog
            filters={availableFilters}
            onSelect={add}
            onClose={() => setSelectFilters(false)} />}
    </>;
}