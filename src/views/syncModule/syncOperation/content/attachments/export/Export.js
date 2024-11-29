import {
    useState,
    useMemo,
    useCallback,
    useRef
} from 'react';

import JsFileDownloader from 'js-file-downloader';

import {
    Stack,
    Button,
    IconButton
} from '@mui/material';

import {
    Download as DownloadIcon,
    Delete as DeleteIcon,
    Refresh as RefreshIcon
} from '@mui/icons-material';

import DataTable, {
    utils as dataTableUtils
} from '../../../../../common/dataTable/DataTableClient';

import DeleteFileDialog from './DeleteFileDialog';

import dateUtils from '../../../../../common/utils/date';
import fileUtils from '../../../../../common/utils/file';


const DEFAULT_SORTS = [
    {
        field: 'completedAt',
        direction: dataTableUtils.sort.DIRECTION.DESC
    }
];

const createColumns = (
    disabled = false,
    downloadFile,
    deleteFile
) => [
    {
        field: 'operationId',
        headerName: 'Operation',
        minWidth: 300
    },
    {
        field: 'entityType',
        headerName: 'Entity type',
        width: 200
    },
    {
        field: 'userId',
        headerName: 'User',
        width: 130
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
        width: 130,
        valueFormatter: ({ value }) => fileUtils.formatSizeWithUnit(value)
    },
    {
        field: 'actions',
        headerName: '',
        sortable: false,
        filterable: false,
        width: 100,
        valueFormatter: ({ value }) => fileUtils.formatSizeWithUnit(value),
        renderCell: ({ row }) => <Stack direction="row" spacing={0.5}>
            {downloadFile && <IconButton
                color="info"
                size="small"
                disabled={disabled}
                onClick={() => downloadFile(row.fileName)}
            >
                <DownloadIcon fontSize="inherit" />
            </IconButton>}
            {deleteFile && <IconButton
                color="error"
                size="small"
                disabled={disabled}
                onClick={() => deleteFile(row.fileName)}
            >
                <DeleteIcon fontSize="inherit" />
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
    const dataTableRef = useRef();

    const [processing, setProcessing] = useState(false);
    const [fileNameToDelete, setFileNameToDelete] = useState(undefined);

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

        dataTableRef.current?.changePagination(pagination => ({
            ...pagination,
            page: 0
        }));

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

    const dataTableSlots = {
        navigation: [
            onRefreshFiles && <Button
                key="refresh"
                size="small"
                variant="outlined"
                startIcon={<RefreshIcon fontSize="inherit" />}
                disabled={localDisabled}
                onClick={refresh}
            >Refresh</Button>
        ]
    };

    return <>
        <DataTable
            ref={dataTableRef}
            loading={loading}
            disabled={localDisabled}
            columns={columns}
            getRowId={row => row.operationId}
            rows={syncOperation.files || []}
            defaultSorts={DEFAULT_SORTS}
            slots={dataTableSlots} />
        {fileNameToDelete && <DeleteFileDialog
            fileName={fileNameToDelete}
            onDelete={() => {
                setFileNameToDelete(undefined);
                deleteFile(fileNameToDelete);
            }}
            onClose={() => setFileNameToDelete(undefined)} />}
    </>;
}