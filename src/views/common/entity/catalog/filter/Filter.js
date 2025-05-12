import {
    useState,
    useMemo,
    useEffect,
    useCallback
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Stack,
    IconButton,
    Badge
} from '@mui/material';

import SearchIcon from '@mui/icons-material/Search';

import FormControlInput from '../../../FormControlInput';
import SingleSelect from '../../../SingleSelect';
import Autocomplete from '../../../Autocomplete';

import FilterDateValue from './FilterDateValue';
import FilterConfigDialog from './FilterConfigDialog';

import filterUtils from '../utils/filter';

const Wrapper = styled('div')(() => ({
    minWidth: '150px'
}));

const EnumItem = styled('div')(({
    special = false
}) => (special ? {
    textAlign: 'right',
    fontWeight: 'bold',
    fontStyle: 'oblique',
    textTransform: 'uppercase'
} : {
    textAlign: 'left'
}));

const BOOLEAN_VARIANTS_AS_MENU_ITEMS = Object.values(filterUtils.BOOLEAN_VARIANTS);

const enumOptionRenderer = (
    state = {},
    props = {},
    optionId = undefined
) => <EnumItem
    {...props}
    special={filterUtils.isEnumSpecialOption(optionId)}
>{state.labels.get(optionId)}</EnumItem>;

export default function Filter({
    disabled = false,
    column = {},
    filter = {},
    onFilterChange = () => {}
}) {
    const [localFilter, setLocalFilter] = useState(() => filterUtils.prepare(column.type, filter));
    const [openConfigDialog, setOpenConfigDialog] = useState(false);

    const setLocalFilterValue = useCallback(value => setLocalFilter(localFilter => ({
        ...localFilter,
        value
    })), []);

    const reset = useCallback(() => setLocalFilter(filterUtils.prepare(column.type, filter)), [column.type, filter]);

    const applyFilter = useCallback(localFilter => {
        onFilterChange && onFilterChange(
            column.path,
            filterUtils.extract(column.type, localFilter)
        );

        setOpenConfigDialog(false);
    }, [onFilterChange, column.path, column.type]);

    const applyFilterOnKeyUp = useCallback(event => event.keyCode === 13 && applyFilter(localFilter), [applyFilter, localFilter]);

    const applyFilterValueDirectly = useCallback(value => applyFilter({
        ...localFilter,
        value
    }), [applyFilter, localFilter]);

    useEffect(() => {
        setLocalFilter(filterUtils.prepare(column.type, filter));
    }, [column.type, filter]);

    const adornment = useMemo(() => ({
        end: <IconButton
            size="small"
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
    }), [disabled, filter.operator]);

    const enumOptions = useMemo(() => filterUtils.prepareEnumOptions(column.options), [column.options]);
    
    return <Wrapper>
        {(column.type === filterUtils.TYPES.STRING.id || column.type === filterUtils.TYPES.ARRAY.id || column.type === filterUtils.TYPES.CATEGORY.id) && <FormControlInput
            id={`filter-${column.path}`}
            size="small"
            disabled={disabled}
            value={localFilter.value || ''}
            onBlur={reset}
            onChange={setLocalFilterValue}
            onKeyUp={applyFilterOnKeyUp}
            adornment={adornment} />}
        {(column.type === filterUtils.TYPES.INTEGER.id || column.type === filterUtils.TYPES.DECIMAL.id) && <FormControlInput
            id={`filter-${column.path}`}
            size="small"
            type="number"
            disabled={disabled}
            value={localFilter.value || ''}
            onBlur={reset}
            onChange={setLocalFilterValue}
            onKeyUp={applyFilterOnKeyUp}
            adornment={adornment} />}
        {column.type === filterUtils.TYPES.BOOLEAN.id && <SingleSelect
            id={`filter-${column.path}`}
            size="small"
            disabled={disabled}
            menuItems={BOOLEAN_VARIANTS_AS_MENU_ITEMS}
            value={localFilter.value}
            onChange={applyFilterValueDirectly} />}
        {column.type === filterUtils.TYPES.DATE.id && <Stack
            direction="row"
            alignItems="center"
            spacing={0.5}
            useFlexGap
        >
            <FilterDateValue filter={localFilter} />
            {adornment.end}
        </Stack>}
        {column.type === filterUtils.TYPES.ENUM.id && <Autocomplete
            id={`filter-${column.path}`}
            size="small"
            disabled={disabled}
            options={enumOptions}
            value={localFilter.value}
            optionRenderer={enumOptionRenderer}
            onChange={applyFilterValueDirectly} />}
        {openConfigDialog && <FilterConfigDialog
            column={column}
            filter={localFilter}
            onChange={applyFilter}
            onClose={() => setOpenConfigDialog(false)} />}
    </Wrapper>;
};
