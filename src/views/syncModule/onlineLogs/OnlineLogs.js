import {
    useRef,
    useMemo,
    useCallback,
    useEffect
} from 'react';

import {
    Button,
    Switch
} from '@mui/material';

import {
    Refresh as RefreshIcon
} from '@mui/icons-material';

import DataList from '../../container/DataList';

import createOperationsLogsColumns, {
    DEFAULT_SORTS as DEFAULT_OPERATIONS_SORTS
} from './createOperationsLogsColumns';

import createListsLogsColumns, {
    DEFAULT_SORTS as DEFAULT_LISTS_SORTS
} from './createListsLogsColumns';

const MODE = {
    OPERATIONS: 'operations',
    LISTS: 'lists'
};

const EMPTY_CALLBACK =  () => {};

export {
    MODE
};

export default function OnlineLogs({
    title,
    menu,
    loading = false,
    mode = MODE.OPERATIONS,
    onModeChange = EMPTY_CALLBACK,
    logs = [],
    onRefresh = EMPTY_CALLBACK,
    onResume = EMPTY_CALLBACK,
    onPause = EMPTY_CALLBACK,
    onStop = EMPTY_CALLBACK
}) {
    const dataListRef = useRef();

    const localTitle = useMemo(() => {
        if (title) {
            return title;
        }

        return mode === MODE.OPERATIONS ? 'Online logs' : 'Online lists';
    }, [title, mode]);

    const columns = useMemo(
        () => mode === MODE.OPERATIONS ? createOperationsLogsColumns(onResume, onPause, onStop) : createListsLogsColumns(onResume, onPause, onStop),
        [mode, onResume, onPause, onStop]);

    const changeMode = useCallback(() => onModeChange && onModeChange(mode => mode === MODE.OPERATIONS ? MODE.LISTS : MODE.OPERATIONS), [onModeChange]);
    const refresh = useCallback(onRefresh, [onRefresh]);

    useEffect(() => {
        dataListRef.current?.changeSorts(mode === MODE.OPERATIONS ? DEFAULT_OPERATIONS_SORTS : DEFAULT_LISTS_SORTS);
        dataListRef.current?.clearAllFilters();
        dataListRef.current?.changePagination(pagination => ({
            ...pagination,
            page: 0
        }));
    }, [mode]);

    return <DataList
        ref={dataListRef}
        title={localTitle}
        menu={menu}
        loading={loading}
        columns={columns}
        rows={logs}
        defaultSorts={mode === MODE.OPERATIONS ? DEFAULT_OPERATIONS_SORTS : DEFAULT_LISTS_SORTS}
        slots={{
            topComponents: {
                left: [
                    <Switch
                        key="mode"
                        size="small"
                        disabled={loading}
                        checked={mode === MODE.LISTS}
                        onChange={changeMode} />,
                    <Button
                        key="refresh"
                        size="small"
                        variant="contained"
                        startIcon={<RefreshIcon fontSize="inherit" />}
                        disabled={loading}
                        onClick={refresh}
                    >Refresh</Button>
                ]
            }
        }} />;
}