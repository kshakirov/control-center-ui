import {
    useMemo,
    useCallback
} from 'react';

import {
    Link
} from 'react-router-dom';

import {
    Button
} from '@mui/material';

import {
    Refresh as RefreshIcon
} from '@mui/icons-material';

import Uuid from '../../common/Uuid';

import DataList, {
    utils as dataListUtils
} from '../../container/DataList';

import Actions from './Actions';

import dateUtils from '../../common/utils/date';

const DEFAULT_SORTS = [
    {
        field: 'started',
        direction: dataListUtils.sort.DIRECTION.DESC
    }
];

const createColumns = (
    onResume = () => {},
    onPause = () => {},
    onStop = () => {}
) => [
    {
        field: 'id',
        headerName: 'ID',
        width: 200,
        showTitle: false,
        renderCell: ({
            formattedValue
        }) => <Uuid>{formattedValue}</Uuid>
    },
    {
        field: 'name',
        headerName: 'Name',
        minWidth: 200,
        renderCell: ({
            formattedValue,
            row
        }) => row.operationId > 0 ? <Link to={`/sync-operations/${row.operationId}`}>{formattedValue}</Link> : formattedValue
    },
    {
        field: 'processed',
        headerName: 'Processed',
        width: 150
    },
    {
        field: 'failed',
        headerName: 'Failed',
        width: 140
    },
    {
        field: 'totalSize',
        headerName: 'Total',
        width: 140
    },
    {
        field: 'started',
        headerName: 'Started',
        width: 150,
        valueFormatter: ({
            value
        }) => dateUtils.formatDateTime(value)
    },
    {
        field: 'finished',
        headerName: 'Finished',
        width: 150,
        valueFormatter: ({
            value
        }) => dateUtils.formatDateTime(value)
    },
    {
        field: 'user',
        headerName: 'User',
        width: 150
    },
    {
        field: 'status',
        headerName: 'Status',
        width: 150
    },
    {
        field: 'actions',
        headerName: 'Actions',
        width: 150,
        sortable: false,
        filterable: false,
        renderCell: ({
            row
        }) => <Actions log={row} onResume={onResume} onPause={onPause} onStop={onStop} />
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
    const columns = useMemo(() => createColumns(onResume, onPause, onStop), [onResume, onPause, onStop]);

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