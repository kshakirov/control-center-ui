import {
    useCallback
} from 'react';

import {
    Stack
} from '@mui/material';

import FileUploadField from '../../../../../common/fileUpload/FileUploadField';
import FormControlInput from '../../../../../common/FormControlInput';

export default function Settings({
    loading = false,
    disabled = false,
    syncOperation = {},
    onChange = () => {},
    onUploadFile,
    onDownloadFile
}) {
    const downloadFile = useCallback((
        fileName,
        onProgress = () => {}
    ) => onDownloadFile && onDownloadFile(fileName, 'attachment', onProgress), [onDownloadFile]);

    return <Stack spacing={1}>
        <FileUploadField
            loading={loading}
            disabled={disabled}
            fileName={syncOperation.fileName}
            onChange={fileName => onChange({
                fileName
            })}
            onUploadFile={onUploadFile}
            onDownloadFile={onDownloadFile ? downloadFile : undefined} />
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
    </Stack>
}