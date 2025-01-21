import {
    useState,
    useCallback
} from 'react';

import {
    Stack,
    Button
} from '@mui/material';

import ThumbUpOffAltIcon from '@mui/icons-material/ThumbUpOffAlt';

import FileUploadField from '../../../../common/fileUpload/FileUploadField';
import ConverterValidations from '../../../../common/syncModule/converter/validations/Validations';

export default function Validations({
    loading = false,
    disabled = false,
    converter = {},
    onChange = () => {},
    onUploadFile,
    onValidateFile,
    onRefreshFiles,
    onDownloadFile,
    onDeleteFile
}) {
    const [processing, setProcessing] = useState(false);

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

    const changeFileValidations = useCallback(changedProperties => onChange && onChange(converter => ({
        fileValidations: changedProperties instanceof Function ? changedProperties(converter.fileValidations || []) : changedProperties
    })), [onChange]);

    const validateFile = useCallback(() => {
        if (!onValidateFile) {
            return;
        }

        process(() => onValidateFile(converter.fileName))
            .then(fileValidation => changeFileValidations(fileValidations => ([
                ...(fileValidations || []),
                fileValidation
            ])))
            .catch(() => {}); // Ignore errors
    }, [process, onValidateFile, converter.fileName, changeFileValidations]);

    return <Stack spacing={1}>
        <FileUploadField
            loading={loading}
            disabled={disabled}
            fileName={converter.fileName}
            onChange={fileName => onChange({
                fileName
            })}
            onUploadFile={onUploadFile}
            onDownloadFile={onDownloadFile} />
        <Button
            size="small"
            variant="outlined"
            startIcon={<ThumbUpOffAltIcon fontSize="inherit" />}
            disabled={loading || disabled || processing || !onValidateFile || !converter.fileName}
            onClick={validateFile}>Validate</Button>
        <ConverterValidations
            loading={loading}
            disabled={disabled || processing}
            fileValidations={converter.fileValidations || []}
            onChange={changeFileValidations}
            onRefreshFiles={onRefreshFiles}
            onDownloadFile={onDownloadFile}
            onDeleteFile={onDeleteFile}  />
    </Stack>
}