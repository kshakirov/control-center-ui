import {
    useState,
    useCallback
} from 'react';

import JsFileDownloader from 'js-file-downloader';

import {
    Stack,
    IconButton,
    Typography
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
    const [uploading, setUploading] = useState(false);
    const [downloading, setDownloading] = useState(false);
    const [fileAlreadyExists, setFileAlreadyExists] = useState(undefined);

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

        const uploadResult = onUploadFile(file, options);
        if (uploadResult instanceof Promise) {
            uploadResult
                .then(fileName => onChange({
                    fileName: fileName
                }))
                .catch(error => {
                    if (error.response?.status === 409) {
                        setFileAlreadyExists({
                            file: file,
                            fileName: error.response.data?.fileName || file.name
                        });
                    }
                })
                .finally(() => setUploading(false));
        } else {
            onChange({
                fileName: uploadResult
            });
            setUploading(false);
        }
    }, [onChange, onUploadFile]);

    const downloadFile = useCallback(fileName => {
        if (!onDownloadFile) {
            return;
        }

        setDownloading(true);

        const downloadResult = onDownloadFile(fileName);
        if (downloadResult instanceof Promise) {
            downloadResult
                .then(({
                    data,
                    fileName
                }) => new JsFileDownloader({
                    url: window.URL.createObjectURL(data),
                    filename: fileName
                }))
                .finally(() => setDownloading(false));
        } else {
            new JsFileDownloader({
                url: downloadResult
            });
            setDownloading(false);
        }
    }, [onDownloadFile]);

    return <Stack spacing={1}>
        {syncOperation.fileName && <Stack direction="row" alignItems="center">
            <Typography noWrap flex={1}>{syncOperation.fileName}</Typography>
            <IconButton
                disabled={loading || disabled || uploading || downloading}
                onClick={() => downloadFile(syncOperation.fileName)}
            >
                <DownloadIcon />
            </IconButton>
        </Stack>}
        {onUploadFile && <FileUploadButton
            disabled={loading || disabled || uploading || downloading}
            label="Upload file"
            variant="outlined"
            onSelect={file => uploadFile(file)} />}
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