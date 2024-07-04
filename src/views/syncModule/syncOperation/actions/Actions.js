import {
    useState,
    useCallback
} from 'react';

import {
    Stack,
    Button
} from '@mui/material';

import RunFullApproveDialog from './RunFullApproveDialog';

import dateUtils from '../../../common/utils/date';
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
    const [fullRunRequireApprove, setFullRunRequireApprove] = useState(false);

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
            processResult
                .catch(() => {}) // Ignore errors
                .finally(() => onProcessing(false));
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

    const runSince = useCallback(
        () => validate() && process(onRun, Object.assign(syncOperationUtils.create(syncOperation), {
            runSince: dateUtils.valueOf(syncOperation.runSince?.date),
        })),
        [validate, process, syncOperation, onRun]);

    const runFull = useCallback(() => validate() && setFullRunRequireApprove(true), [validate]);
    
    const runFullApprove = useCallback(() => {
        setFullRunRequireApprove(false);
        process(onRun, syncOperationUtils.create(syncOperation));
    }, [process, syncOperation, onRun]);

    return onSave || onRun || onClose ? <Stack direction="row" spacing={2}>
        {onSave && <Button variant="contained" disabled={loading || processing} onClick={save}>Save</Button>}
        {onRun && <>
            <Button variant="outlined" color="success" disabled={loading || processing} onClick={runSince}>Run since</Button>
            <Button variant="outlined" color="warning" disabled={loading || processing} onClick={runFull}>Run full</Button>
            {fullRunRequireApprove && <RunFullApproveDialog
                onRun={runFullApprove}
                onClose={() => setFullRunRequireApprove(false)} />}
        </>}
        {onClose && <Button variant="outlined" disabled={processing} onClick={() => onClose()}>Close</Button>}
    </Stack> : <></>;
}