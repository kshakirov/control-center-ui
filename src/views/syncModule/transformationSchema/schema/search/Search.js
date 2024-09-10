import {
    useState,
    useMemo,
    useEffect
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Stack,
    IconButton
} from '@mui/material';

import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

import DeferredControl from '../../../../common/deferredControl/DeferredControl';
import FormControlInput from '../../../../common/FormControlInput';

import transformationSchemaUtils from '../../utils/transformationSchema';

const Content = styled(Stack)(({
    theme
}) => ({
    position: 'sticky',
    top: theme.spacing(2),
    zIndex: 10,
    backgroundColor: 'white'
}));

const Counter = styled('div')(({
    theme
}) => ({
    textWrap: 'nowrap',
    color: theme.palette.grey[500]
}));

const DEFAULT_SEARCH_STATE = {}; // To prevent unnecessary renders

export default function Search({
    loading = false,
    disabled = false,
    transformationSchema = {},
    entityTypes = [],
    converters = [],
    onSearchStateChange = () => {}
}) {
    const [searchText, setSearchText] = useState('');

    const [searchState, setSearchState] = useState(DEFAULT_SEARCH_STATE);

    useEffect(() => {
        if (!searchText) {
            setSearchState(DEFAULT_SEARCH_STATE);
        }

        const searchResult = transformationSchemaUtils.search(transformationSchema, searchText, entityTypes, converters);
        const searchResultKeys = Object.keys(searchResult);

        setSearchState({
            result: searchResult,
            total: searchResultKeys.length,
            focus: searchResultKeys.length > 0 ? searchResultKeys[0] : undefined
        });
    }, [transformationSchema, searchText, entityTypes, converters]);

    useEffect(() => {
        onSearchStateChange && onSearchStateChange(searchState);
    }, [onSearchStateChange, searchState]);

    const endAdornment = useMemo(() => {
        if (!searchText) {
            return undefined;
        }

        return <Stack direction="row" alignItems="center" spacing={0.5}>
            <Counter>Found in {searchState.total} rule(s)</Counter>
            <IconButton
                size="small"
                disabled={!searchState.total}
            >
                <KeyboardArrowDown />
            </IconButton>
            <IconButton
                size="small"
                disabled={!searchState.total}
            >
                <KeyboardArrowUpIcon />
            </IconButton>
        </Stack>;
    }, [searchText, searchState.total]);

    return <Content direction="row" spacing={1}>
        <DeferredControl
            value={searchText}
            onChange={setSearchText}
        >
            {(deferredValue, onDeferredValueChange) => <FormControlInput
                id="transformation-schema-search"
                label="Search"
                loading={loading}
                disabled={disabled}
                adornment={({
                    end: endAdornment
                })}
                value={deferredValue}
                onChange={onDeferredValueChange} />}
        </DeferredControl>
    </Content>
};

export {
    DEFAULT_SEARCH_STATE
};