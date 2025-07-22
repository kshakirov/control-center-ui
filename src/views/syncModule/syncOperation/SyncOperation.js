import { useCallback, useEffect, useMemo, useState } from 'react';

import SingleElementContainer from '../../container/SingleElement';

import Content from './content/Content';
import ValidationStateDialog from './validation/ValidationStateDialog';
import ConfirmDialog from './actions/ConfirmDialog';

import TABS from './content/ContentTabs';

import dateUtils from '../../common/utils/date';
import syncOperationUtils from './utils/syncOperation';
import typeUtils from './utils/type';
import sinceUtils from './utils/since';

const DEFAULT_TAB = Object.values(TABS)[0];

const DEFAULT_OBJECT = {};
const DEFAULT_ARRAY = [];

const SAVE_MODE = {
    SAVE: 'save',
    SCHEDULE: 'schedule'
};

const getSaveColor = (
    saveMode = SAVE_MODE.SAVE,
    syncOperation = {}
) => {
    if (saveMode === SAVE_MODE.SCHEDULE && syncOperation.schedule.scheduled) {
        return 'error';
    }

    return 'primary';
};

const getSaveText = (
    saveMode = SAVE_MODE.SAVE,
    syncOperation = {}
) => {
    if (saveMode === SAVE_MODE.SCHEDULE) {
        return syncOperation.schedule.scheduled ? 'Unschedule' : 'Schedule';
    }

    return 'Save';
};

