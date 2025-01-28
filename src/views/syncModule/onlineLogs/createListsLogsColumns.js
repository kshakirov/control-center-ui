import {
    Link
} from 'react-router-dom';

import Uuid from '../../common/Uuid';

import OperationInfo from './OperationInfo';
import Status from './Status';
import Actions from './Actions';

import dateUtils from '../../common/utils/date';

import {
    utils as dataTableUtils
} from '../../common/dataTable/DataTableClient';

const DEFAULT_SORTS = [
    {
        field: 'updated',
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
            formattedValue
        }) => <Uuid>{formattedValue}</Uuid>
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
        field: 'lastOperationId',
        headerName: 'Last operation',
        width: 200,
        showTitle: false,
        renderCell: ({
            row,
            formattedValue
        }) => <OperationInfo
            id={formattedValue}
            operationId={row.lastOperationRealId}
        >{row.lastOperationName}</OperationInfo>
    },
    {
        field: 'updated',
        headerName: 'Updated',
        width: 200,
        valueFormatter: ({
            value
        }) => dateUtils.formatDateTime(value)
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