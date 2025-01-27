import {
    useMemo,
    useCallback
} from 'react';

import {
    Button
} from '@mui/material';

import {
    Refresh as RefreshIcon
} from '@mui/icons-material';

import DataList, {
    utils as dataListUtils
} from '../../container/DataList';

import createLogsColumns from './createLogsColumns';

const DEFAULT_SORTS = [
    {
        field: 'started',
        direction: dataListUtils.sort.DIRECTION.DESC
    }
];

const EMPTY_CALLBACK =  () => {};

export default function OnlineLogs({
    title = 'Online logs',
    menu,
    loading = false,
    logs = [],
    onRefresh = EMPTY_CALLBACK,
    onResume = EMPTY_CALLBACK,
    onPause = EMPTY_CALLBACK,
    onStop = EMPTY_CALLBACK
}) {
    const columns = useMemo(() => createLogsColumns(onResume, onPause, onStop), [onResume, onPause, onStop]);

    const refresh = useCallback(onRefresh, [onRefresh]);

    return <DataList
        title={title}
        menu={menu}
        loading={loading}
        columns={columns}
        rows={logs}
        defaultSorts={DEFAULT_SORTS}
        slots={{
            topComponents: {
                left: [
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