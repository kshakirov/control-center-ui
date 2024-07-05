import {
    useState,
    useMemo,
    useCallback
} from 'react';

import JsFileDownloader from 'js-file-downloader';

import {
    Box,
    Stack,
    Button,
    IconButton
} from '@mui/material';

import {
    Download as DownloadIcon,
    Delete as DeleteIcon,
    Refresh as RefreshIcon
} from '@mui/icons-material';

import DataGrid, {
    DEFAULT_PAGINATION
} from '../../../../../common/simpleList/DataGrid';

import DeleteFileDialog from './DeleteFileDialog';

import dateUtils from '../../../../../common/utils/date';
import fileUtils from '../../../../../common/utils/file';

const GRID_INITIAL_STATE = {
    sorting: {
        sortModel: [
            {
                field: 'completedAt',
                sort: 'desc'
            }
        ]
    }
};

const createColumns = (
    disabled = false,
    downloadFile,
    deleteFile
) => [
    {
        field: 'operationId',
        headerName: 'Operation',
        minWidth: 300,
        flex: 1
    },
    {
        field: 'entityType',
        headerName: 'Entity type',
        width: 200
    },
    {
        field: 'userId',
        headerName: 'User',
        width: 100
    },
    {
        field: 'completedAt',
        headerName: 'Completed at',
        width: 250,
        valueFormatter: ({ value }) => dateUtils.formatDateTime(value)
    },
    {
        field: 'size',
        headerName: 'Size',
        width: 100,
        valueFormatter: ({ value }) => fileUtils.formatSizeWithUnit(value)
    },
    {
        field: 'actions',
        headerName: '',
        sortable: false,
        filterable: false,
        width: 100,
        valueFormatter: ({ value }) => fileUtils.formatSizeWithUnit(value),
        renderCell: ({ row }) => <Stack direction="row" spacing={1}>
            {downloadFile && <IconButton
                color="info"
                disabled={disabled}
                onClick={() => downloadFile(row.fileName)}
            >
                <DownloadIcon />
            </IconButton>}
            {deleteFile && <IconButton
                color="error"
                disabled={disabled}
                onClick={() => deleteFile(row.fileName)}
            >
                <DeleteIcon />
            </IconButton>}
        </Stack>
    }
];

export default function Export({
    loading = false,
    disabled = false,
    syncOperation = {},
    onChange = () => {},
    onRefreshFiles,
    onDownloadFile,
    onDeleteFile
}) {
    const [processing, setProcessing] = useState(false);
    const [fileNameToDelete, setFileNameToDelete] = useState(undefined);
    const [pagination, setPagination] = useState(() => DEFAULT_PAGINATION);

    const process = useCallback((
        execute = () => {}
    ) => {
        setProcessing(true);

        const result = execute();
        if (result instanceof Promise) {
            return result
                .finally(() => setProcessing(false));
        } else {
            setProcessing(false);
            return Promise.resolve(result);
        }
    }, []);

    const refresh = useCallback(() => {
        if (!onRefreshFiles) {
            return;
        }

        setPagination(DEFAULT_PAGINATION);

        process(() => onRefreshFiles())
            .then(result => onChange({
                files: result
            }))
            .catch(() => {}); // Ignore errors
    }, [process, onRefreshFiles, onChange]);

    const downloadFile = useCallback(fileName => {
        if (!onDownloadFile) {
            return;
        }

        process(() => onDownloadFile(fileName, 'export'))
            .then(result => result.data && result.fileName ? new JsFileDownloader({
                url: window.URL.createObjectURL(result.data),
                filename: result.fileName
            }) : new JsFileDownloader({
                url: result
            }))
            .catch(() => {}); // Ignore errors
    }, [process, onDownloadFile]);

    const markFileToDelete = useCallback(fileName => setFileNameToDelete(fileName), []);

    const deleteFile = useCallback(fileName => {
        if (!onDeleteFile) {
            return;
        }

        process(() => onDeleteFile(fileName, 'export'))
            .then(() => onChange(syncOperation => ({
                files: (syncOperation.files || []).filter(file => file.fileName !== fileName)
            })))
            .catch(() => {}); // Ignore errors
    }, [process, onDeleteFile, onChange]);

    const localDisabled = useMemo(
        () => loading || disabled || processing, [loading, disabled, processing]);
    
    const columns = useMemo(
        () => createColumns(
            localDisabled,
            onDownloadFile ? downloadFile : undefined,
            onDeleteFile ? markFileToDelete : undefined),
        [localDisabled, onDownloadFile, downloadFile, onDeleteFile, markFileToDelete]);

    return <>
        <Stack spacing={1}>
            {onRefreshFiles && <Box alignSelf="flex-start">
                <Button
                    startIcon={<RefreshIcon />}
                    disabled={localDisabled}
                    onClick={refresh}
                >
                    Refresh
                </Button>
            </Box>}
            <DataGrid
                loading={loading}
                initialState={GRID_INITIAL_STATE}
                columns={columns}
                getRowId={row => row.operationId}
                rows={syncOperation.files || []}
                pagination={pagination}
                onPaginationChange={setPagination} />
        </Stack>
        {fileNameToDelete && <DeleteFileDialog
            fileName={fileNameToDelete}
            onDelete={() => {
                setFileNameToDelete(undefined);
                deleteFile(fileNameToDelete);
            }}
            onClose={() => setFileNameToDelete(undefined)} />}
    </>;
}