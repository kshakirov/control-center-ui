import Main from './main/Main';
import TransformationSchemas from './transformationSchemas/TransformationSchemas';
import Operations from './operations/Operations';
import Arguments from './arguments/Arguments';
import Attachments from './attachments/Attachments';
import Schedule from './schedule/Schedule';

import pipeUtils from '../utils/pipe';
import typeUtils from '../utils/type';

const TABS = {
    MAIN: {
        id: 'main',
        title: 'Main',
        show: true,
        error: ({
            validationState = {}
        }) => !!validationState.type || !!validationState.name || !!validationState.pipeId || !!validationState.batchSize,
        render: ({
            loading = false,
            processing = false,
            syncOperation = {},
            pipes = [],
            entityTypes = [],
            attributes = [],
            filters = [],
            validationState = {},
            onChange = () => {},
            onRefreshLastRun
        }) => <Main
            loading={loading}
            disabled={processing}
            syncOperation={syncOperation}
            attributes={attributes}
            pipes={pipes}
            entityTypes={entityTypes}
            filters={filters}
            validationState={validationState}
            onChange={onChange}
            onRefreshLastRun={onRefreshLastRun} />
    },
    TRANSFORMATION_SCHEMAS: {
        id: 'transformation-schemas',
        title: 'Transformation schemas',
        show: ({
            syncOperation = {}
        }) => syncOperation.type === typeUtils.TYPES.OPERATION.id,
        error: ({
            validationState = {}
        }) => !!validationState.schemaIds,
        render: ({
            loading = false,
            processing = false,
            syncOperation = {},
            schemas = [],
            validationState = {},
            onChange = () => {}
        }) => <TransformationSchemas
            loading={loading}
            disabled={processing}
            syncOperation={syncOperation}
            transformationSchemas={schemas}
            validationState={validationState}
            onChange={onChange} />
    },
    OPERATIONS: {
        id: 'operations',
        title: 'Operations',
        show: ({
            syncOperation = {}
        }) => syncOperation.type === typeUtils.TYPES.OPERATIONS_LIST.id,
        render: ({
            loading = false,
            processing = false,
            syncOperation = {},
            operations = [],
            onChange = () => {}
        }) => <Operations
            loading={loading}
            disabled={processing}
            syncOperation={syncOperation}
            operations={operations}
            onChange={onChange} />
    },
    CUSTOM_ARGUMENTS: {
        id: 'custom-arguments',
        title: 'Custom arguments',
        show: true,
        render: ({
            loading = false,
            processing = false,
            syncOperation = {},
            onChange = () => {}
        }) => <Arguments
            loading={loading}
            disabled={processing}
            syncOperation={syncOperation}
            onChange={onChange} />
    },
    ATTACHMENTS: {
        id: 'attachments',
        title: 'Attachments',
        show: ({
            syncOperation = {},
            pipes = []
        }) => {
            if (syncOperation.type !== typeUtils.TYPES.OPERATION.id) {
                return false;
            }
        
            return pipeUtils.getOneById(pipes, syncOperation.pipeId)?.hasAttachments || false;
        },
        render: ({
            loading = false,
            processing = false,
            syncOperation = {},
            pipes = [],
            fileValidators = [],
            onChange = () => {},
            onUploadFile,
            onValidateFile,
            onRefreshFiles,
            onDownloadFile,
            onDeleteFile
        }) => <Attachments
            loading={loading}
            disabled={processing}
            syncOperation={syncOperation}
            pipes={pipes}
            fileValidators={fileValidators}
            onChange={onChange}
            onUploadFile={onUploadFile}
            onValidateFile={onValidateFile}
            onRefreshFiles={onRefreshFiles}
            onDownloadFile={onDownloadFile}
            onDeleteFile={onDeleteFile} />
    },
    SCHEDULE: {
        id: 'schedule',
        title: 'Schedule',
        show: true,
        error: ({
            validationState = {}
        }) => !!validationState.schedule,
        render: ({
            loading = false,
            processing = false,
            syncOperation = {},
            validationState = {},
            onChange = () => {}
        }) => <Schedule
            loading={loading}
            disabled={processing}
            syncOperation={syncOperation}
            validationState={validationState}
            onChange={onChange} />
    }
};

export default TABS;