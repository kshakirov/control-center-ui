import {
    useCallback
} from 'react';

import {
    Stack,
    Button
} from '@mui/material';

import syncOperationUtils from '../utils/syncOperation';

export default function Actions({
    loading = false,
    syncOperation = {},
    onValidation = () => {},
    processing = false,
    onProcessing = () => {},
    onSave,
    onRun,
    onClose
}) {
    const process = useCallback((
        callback,
        data
    ) => {
        if (!callback) {
            return;
        }

        onProcessing(true);

        const processResult = callback(data);
        if (processResult instanceof Promise) {
            processResult.finally(() => onProcessing(false));
        } else {
            onProcessing(false);
        }
    }, [onProcessing]);

    const validate = useCallback(() => {
        const validationResult = syncOperationUtils.validate(syncOperation);
        onValidation(validationResult);

        return Object.keys(validationResult).length === 0;
    }, [syncOperation, onValidation]);

    const save = useCallback(
        () => validate() && process(onSave, syncOperationUtils.create(syncOperation)),
        [validate, process, syncOperation, onSave]);

    // TODO
    const runSince = useCallback(
        () => validate() && process(onRun, Object.assign(syncOperationUtils.create(syncOperation), {
            runSince: {

            }
        })),
        [validate, process, syncOperation, onRun]);

    // TODO Ask with dialog
    const runFull = useCallback(
        () => validate() && process(onRun, syncOperationUtils.create(syncOperation)),
        [validate, process, syncOperation, onRun]);

    return onSave || onRun || onClose ? <Stack direction="row" spacing={2}>
        {onSave && <Button variant="contained" disabled={loading || processing} onClick={save}>Save</Button>}
        {onRun && <Button variant="outlined" color="success" disabled={loading || processing} onClick={runSince}>Run since</Button>}
        {onRun && <Button variant="outlined" color="warning" disabled={loading || processing} onClick={runFull}>Run full</Button>}
        {onClose && <Button variant="outlined" disabled={processing} onClick={() => onClose()}>Close</Button>}
    </Stack> : <></>;
}