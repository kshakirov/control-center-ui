import {
    useState,
    useMemo,
    useEffect,
    useCallback
} from 'react';

import {
    Stack,
    Button
} from '@mui/material';

import {
    GridActionsCellItem
} from '@mui/x-data-grid';

import {
    Link
} from 'react-router-dom';

import RefreshIcon from '@mui/icons-material/Refresh';
import OpenInFullIcon from '@mui/icons-material/OpenInFull';

import DataGrid, {
    DEFAULT_PAGINATION
} from '../../../../common/simpleList/DataGrid';

import JsonViewer from '../../../../common/JsonViewer';
import Uuid from '../../../../common/Uuid';

import dateUtils from '../../../../common/utils/date';

const DEFAULT_CALLBACK = () => {};

const createTableColumns = (
    onDiffOpen = DEFAULT_CALLBACK
) => [
    {
        field: 'operationId',
        headerName: 'Operation ID',
        minWidth: 200,
        renderCell: ({
            formattedValue
        }) => <Uuid
            actionLink={`/audit-logs?operationid=${formattedValue}`}
            actionTitle="Go to audit log"
        >{formattedValue}</Uuid>
    },
    {
        field: 'syncOperationName',
        headerName: 'Operation',
        minWidth: 200,
        flex: 1,
        renderCell: ({ value, row }) => row.syncOperationId > 0 ? <Link to={`/sync-operations/${row.syncOperationId}`}>{value}</Link> : <span>{value}</span>
    },
    {
        field: 'user',
        headerName: 'User',
        minWidth: 100
    },
    {
        field: 'startedAt',
        headerName: 'Started at',
        minWidth: 200,
        valueFormatter: ({ value }) => dateUtils.formatDateTime(value)
    },
    {
        field: 'version',
        headerName: 'Version',
        minWidth: 100
    },
    {
        field: 'type',
        headerName: 'Type',
        minWidth: 100
    },
    {
        field: 'diff',
        type: 'actions',
        getActions: ({ row }) => [
            <GridActionsCellItem
                size="small"
                color="primary"
                label="Open"
                icon={<OpenInFullIcon fontSize="inherit" />}
                onClick={() => onDiffOpen(row.diff)} />
        ]
    }
];

export default function Audits({
    onLoadAudits
}) {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [pagination, setPagination] = useState(DEFAULT_PAGINATION);
    const [diffToOpen, setDiffToOpen] = useState(undefined);
    
    const columns = useMemo(() => createTableColumns(setDiffToOpen), []);

    const loadAudits = useCallback((
        pagination = DEFAULT_PAGINATION
    ) => {
        if (!onLoadAudits) {
            setLoading(false);
            setData([]);
            setTotalCount(0);
            setPagination(pagination);
            return;
        }
        
        const result = onLoadAudits({
            pagination
        });

        if (result instanceof Promise) {
            setLoading(true);

            result
                .then(({
                    data = [],
                    totalCount = 0,
                    pagination = DEFAULT_PAGINATION
                }) => {
                    setData(data);
                    setTotalCount(totalCount);
                    setPagination(pagination);
                })
                .catch(() => {}) // Ignore error here
                .finally(() => setLoading(false));
        } else {
            const {
                data = [],
                totalCount = 0,
                pagination = DEFAULT_PAGINATION
            } = result;

            setData(data);
            setTotalCount(totalCount);
            setPagination(pagination);
        }
    }, [onLoadAudits]);

    const changePagination = useCallback(newPaginationProperties => setPagination(pagination => {
        const newPagination = newPaginationProperties instanceof Function ? newPaginationProperties(pagination) : {
            ...pagination,
            ...newPaginationProperties
        };

        loadAudits(newPagination);

        return newPagination;
    }), [loadAudits]);

    const refresh = useCallback(() => changePagination(pagination => ({
        ...pagination,
        page: 0
    })), [changePagination]);

    useEffect(() => {
        loadAudits();
    }, [loadAudits]);

    return <>
        <Stack spacing={1}>
            <Stack direction="row" spacing={1}>
                <Button
                    size="small"
                    variant="outlined"
                    startIcon={<RefreshIcon fontSize="inherit" />}
                    disabled={loading}
                    onClick={refresh}
                >Refresh</Button>
            </Stack>
            <DataGrid
                density="compact"
                server
                loading={loading}
                columns={columns}
                rows={data}
                rowCount={totalCount}
                pagination={pagination}
                onPaginationChange={changePagination} />
        </Stack>
        {diffToOpen && <JsonViewer
            maxWidth="xl"
            json={diffToOpen}
            onClose={() => setDiffToOpen(undefined)} />}
    </>;
}