import {
    useState,
    useMemo,
    useEffect,
    useCallback
} from 'react';

import {
    Stack,
    IconButton,
    Badge
} from '@mui/material';

import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';

import FormControlInput from '../../FormControlInput';
import SingleSelect from '../../SingleSelect';
import Autocomplete from '../../Autocomplete';

import HeaderFilterConfigDialog from './HeaderFilterConfigDialog';

import columnUtils from '../utils/column';
import filterUtils from '../utils/filter';

const BOOLEAN_OPTIONS_AS_MENU_ITEMS = Object.values(filterUtils.BOOLEAN_OPTIONS);

export default function HeaderFilter({
    size = 'small',
    disabled = false,
    column = columnUtils.DEFAULT_SINGLE,
    filter = filterUtils.DEFAULT_SINGLE,
    onFilterChange = filterUtils.DEFAULT_SINGLE_ON_CHANGE
}) {
    const type = column.type || columnUtils.DEFAULT_SINGLE.type;

    const [localFilter, setLocalFilter] = useState(() => filterUtils.prepare(type, filter));
    const [openConfigDialog, setOpenConfigDialog] = useState(false);

    const setLocalFilterValue = useCallback(value => setLocalFilter(localFilter => ({
        ...localFilter,
        value
    })), []);

    const reset = useCallback(() => setLocalFilter(filterUtils.prepare(type, filter)), [type, filter]);

    const applyFilter = useCallback(localFilter => {
        onFilterChange && onFilterChange(
            column.field,
            filterUtils.extract(type, localFilter)
        );

        setOpenConfigDialog(false);
    }, [onFilterChange, column.field, type]);

    const applyFilterOnKeyUp = useCallback(event => event.keyCode === 13 && applyFilter(localFilter), [applyFilter, localFilter]);

    const applyFilterValueDirectly = useCallback(value => applyFilter({
        ...localFilter,
        value
    }), [applyFilter, localFilter]);

    const clearFilter = useCallback(() => applyFilter(undefined), [applyFilter]);

    useEffect(() => {
        setLocalFilter(filterUtils.prepare(type, filter));
    }, [type, filter]);

    const adornment = useMemo(() => ({
        end: <Stack direction="row">
            <IconButton
                size={size}
                disabled={disabled}
                onClick={() => setOpenConfigDialog(true)}
            >
                <Badge
                    variant="dot"
                    color="warning"
                    invisible={!filter.operator}
                >
                    <SearchIcon fontSize="inherit" />
                </Badge>
            </IconButton>
            {(filter.operator || filter.value) && <IconButton
                color="error"
                size={size}
                disabled={disabled}
                onClick={clearFilter}
            >
                <ClearIcon fontSize="inherit" />
            </IconButton>}
        </Stack>
    }), [size, disabled, filter.operator, filter.value, clearFilter]);

    const singleSelectOptions = useMemo(() => filterUtils.prepareSingleSelectOptions(column), [column]);

    return <>
        {(type === columnUtils.TYPES.STRING || type === columnUtils.TYPES.ARRAY) && <FormControlInput
            size={size}
            disabled={disabled}
            value={localFilter.value || ''}
            onBlur={reset}
            onChange={setLocalFilterValue}
            onKeyUp={applyFilterOnKeyUp}
            adornment={adornment} />}
        {(type === columnUtils.TYPES.NUMBER || type === columnUtils.TYPES.DECIMAL) && <FormControlInput
            size={size}
            type="number"
            disabled={disabled}
            value={localFilter.value || ''}
            onBlur={reset}
            onChange={setLocalFilterValue}
            onKeyUp={applyFilterOnKeyUp}
            adornment={adornment} />}
        {type === columnUtils.TYPES.BOOLEAN && <SingleSelect
            size={size}
            disabled={disabled}
            menuItems={BOOLEAN_OPTIONS_AS_MENU_ITEMS}
            value={localFilter.value}
            onChange={applyFilterValueDirectly} />}
        {type === columnUtils.TYPES.DATE && <></>}
        {type === columnUtils.TYPES.SINGLE_SELECT && <Autocomplete
            size={size}
            disabled={disabled}
            options={singleSelectOptions}
            value={localFilter.value}
            onChange={applyFilterValueDirectly} />}
        {openConfigDialog && <HeaderFilterConfigDialog
            size={size}
            column={column}
            filter={localFilter}
            onChange={applyFilter}
            onClose={() => setOpenConfigDialog(false)} />}
    </>;
};