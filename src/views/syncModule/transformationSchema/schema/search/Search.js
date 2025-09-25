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
    IconButton, InputAdornment
} from '@mui/material';

import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

import DeferredControl from '../../../../common/deferredControl/DeferredControl';
import FormControlInput from '../../../../common/FormControlInput';

import transformationSchemaUtils from '../../utils/transformationSchema';
import SearchIcon from '@mui/icons-material/Search';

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
    whiteSpace: 'nowrap',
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
            return;
        }

        const searchResult = transformationSchemaUtils.search(transformationSchema, searchText, entityTypes, converters);
        const searchResultKeys = Object.keys(searchResult);

        setSearchState(searchState => {
            const prevCurrentIdIndex = searchState.focus?.currentId ? searchResultKeys.indexOf(searchState.focus.currentId) : -1;
            const index = prevCurrentIdIndex >= 0 ? prevCurrentIdIndex : 0;

            return {
                result: searchResult,
                total: searchResultKeys.length,
                focus: {
                    availableIds: searchResultKeys,
                    currentId: index < searchResultKeys.length ? searchResultKeys[index] : undefined,
                    currentIndex: index
                }
            };
        });
    }, [transformationSchema, searchText, entityTypes, converters]);

    useEffect(() => {
        onSearchStateChange && onSearchStateChange(searchState);
    }, [onSearchStateChange, searchState]);

    const focus = useCallback(indexDiff => setSearchState(searchState => {
        const currentIndex = searchState.focus?.currentIndex || 0;
        const newIndex = currentIndex + indexDiff;

        if (currentIndex !== newIndex && newIndex >= 0 && newIndex < searchState.total) {
            return {
                ...searchState,
                focus: {
                    ...searchState.focus,
                    currentId: searchState.focus.availableIds[newIndex],
                    currentIndex: newIndex
                }
            };
        }

        return searchState;
    }), []);

    const focusNext = useCallback(() => focus(1), [focus]);
    const focusPrev = useCallback(() => focus(-1), [focus]);

    const endAdornment = useMemo(() => {
        if (searchState.total === undefined) {
            return undefined;
        }

        const currentIndex = searchState.focus?.currentIndex || 0;
        const total = searchState.total;

        return <Stack direction="row" alignItems="center" spacing={0.5}>
            <Counter>{total > 0 ? currentIndex + 1 : 0}/{total}</Counter>
            <IconButton
                size="small"
                disabled={currentIndex >= total - 1}
                onClick={focusNext}
            >
                <KeyboardArrowDown fontSize="inherit"/>
            </IconButton>
            <IconButton
                size="small"
                disabled={currentIndex <= 0}
                onClick={focusPrev}
            >
                <KeyboardArrowUpIcon fontSize="inherit"/>
            </IconButton>
        </Stack>;
    }, [searchState.total, searchState.focus?.currentIndex, focusNext, focusPrev]);

    return <Content direction="row" spacing={1}>
        <DeferredControl
            value={searchText}
            onChange={setSearchText}
        >
            {
                (deferredValue, onDeferredValueChange) => <FormControlInput
                    id="transformation-schema-search"
                    label="Search"
                    loading={loading}
                    disabled={disabled}
                    adornment={({
                        start: (
                            <InputAdornment position="start">
                                <SearchIcon/>
                            </InputAdornment>
                        ),
                        end: endAdornment
                    })}
                    value={deferredValue}
                    onChange={onDeferredValueChange}/>
            }
        </DeferredControl>
    </Content>;
};

export {
    DEFAULT_SEARCH_STATE
};