import {
    useMemo
} from 'react';

import Uuid from '../../common/Uuid';
import DateTime from '../../common/DateTime';
import DataGridWrapper from '../../common/simpleList/DataGridWrapper';

import Actions from './Actions';

const gridInitialState = {
    sorting: {
        sortModel: [
            {
                field: 'started',
                sort: 'desc'
            }
        ]
    }
};

const createColumns = (
    onResume = () => {},
    onPause = () => {},
    onStop = () => {}
) => [
    {
        field: 'id',
        headerName: 'ID',
        width: 150,
        renderCell: ({
            formattedValue
        }) => <Uuid>{formattedValue}</Uuid>
    },
    {
        field: 'name',
        headerName: 'Name',
        width: 200
    },
    {
        field: 'type',
        headerName: 'Type',
        width: 150
    },
    {
        field: 'processed',
        headerName: 'Processed',
        width: 125
    },
    {
        field: 'failed',
        headerName: 'Failed',
        width: 125
    },
    {
        field: 'totalSize',
        headerName: 'Total',
        width: 125
    },
    {
        field: 'started',
        headerName: 'Started',
        width: 150,
        renderCell: ({
            formattedValue
        }) => <DateTime>{formattedValue}</DateTime>
    },
    {
        field: 'finished',
        headerName: 'Finished',
        width: 150,
        renderCell: ({
            formattedValue
        }) => <DateTime>{formattedValue}</DateTime>
    },
    {
        field: 'user',
        headerName: 'User',
        width: 100
    },
    {
        field: 'status',
        headerName: 'Status',
        width: 100
    },
    {
        field: 'actions',
        headerName: 'Actions',
        width: 150,
        renderCell: ({
            row
        }) => <Actions log={row} onResume={onResume} onPause={onPause} onStop={onStop} />
    }
];

export default function OnlineLogs({
    breadcrumbs = [],
    loading = false,
    logs = [],
    onResume = () => {},
    onPause = () => {},
    onStop = () => {}
}) {
    const columns = useMemo(() => createColumns(onResume, onPause, onStop), [onResume, onPause, onStop]);

    return <DataGridWrapper
        loading={loading}
        initialState={gridInitialState}
        columns={columns}
        rows={logs}
        breadcrumbs={breadcrumbs} />;
}