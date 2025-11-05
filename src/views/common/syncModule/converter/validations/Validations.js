import {
    useRef,
    useState,
    useMemo,
    useCallback
} from 'react';

import JsFileDownloader from 'js-file-downloader';

import {
    Stack,
    Button,
    IconButton,
    Typography
} from '@mui/material';

import DownloadIcon from '@mui/icons-material/Download';
import DeleteIcon from '@mui/icons-material/Delete';
import RefreshIcon from '@mui/icons-material/Refresh';

import DataTable, {
    utils as dataTableUtils
} from '../../../dataTable/DataTableClient';

import DeleteFileDialog from './DeleteFileDialog';

import dateUtils from '../../../utils/date';
import fileUtils from '../../../utils/file';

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
        field: 'userId',
        headerName: 'User',
        width: 130
    },
    {
        field: 'uploadedFileName',
        headerName: 'Source file',
        width: 200
    },
    {
        field: 'size',
        headerName: 'Size',
        width: 110,
        valueFormatter: ({ value }) => fileUtils.formatSizeWithUnit(value)
    },
    {
        field: 'completedAt',
        headerName: 'Completed at',
        width: 200,
        valueFormatter: ({ value }) => dateUtils.formatDateTime(value)
    },
    {
        type: dataTableUtils.column.TYPES.BOOLEAN,
        field: 'valid',
        headerName: 'Valid',
        width: 110
    },
    {
        field: 'error',
        headerName: 'Error',
        width: 200
    },
    {
        field: 'actions',
        headerName: '',
        sortable: false,
        filterable: false,
        width: 100,
        renderCell: ({ row }) => <Stack direction="row" spacing={0.5}>
            {downloadFile && <IconButton
                color="info"
                size="small"
                disabled={disabled}
                onClick={() => downloadFile(row.validatedFileName)}
            >
                <DownloadIcon fontSize="inherit" />
            </IconButton>}
            {deleteFile && <IconButton
                color="error"
                size="small"
                disabled={disabled}
                onClick={() => deleteFile(row.validatedFileName)}
            >
                <DeleteIcon fontSize="inherit" />
            </IconButton>}
        </Stack>
    }
];

export default function Validations({
    loading = false,
    disabled = false,
    fileValidations = [],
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
            .then(result => onChange(result || []))
            .catch(() => {}); // Ignore errors
    }, [process, onRefreshFiles, onChange]);

    const downloadFile = useCallback(fileName => {
        if (!onDownloadFile) {
            return;
        }

        process(() => onDownloadFile(fileName))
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

        process(() => onDeleteFile(fileName))
            .then(() => onChange(fileValidations => (fileValidations || []).filter(fileValidation => fileValidation.validatedFileName !== fileName)))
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
            <Typography
                key="title"
                variant="h6"
            >Validations</Typography>,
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
            rows={fileValidations}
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