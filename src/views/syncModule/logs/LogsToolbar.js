import {
    useMemo,
    useCallback
} from "react";

import {
    Button,
    Stack,
    Chip
} from '@mui/material';

import {
    Refresh as RefreshIcon
} from '@mui/icons-material';

import axios from 'axios';
import moment from 'moment';

import GridItem from '../../common/GridItem.js';

const resolveEnumId2Name = (values, id) => values.find(vid => vid.id === id)?.name;

const resolveUnixtimeRange2String = value => `${moment(value.from).format('MM/DD/YY')} - ${moment(value.to).format('MM/DD/YY')}`;

const collectSearchCriteria = table => table.columnHeaders
    .filter(columnHeader => columnHeader.hasOwnProperty("search"))
    .map(columnHeader => {
        if (columnHeader.type.name === 'enum') {
            return {
                id: columnHeader.id,
                msg: `${columnHeader.name} ${columnHeader.search.operator} ${resolveEnumId2Name(columnHeader.type.values, columnHeader.search.value)}`, 
            };
        }
        if (columnHeader.type.name === 'unixtime') {
            return {
                id: columnHeader.id,
                msg: `${columnHeader.name} ${columnHeader.search.operator} ${resolveUnixtimeRange2String(columnHeader.search.value)}`
            };
        }

        return {
            id: columnHeader.id,
            msg: `${columnHeader.name} ${columnHeader.search.operator} ${columnHeader.search.value}`
        };
    });

const prepareRequest = table => ({
    ...table,
    rows: []
});

const prepareRefreshRequest = table => {
    let request = prepareRequest(table);
    request.pagination.page = 0;

    return request;
};

const removeSearchCriteriaFromTable = (table, obj_to_remove) => {
    let t = prepareRequest(table);

    t.pagination.page = 0;
    t.columnHeaders = table.columnHeaders.map(ch => {
        if (ch.id === obj_to_remove.id) {
            delete ch.search;
            return ch;
        }

        return ch;
    });

    return t;
}

const CHIP_SX = {
    '& .MuiChip-label': {
        color: 'black',
        fontWeight: 'bold',
    },
    background: '#c4e0f9',
    hover: {
        background: '#77b2e0'
    }
};

export default function LogsToolbar({
    table = {},
    url = '',
    loading = false,
    setLoadingFunc = () => {},
    setTableFunc = () => {}
}) {
    const searchCriterias = useMemo(() => collectSearchCriteria(table).map(h => h), [table]);

    const processRequest = useCallback(table => {
        setLoadingFunc(true);
        return axios.post(url, table)
            .then(({
                data
            }) => setTableFunc({
                ...data
            }))
            .catch(error => console.log(error))
            .finally(() => setLoadingFunc(false));
    }, [url, setLoadingFunc, setTableFunc]);

    const handleRefresh = useCallback(
        () => processRequest(prepareRefreshRequest(table)), [processRequest, table]);
    const handleDelete = useCallback(
        searchCriteria => processRequest(removeSearchCriteriaFromTable(table, searchCriteria)), [processRequest, table]);

    return <GridItem>
        <Stack direction="row" alignItems="center" spacing={1}>
            <Button
                startIcon={<RefreshIcon />}
                disabled={loading}
                onClick={handleRefresh}
            >Refresh</Button>
            {searchCriterias.map(searchCriteria => <Chip
                sx={CHIP_SX}
                key={searchCriteria.id}
                label={searchCriteria.msg}
                disabled={loading}
                onDelete={() => handleDelete(searchCriteria)}
            />)}
        </Stack>
    </GridItem>;
}