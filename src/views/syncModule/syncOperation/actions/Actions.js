import {
    useState,
    useCallback,
    useMemo
} from 'react';

import {
    Stack,
    Button
} from '@mui/material';

import RunFullApproveDialog from './RunFullApproveDialog';

import TABS from '../content/ContentTabs';

import dateUtils from '../../../common/utils/date';
import syncOperationUtils from '../utils/syncOperation';

const SAVE_MODE = {
    SAVE: 'save',
    SCHEDULE: 'schedule'
};

const getSaveActionColor = (
    saveMode = SAVE_MODE.SAVE,
    syncOperation = {}
) => {
    if (saveMode === SAVE_MODE.SCHEDULE && syncOperation.schedule.scheduled) {
        return 'error';
    }

    return 'primary';
};

const renderSaveActionText = (
    saveMode = SAVE_MODE.SAVE,
    syncOperation = {}
) => {
    if (saveMode === SAVE_MODE.SCHEDULE) {
        return syncOperation.schedule.scheduled ? 'Unschedule' : 'Schedule';
    }

    return 'Save';
};

export default function Actions({
    loading = false,
    syncOperation = {},
    selectedTabIdentifier,
    onValidation = () => {},
    processing = false,
    onProcessing = () => {},
    onSave,
    onRun,
    onClose
}) {
    const [fullRunRequireApprove, setFullRunRequireApprove] = useState(false);

    const saveMode = useMemo(
        () => selectedTabIdentifier === TABS.SCHEDULE.id && syncOperation.id ? SAVE_MODE.SCHEDULE : SAVE_MODE.SAVE,
        [selectedTabIdentifier, syncOperation]);

    const process = useCallback((
        callback,
        ...data
    ) => {
        if (!callback) {
            return;
        }

        onProcessing(true);

        const processResult = callback(...data);
        if (processResult instanceof Promise) {
            processResult
                .catch(() => {}) // Ignore errors
                .finally(() => onProcessing(false));
        } else {
            onProcessing(false);
        }
    }, [onProcessing]);

    const validate = useCallback(validateSchedule => {
        const validationResult = syncOperationUtils.validate(syncOperation, validateSchedule);
        onValidation(validationResult);

        return Object.keys(validationResult).length === 0;
    }, [syncOperation, onValidation]);

    const save = useCallback(() => {
        if (!validate(saveMode === SAVE_MODE.SCHEDULE)) {
            return;
        }

        const syncOperationForSave = syncOperationUtils.create(syncOperation);

        process(onSave, Object.assign(syncOperationForSave, {
            ...(saveMode === SAVE_MODE.SCHEDULE && {
                schedule: {
                    ...syncOperationForSave.schedule,
                    scheduled: !syncOperationForSave.schedule.scheduled
                }
            })
        }), syncOperation);
    }, [validate, process, syncOperation, onSave, saveMode]);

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
        {onSave && <Button
            variant="contained"
            color={getSaveActionColor(saveMode, syncOperation)}
            disabled={loading || processing}
            onClick={save}
        >{renderSaveActionText(saveMode, syncOperation)}</Button>}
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