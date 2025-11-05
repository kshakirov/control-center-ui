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
import SyncOperationContext from '../../../../../../containers/syncModule/syncOperation/syncOperationContext';
import LinearProgress from '@mui/material/LinearProgress';
import { useContext } from 'react';
export default function Validations({
    loading = false,
    disabled = false,
    syncOperation = {},
    fileValidators = [],
    onChange = () => { },
  //  onValidateFile,
    onRefreshFiles,
    onDownloadFile,
    onDeleteFile
}) {
    const [processing, setProcessing] = useState(false);
const {onValidateFile} = useContext(SyncOperationContext);     
    const process = useCallback((
        execute = () => { }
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
            .catch(() => { }); // Ignore errors
    }, [process, onValidateFile, syncOperation.fileName, syncOperation.uploadValidatorId, changeFileValidations]);

    const refreshFiles = useCallback(() => onRefreshFiles && onRefreshFiles('validated'), [onRefreshFiles]);
    const downloadFile = useCallback(fileName => onDownloadFile && onDownloadFile(fileName, 'validation'), [onDownloadFile]);
    const deleteFile = useCallback(fileName => onDeleteFile && onDeleteFile(fileName, 'validation'), [onDeleteFile]);

    return <Stack spacing={1}>
        <Stack direction="row" width="100%" useFlexGap spacing={1}>
            <Autocomplete
                label="Upload validator Tell me"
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
        { processing && <Stack sx={{ width: '100%', color: 'grey.500' }} spacing={2}>
            <LinearProgress color="secondary" />
        </Stack>}
        <ConverterValidations
            loading={loading}
            disabled={disabled || processing}
            fileValidations={syncOperation.fileValidations || []}
            onChange={changeFileValidations}
            onRefreshFiles={onRefreshFiles ? refreshFiles : undefined}
            onDownloadFile={onDownloadFile ? downloadFile : undefined}
            onDeleteFile={onDeleteFile ? deleteFile : undefined} />
    </Stack>
}