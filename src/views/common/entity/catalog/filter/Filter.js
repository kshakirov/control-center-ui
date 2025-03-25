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

import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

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

const Item = styled('div')(() => ({
    textAlign: 'left'
}));
const BOOLEAN_VARIANTS_AS_MENU_ITEMS = Object.values(filterUtils.BOOLEAN_VARIANTS);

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

    const enumOptionRenderer = (
        state = {},
        props = {},
        optionId = undefined
    ) => {
        if(filterUtils.isEnumSpecialLabel(state.labels.get(optionId))){
            return <Item  {...props}  sx={{textAlign: 'right', fontWeight: 'bold', fontStyle: 'oblique', textTransform: 'uppercase' }} >{state.labels.get(optionId)}</Item>;
        }
        else

            return <Item {...props} >{state.labels.get(optionId)}</Item>;
        

         };

    
    return <Wrapper>
                                            {(column.type === filterUtils.TYPES.STRING.id || column.type === filterUtils.TYPES.ARRAY.id) && <FormControlInput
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
