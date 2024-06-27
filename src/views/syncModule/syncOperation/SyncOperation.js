import {
    useState,
    useEffect,
    useCallback,
    useMemo
} from 'react';

import {
    Button,
    Container,
    Stack,
    Tabs,
    Tab
} from '@mui/material';

import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import GridItem from '../../common/GridItem.js';

import Main from "./main/Main";
import Arguments from "./arguments/Arguments";
import Attachments from "./attachments/Attachments";
import Schedule from "./schedule/Schedule";

import pipeUtils from './utils/pipe';
import typeUtils from './utils/type';
import syncOperationUtils from './utils/syncOperation';

const shouldShowAttachments = (
    syncOperation = {},
    pipes = []
) => {
    if (syncOperation.type !== typeUtils.TYPES.OPERATION.id) {
        return false;
    }

    return pipeUtils.getOneById(pipes, syncOperation.pipeId)?.hasAttachments || false;
}

export default function SyncOperation({
    breadcrumbs = [],
    loading = false,
    syncOperation = {},
    pipes = [],
    entityTypes = [],
    schemas = [],
    filters = [],
    onSave,
    onRun,
    onClose
}) {
    const [tabIndex, setTabIndex] = useState(0);
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedSyncOperation, setUnsavedSyncOperation] = useState(() => syncOperationUtils.normalizeProperties(
        syncOperationUtils.createUnsaved(syncOperation), pipes, entityTypes, schemas, filters));
    const [validationState, setValidationState] = useState({});
    const [processing, setProcessing] = useState(false);

    const showAttachments = useMemo(
        () => shouldShowAttachments(unsavedSyncOperation, pipes), [unsavedSyncOperation, pipes]);

    useEffect(() => {
        setUnsavedSyncOperation(syncOperationUtils.normalizeProperties(
            syncOperationUtils.createUnsaved(syncOperation), pipes, entityTypes, schemas, filters));
    }, [syncOperation, pipes, entityTypes, schemas, filters]);

    useEffect(() => {
        setLocalLoading(loading);
    }, [loading]);

    const changeUnsavedSyncOperation = useCallback(changedProperties => {
        setUnsavedSyncOperation(unsavedSyncOperation => {
            const newSyncOperation = {
                ...unsavedSyncOperation,
                ...(changedProperties instanceof Function ? changedProperties(unsavedSyncOperation) : changedProperties)
            };
            
            return syncOperationUtils.normalizeProperties(newSyncOperation, pipes, entityTypes, schemas, filters, {});
        });
    }, [entityTypes, pipes, schemas, filters, setUnsavedSyncOperation]);

    const process = useCallback((
        callback,
        data
    ) => {
        if (!callback) {
            return;
        }

        setProcessing(true);

        const processResult = callback(data);
        if (processResult instanceof Promise) {
            processResult.finally(() => setProcessing(false));
        } else {
            setProcessing(false);
        }
    }, []);

    const validate = useCallback(() => {
        const validationResult = syncOperationUtils.validate(unsavedSyncOperation);
        setValidationState(validationResult);

        return Object.keys(validationResult).length === 0;
    }, [unsavedSyncOperation]);

    const save = useCallback(
        () => validate() && process(onSave, syncOperationUtils.create(unsavedSyncOperation)),
        [validate, process, unsavedSyncOperation, onSave]);

    // TODO
    const runSince = useCallback(
        () => validate() && process(onRun, Object.assign(syncOperationUtils.create(unsavedSyncOperation), {
            runSince: {

            }
        })),
        [validate, process, unsavedSyncOperation, onRun]);

    // TODO Ask with dialog
    const runFull = useCallback(
        () => validate() && process(onRun, syncOperationUtils.create(unsavedSyncOperation)),
        [validate, process, unsavedSyncOperation, onRun]);

    return <Container>
        <Stack spacing={2}>
            <GridItem>
                <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
            </GridItem>
            <GridItem>
                <Stack spacing={2}>
                    <Tabs value={tabIndex} onChange={(_event, newTabIndex) => setTabIndex(newTabIndex)}>
                        <Tab label="Main" />
                        <Tab label="Custom arguments" />
                        {showAttachments && <Tab label="Attachments" />}
                        <Tab label="Schedule" />
                    </Tabs>
                    {tabIndex === 0 && <Main
                        loading={localLoading}
                        disabled={processing}
                        syncOperation={unsavedSyncOperation}
                        pipes={pipes}
                        entityTypes={entityTypes}
                        schemas={schemas}
                        filters={filters}
                        validationState={validationState}
                        onChange={changeUnsavedSyncOperation} />}
                    {tabIndex === 1 && <Arguments
                        loading={localLoading}
                        disabled={processing}
                        syncOperation={unsavedSyncOperation}
                        onChange={changeUnsavedSyncOperation} />}
                    {(tabIndex === 2 && showAttachments) && <Attachments
                        loading={localLoading}
                        disabled={processing}
                        syncOperation={unsavedSyncOperation}
                        onChange={changeUnsavedSyncOperation} />}
                    {tabIndex === (showAttachments ? 3 : 2) && <Schedule
                        loading={localLoading}
                        disabled={processing}
                        syncOperation={unsavedSyncOperation}
                        onChange={changeUnsavedSyncOperation} />}
                    {onSave || onRun || onClose ? <Stack direction="row" spacing={2}>
                        {onSave && <Button variant="contained" disabled={localLoading || processing} onClick={save}>Save</Button>}
                        {onRun && <Button variant="outlined" color="success" disabled={localLoading || processing} onClick={runSince}>Run since</Button>}
                        {onRun && <Button variant="outlined" color="warning" disabled={localLoading || processing} onClick={runFull}>Run full</Button>}
                        {onClose && <Button variant="outlined" disabled={processing} onClick={() => onClose()}>Close</Button>}
                    </Stack> : <></>}
                </Stack>
            </GridItem>
        </Stack>
    </Container>;
}