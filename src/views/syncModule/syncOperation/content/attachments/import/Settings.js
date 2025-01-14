import {
    useState,
    useCallback
} from 'react';

import JsFileDownloader from 'js-file-downloader';

import {
    Stack,
    IconButton,
    Typography,
    LinearProgress,
    CircularProgress
} from '@mui/material';

import {
    Download as DownloadIcon
} from '@mui/icons-material';

import FileUploadButton from '../../../../../common/FileUploadButton';
import FormControlInput from '../../../../../common/FormControlInput';

import FileAlreadyExistsDialog from './FileAlreadyExistsDialog';

export default function Settings({
    loading = false,
    disabled = false,
    syncOperation = {},
    onChange = () => {},
    onUploadFile,
    onDownloadFile
}) {
    const [fileAlreadyExists, setFileAlreadyExists] = useState(undefined);

    const [uploading, setUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

    const [downloading, setDownloading] = useState(false);
    const [downloadProgress, setDownloadProgress] = useState(0);

    const process = useCallback((
        execute = () => {}
    ) => {
        const result = execute();
        if (result instanceof Promise) {
            return result
        } else {
            return Promise.resolve(result);
        }
    }, []);

    const uploadFile = useCallback((
        file,
        options = {}
    ) => {
        if (!onUploadFile) {
            return;
        }
        
        if (options.useExisting) {
            onChange({
                fileName: options.fileName
            });
            return;
        }

        setUploading(true);
        process(() => onUploadFile(file, options, progress => setUploadProgress(progress * 100)))
            .then(fileName => onChange({
                fileName: fileName
            })).catch(error => {
                if (error.response?.status === 409) {
                    setFileAlreadyExists({
                        file: file,
                        fileName: error.response.data?.fileName || file.name
                    });
                }
            }).finally(() => {
                setUploading(false);
                setUploadProgress(0);
            });
    }, [process, onChange, onUploadFile]);

    const downloadFile = useCallback(fileName => {
        if (!onDownloadFile) {
            return;
        }

        setDownloading(true);
        process(() => onDownloadFile(fileName, 'attachment', progress => setDownloadProgress(progress * 100)))
            .then(result => result.data && result.fileName ? new JsFileDownloader({
                url: window.URL.createObjectURL(result.data),
                filename: result.fileName
            }) : new JsFileDownloader({
                url: result
            }))
            .catch(() => {}) // Ignore errors
            .finally(() => {
                setDownloading(false);
                setDownloadProgress(0);
            });
    }, [process, onDownloadFile]);

    const processing = uploading || downloading;

    return <Stack spacing={1}>
        {syncOperation.fileName && <Stack direction="row" alignItems="center">
            <Typography noWrap flex={1}>{syncOperation.fileName}</Typography>
            {!downloading && <IconButton
                size="small"
                disabled={loading || disabled || processing}
                onClick={() => downloadFile(syncOperation.fileName)}
            >
                <DownloadIcon fontSize="inherit" />
            </IconButton>}
            {downloading && <CircularProgress
                variant={downloadProgress > 0 ? 'determinate' : 'indeterminate'}
                size={18}
                value={downloadProgress} />}
        </Stack>}
        {onUploadFile && <FileUploadButton
            disabled={loading || disabled || processing}
            label="Upload file"
            variant="outlined"
            onSelect={file => uploadFile(file)} />}
        {uploading && <LinearProgress
            variant="determinate"
            value={uploadProgress} />}
        <FormControlInput
            id="sync-operation-attachments-import-settings-sheet"
            label="Workbook sheet"
            loading={loading}
            disabled={disabled}
            value={syncOperation.fileSheet || ''}
            onChange={fileSheet => onChange({
                fileSheet: fileSheet
            })} />
        <FormControlInput
            id="sync-operation-attachments-import-settings-cell-offset"
            label="Starting cell offset"
            type="number"
            loading={loading}
            disabled={disabled}
            value={syncOperation.fileStartCell || ''}
            onChange={fileStartCell => onChange({
                fileStartCell: fileStartCell
            })} />
        {fileAlreadyExists && <FileAlreadyExistsDialog
            fileName={fileAlreadyExists.fileName}
            onUploadFile={options => {
                uploadFile(fileAlreadyExists.file, options);
                setFileAlreadyExists(undefined);
            }}
            onClose={() => setFileAlreadyExists(undefined)} />}
    </Stack>
}