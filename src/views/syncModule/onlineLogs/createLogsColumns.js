import {
    Link
} from 'react-router-dom';

import Uuid from '../../common/Uuid';

import FailedCount from './FailedCount';
import Parent from './Parent';
import Status from './Status';
import Actions from './Actions';

import dateUtils from '../../common/utils/date';

const EMPTY_CALLBACK =  () => {};

const create = (
    onResume = EMPTY_CALLBACK,
    onPause = EMPTY_CALLBACK,
    onStop = EMPTY_CALLBACK
) => [
    {
        field: 'id',
        headerName: 'ID',
        width: 200,
        showTitle: false,
        renderCell: ({
            row,
            formattedValue
        }) => <Uuid
            actionLink={row.requiredApproval ? `/unapproved-updates/${formattedValue}` : `/audit-logs?operationid=${formattedValue}`}
            actionTitle={row.requiredApproval ? 'Review unapproved updates' : 'Go to audit log'}
        >{formattedValue}</Uuid>
    },
    {
        field: 'name',
        headerName: 'Name',
        minWidth: 200,
        maxWidth: 250,
        renderCell: ({
            formattedValue,
            row
        }) => row.operationId > 0 ? <Link to={`/sync-operations/${row.operationId}`}>{formattedValue}</Link> : formattedValue
    },
    {
        field: 'processed',
        headerName: 'Processed',
        width: 150,
        showTitle: false
    },
    {
        field: 'failed',
        headerName: 'Failed',
        width: 140,
        showTitle: false,
        renderCell: ({
            row,
            formattedValue
        }) => <FailedCount id={row.id}>{formattedValue}</FailedCount>
    },
    {
        field: 'totalSize',
        headerName: 'Total',
        width: 140,
        showTitle: false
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
        field: 'parentId',
        headerName: 'List',
        width: 200,
        renderCell: ({
            row,
            formattedValue
        }) => <Parent
            id={formattedValue}
            operationId={row.parentOperationId}
        >{row.parentOperationName}</Parent>
    },
    {
        field: 'user',
        headerName: 'User',
        width: 150
    },
    {
        field: 'status',
        headerName: 'Status',
        width: 150,
        renderCell: ({
            formattedValue
        }) => <Status>{formattedValue}</Status>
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

export default create;