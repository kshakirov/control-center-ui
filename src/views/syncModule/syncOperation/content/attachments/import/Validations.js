import {
    useState,
    useCallback
} from 'react';

import {
    Stack,
    Button
} from '@mui/material';

import ThumbUpOffAltIcon from '@mui/icons-material/ThumbUpOffAlt';

import Autocomplete from '../../../../../common/Autocomplete';

import ConverterValidations from '../../../../../common/syncModule/converter/validations/Validations';

export default function Validations({
    loading = false,
    disabled = false,
    syncOperation = {},
    fileValidators = [],
    onChange = () => {},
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

    const changeFileValidations = useCallback(changedProperties => onChange && onChange(syncOperation => ({
        fileValidations: changedProperties instanceof Function ? changedProperties(syncOperation.fileValidations || []) : changedProperties
    })), [onChange]);

    const validateFile = useCallback(() => {
        if (!onValidateFile) {
            return;
        }

        process(() => onValidateFile(syncOperation.fileName, syncOperation.uploadValidatorId))
            .then(fileValidation => changeFileValidations(fileValidations => ([
                ...fileValidations,
                fileValidation
            ])))
            .catch(() => {}); // Ignore errors
    }, [process, onValidateFile, syncOperation.fileName, syncOperation.uploadValidatorId, changeFileValidations]);

    const refreshFiles = useCallback(() => onRefreshFiles && onRefreshFiles('validated'), [onRefreshFiles]);
    const downloadFile = useCallback(fileName => onDownloadFile && onDownloadFile(fileName, 'validation'), [onDownloadFile]);
    const deleteFile = useCallback(fileName => onDeleteFile && onDeleteFile(fileName, 'validation'), [onDeleteFile]);

    return <Stack spacing={1}>
        <Stack direction="row" width="100%" useFlexGap spacing={1}>
            <Autocomplete
                label="Upload validator"
                clearable
                loading={loading}
                disabled={loading || disabled || processing}
                options={fileValidators}
                value={syncOperation.uploadValidatorId || null}
                onChange={uploadValidatorId => onChange({
                    uploadValidatorId: uploadValidatorId
                })} />
            <Button
                size="small"
                variant="outlined"
                startIcon={<ThumbUpOffAltIcon fontSize="inherit" />}
                disabled={loading || disabled || processing || !onValidateFile || !syncOperation.uploadValidatorId || !syncOperation.fileName}
                onClick={validateFile}>Validate</Button>
        </Stack>
        <ConverterValidations
            loading={loading}
            disabled={disabled || processing}
            fileValidations={syncOperation.fileValidations || []}
            onChange={changeFileValidations}
            onRefreshFiles={onRefreshFiles ? refreshFiles : undefined}
            onDownloadFile={onDownloadFile ? downloadFile : undefined}
            onDeleteFile={onDeleteFile ? deleteFile : undefined}  />
    </Stack>
}