export default function SyncOperation({
    parent,
    title = 'Operation',
    menu,
    loading = false,
    autofillSlug = false,
    syncOperation = DEFAULT_OBJECT,
    pipes = DEFAULT_ARRAY,
    entityTypes = DEFAULT_ARRAY,
    attributes = DEFAULT_ARRAY,
    schemas = DEFAULT_ARRAY,
    filters = DEFAULT_ARRAY,
    operations = DEFAULT_ARRAY,
    fileValidators = DEFAULT_ARRAY,
    onSave,
    onCopy,
    onRun,
    onRefreshLastRun,
    onClose,
    onUploadFile,
    onValidateFile,
    onRefreshFiles,
    onDownloadFile,
    onDeleteFile
}) {
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedSyncOperation, setUnsavedSyncOperation] = useState(() => syncOperationUtils.normalizeProperties(
        syncOperationUtils.createUnsaved(syncOperation, autofillSlug), pipes, entityTypes, schemas, filters, fileValidators));
    const [validationState, setValidationState] = useState({});
    const [validationStateDialogIsOpen, setValidationStateDialogIsOpen] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [selectedTabIdentifier, setSelectedTabIdentifier] = useState(DEFAULT_TAB.id);
    const [fullRunConfirmDialogIsOpen, setFullRunConfirmDialogIsOpen] = useState(false);
    const [runSinceConfirmDialogIsOpen, setRunSinceConfirmDialogIsOpen] = useState(false);

    const saveMode = useMemo(
        () => selectedTabIdentifier === TABS.SCHEDULE.id && unsavedSyncOperation.id ? SAVE_MODE.SCHEDULE : SAVE_MODE.SAVE,
        [selectedTabIdentifier, unsavedSyncOperation]);

    const runSinceMessage = useMemo(() => {
        if (unsavedSyncOperation.runSince?.typeId === sinceUtils.TYPES.LAST_RUN.id) {
            if (unsavedSyncOperation.type === typeUtils.TYPES.OPERATIONS_LIST.id) {
                return 'The date of the last run will be used for each operation';
            }

            return <>
                <span>The date of the last run will be used for the operation. Minimum guarantee time - </span>
                <b>{dateUtils.formatDateTime(unsavedSyncOperation.runSince?.date)}</b>
                <span>. To check the latest last run date, use the refresh button in the right corner of the </span>
                <b>Run since</b>
                <span> field</span>
            </>;
        }

        return <>
            <span>Run since </span>
            <b>{dateUtils.formatDateTime(unsavedSyncOperation.runSince?.date)}</b>
        </>;
    }, [unsavedSyncOperation.runSince, unsavedSyncOperation.type]);

    const changeUnsavedSyncOperation = useCallback(changedProperties => {
        setUnsavedSyncOperation(unsavedSyncOperation => {
            const newSyncOperation = {
                ...unsavedSyncOperation,
                ...(changedProperties instanceof Function ? changedProperties(unsavedSyncOperation) : changedProperties)
            };

            return syncOperationUtils.normalizeProperties(newSyncOperation, pipes, entityTypes, schemas, filters, fileValidators, {
                nameChanged: unsavedSyncOperation.name !== newSyncOperation.name
            });
        });
    }, [entityTypes, pipes, schemas, filters, fileValidators, setUnsavedSyncOperation]);

    const process = useCallback((
        callback,
        ...data
    ) => {
        if (!callback) {
            return;
        }

        setProcessing(true);

        const processResult = callback(...data);
        if (processResult instanceof Promise) {
            processResult
                .catch(() => {}) // Ignore errors
                .finally(() => setProcessing(false));
        } else {
            setProcessing(false);
        }
    }, []);

    const validate = useCallback((
        validateSchedule = false
    ) => {
        const validationResult = syncOperationUtils.validate(unsavedSyncOperation, validateSchedule);
        setValidationState(validationResult);

        const valid = Object.keys(validationResult).length === 0;
        setValidationStateDialogIsOpen(!valid);

        return valid;
    }, [unsavedSyncOperation]);

    const save = useCallback(() => {
        if (!validate(saveMode === SAVE_MODE.SCHEDULE)) {
            return;
        }

        const syncOperationForSave = syncOperationUtils.create(unsavedSyncOperation);

        process(onSave, Object.assign(syncOperationForSave, {
            ...(saveMode === SAVE_MODE.SCHEDULE && {
                schedule: {
                    ...syncOperationForSave.schedule,
                    scheduled: !syncOperationForSave.schedule.scheduled
                }
            })
        }), unsavedSyncOperation);
    }, [validate, process, unsavedSyncOperation, onSave, saveMode]);

    const copy = useCallback(() => {
        if (!validate()) {
            return;
        }

        process(onCopy, syncOperationUtils.createCopy(syncOperationUtils.create(unsavedSyncOperation)));
    }, [validate, process, unsavedSyncOperation, onCopy]);

    const onRunSincePressed = useCallback(() => validate() && setRunSinceConfirmDialogIsOpen(true), [validate]);

    const runSince = useCallback(() => {
        setRunSinceConfirmDialogIsOpen(false);
        process(onRun, syncOperationUtils.createForRun(unsavedSyncOperation, false));
    }, [process, unsavedSyncOperation, onRun]);

    const onRunFullPressed = useCallback(() => validate() && setFullRunConfirmDialogIsOpen(true), [validate]);

    const runFull = useCallback(() => {
        setFullRunConfirmDialogIsOpen(false);
        process(onRun, syncOperationUtils.createForRun(unsavedSyncOperation, true));
    }, [process, unsavedSyncOperation, onRun]);

    useEffect(() => {
        setUnsavedSyncOperation(unsavedSyncOperation => syncOperationUtils.normalizeProperties(
            syncOperationUtils.createUnsaved(syncOperation, unsavedSyncOperation.autofillSlug), pipes, entityTypes, schemas, filters, fileValidators));
    }, [syncOperation, pipes, entityTypes, schemas, filters, fileValidators]);

    useEffect(() => {
        setLocalLoading(loading);
    }, [loading]);

    const containerSlots = useMemo(() => {
        const middleActions = [];

        if (selectedTabIdentifier === TABS.MAIN.id) {
            if (onCopy) {
                middleActions.push({
                    key: 'copy',
                    color: 'warning',
                    disabled: loading || processing,
                    text: 'Copy',
                    onAction: copy
                });
            }

            if (onRun) {
                middleActions.push({
                    key: 'run-since',
                    color: 'success',
                    disabled: loading || processing,
                    text: 'Run since',
                    onAction: onRunSincePressed
                }, {
                    key: 'run-full',
                    color: 'secondary',
                    disabled: loading || processing,
                    text: 'Run full',
                    onAction: onRunFullPressed
                });
            }
        }

        return {
            actions: {
                middle: middleActions
            }
        };
    }, [selectedTabIdentifier, onCopy, onRun, loading, processing, copy, onRunSincePressed, onRunFullPressed]);

    return <>
        <SingleElementContainer
            maxWidth="xl"
            parent={parent}
            title={title}
            menu={menu}
            paper
            loading={localLoading}
            disabled={processing}
            saveColor={getSaveColor(saveMode, unsavedSyncOperation)}
            saveText={getSaveText(saveMode, unsavedSyncOperation)}
            onSave={selectedTabIdentifier === TABS.MAIN.id || selectedTabIdentifier === TABS.SCHEDULE.id ? save : undefined}
            onClose={selectedTabIdentifier === TABS.MAIN.id ? onClose : undefined}
            slots={containerSlots}
        >
            <Content
                loading={localLoading}
                processing={processing}
                syncOperation={unsavedSyncOperation}
                pipes={pipes}
                entityTypes={entityTypes}
                attributes={attributes}
                schemas={schemas}
                filters={filters}
                operations={operations}
                fileValidators={fileValidators}
                validationState={validationState}
                selectedTabIdentifier={selectedTabIdentifier}
                onSelectedTabIdentifier={setSelectedTabIdentifier}
                onChange={changeUnsavedSyncOperation}
                onRefreshLastRun={onRefreshLastRun}
                onUploadFile={onUploadFile}
                onValidateFile={onValidateFile}
                onRefreshFiles={onRefreshFiles}
                onDownloadFile={onDownloadFile}
                onDeleteFile={onDeleteFile} />
        </SingleElementContainer>
        <ValidationStateDialog
            open={validationStateDialogIsOpen}
            state={validationState}
            onClose={() => setValidationStateDialogIsOpen(false)} />
        <ConfirmDialog
            open={fullRunConfirmDialogIsOpen}
            title="Run full operation?"
            description="Operation will synchronize all the entities, which can be time consuming"
            onConfirm={runFull}
            onClose={() => setFullRunConfirmDialogIsOpen(false)} />
        <ConfirmDialog
            open={runSinceConfirmDialogIsOpen}
            title="Run operation using 'Run since'?"
            description={runSinceMessage}
            onConfirm={runSince}
            onClose={() => setRunSinceConfirmDialogIsOpen(false)} />
    </>;
}