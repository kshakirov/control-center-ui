import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    Container,
    Stack
} from '@mui/material';

import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import GridItem from '../../common/GridItem.js';

import Content from './content/Content'
import Actions from './actions/Actions';

import syncOperationUtils from './utils/syncOperation';

export default function SyncOperation({
    breadcrumbs = [],
    loading = false,
    syncOperation = {},
    pipes = [],
    entityTypes = [],
    attributes = [],
    schemas = [],
    filters = [],
    operations = [],
    onSave,
    onRun,
    onRefreshLastRun,
    onClose,
    onRefreshFiles,
    onUploadFile,
    onDownloadFile,
    onDeleteFile
}) {
    const [localLoading, setLocalLoading] = useState(loading);
    const [unsavedSyncOperation, setUnsavedSyncOperation] = useState(() => syncOperationUtils.normalizeProperties(
        syncOperationUtils.createUnsaved(syncOperation), pipes, entityTypes, schemas, filters));
    const [validationState, setValidationState] = useState({});
    const [processing, setProcessing] = useState(false);
    const [selectedTabIdentifier, setSelectedTabIdentifier] = useState(undefined);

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
            
            return syncOperationUtils.normalizeProperties(newSyncOperation, pipes, entityTypes, schemas, filters);
        });
    }, [entityTypes, pipes, schemas, filters, setUnsavedSyncOperation]);

    return <Container>
        <Stack spacing={2}>
            <GridItem>
                <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
            </GridItem>
            <GridItem>
                <Stack spacing={2}>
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
                        validationState={validationState}
                        selectedTabIdentifier={selectedTabIdentifier}
                        onSelectedTabIdentifier={setSelectedTabIdentifier}
                        onChange={changeUnsavedSyncOperation}
                        onRefreshLastRun={onRefreshLastRun}
                        onRefreshFiles={onRefreshFiles}
                        onUploadFile={onUploadFile}
                        onDownloadFile={onDownloadFile}
                        onDeleteFile={onDeleteFile} />
                    <Actions
                        loading={localLoading}
                        syncOperation={unsavedSyncOperation}
                        selectedTabIdentifier={selectedTabIdentifier}
                        onValidation={setValidationState}
                        processing={processing}
                        onProcessing={setProcessing}
                        onSave={onSave}
                        onRun={onRun}
                        onClose={onClose} />
                </Stack>
            </GridItem>
        </Stack>
    </Container>;
}