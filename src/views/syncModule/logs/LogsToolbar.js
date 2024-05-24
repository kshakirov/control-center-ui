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

import GridItem from '../../common/GridItem.js';

import logsUtils from './utils/logs.js';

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
    const searchCriterias = useMemo(() => logsUtils.collectSearchCriterias(table).map(h => h), [table]);

    const processRequest = useCallback((
        executor = () => Promise.resolve()
    ) => {
        setLoadingFunc(true);
        return executor(url, table)
            .then(data => setTableFunc({
                ...data
            }))
            .catch(error => console.log(error))
            .finally(() => setLoadingFunc(false));
    }, [url, table, setLoadingFunc, setTableFunc]);

    const handleRefresh = useCallback(() => processRequest(
        (url, table) => logsUtils.refresh(url, table)), [processRequest]);
    const handleDelete = useCallback(searchCriteria => processRequest(
        (url, table) => logsUtils.removeSearchCriteria(url, table, searchCriteria.id)), [processRequest]);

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