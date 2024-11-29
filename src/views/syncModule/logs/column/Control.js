import {
    useState,
    useCallback
} from 'react';

import {
    Badge,
    Tooltip,
    Button,
} from '@mui/material';

import SearchIcon from '@mui/icons-material/Search';

import ControlDialog from './ControlDialog';

import logsUtils from '../utils/logs.js';

export default function ColumnControl({
    disabled = false,
    columnHeader = {},
    table = {},
    url = '',
    setLoadingFunc = () => {},
    setTableFunc = () => {}
}) {
    const [openDialog, setOpenDialog] = useState(false);

    const processRequest = useCallback((
        executor = () => Promise.resolve()
    ) => {
        setOpenDialog(false);
        setLoadingFunc(true);
        return executor(url, table)
            .then(data => setTableFunc({
                ...data
            }))
            .catch(error => console.log(error))
            .finally(() => setLoadingFunc(false));
    }, [url, table, setLoadingFunc, setTableFunc]);

    const handleClear = useCallback(() => processRequest(
        (url, table) => logsUtils.removeSearchCriteria(url, table, columnHeader.id)), [columnHeader.id, processRequest]);

    const handleSearch = useCallback((searchOperator, searchValue) => processRequest(
        (url, table) => logsUtils.search(url, table, columnHeader.id, searchOperator, searchValue)), [columnHeader.id, processRequest]);

    return <>
        <Tooltip title="Search">
            <Button
                fullWidth
                size="small"
                disabled={disabled}
                variant="outlined"
                startIcon={<SearchIcon fontSize="inherit" />}
                onClick={() => setOpenDialog(true)}
            >
                <Badge
                    color="warning"
                    variant="dot"
                    invisible={!columnHeader.search}
                >{columnHeader.name}</Badge>
            </Button>
        </Tooltip>
        {openDialog && <ControlDialog
            columnHeader={columnHeader}
            onClear={handleClear}
            onSearch={handleSearch}
            onCancel={() => setOpenDialog(false)} />}
    </>;
}