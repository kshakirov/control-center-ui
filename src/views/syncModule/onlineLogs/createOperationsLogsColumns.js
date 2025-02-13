import {
    Link
} from 'react-router-dom';

import Uuid from '../../common/Uuid';

import FailedCount from './FailedCount';
import OperationInfo from './OperationInfo';
import Status from './Status';
import Actions from './Actions';

import dateUtils from '../../common/utils/date';

import {
    utils as dataTableUtils
} from '../../common/dataTable/DataTableClient';

const DEFAULT_SORTS = [
    {
        field: 'started',
        direction: dataTableUtils.sort.DIRECTION.DESC
    }
];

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
        field: 'modifiedafter',
        headerName: 'Modified after',
        width: 150,
        valueFormatter: ({
            value
        }) => dateUtils.formatDateTime(value)
    },
    {
        field: 'parentId',
        headerName: 'List',
        width: 200,
        showTitle: false,
        renderCell: ({
            row,
            formattedValue
        }) => <OperationInfo
            id={formattedValue}
            operationId={row.parentOperationId}
        >{row.parentOperationName}</OperationInfo>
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

export {
    DEFAULT_SORTS
};