import Main from './main/Main';
import TransformationSchemas from './transformationSchemas/TransformationSchemas';
import Operations from './operations/Operations';
import OperationsEdit from './operations/OperationsEdit';
import OperationsView from './operations/OperationsView';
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
        render: ({
            loading = false,
            processing = false,
            syncOperation = {},
            schemas = [],
            onChange = () => {}
        }) => <TransformationSchemas
            loading={loading}
            disabled={processing}
            syncOperation={syncOperation}
            transformationSchemas={schemas}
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
    OPERATIONS_EDIT: {
        id: 'operations-edit',
        title: 'Operations (Edit)',
        show: ({
            syncOperation = {}
        }) => syncOperation.type === typeUtils.TYPES.OPERATIONS_LIST.id,
        render: ({
            loading = false,
            processing = false,
            syncOperation = {},
            operations = [],
            onChange = () => {}
        }) => <OperationsEdit
            loading={loading}
            disabled={processing}
            syncOperation={syncOperation}
            operations={operations}
            onChange={onChange} />
    },
    OPERATIONS_VIEW: {
        id: 'operations-view',
        title: 'Operations (View)',
        show: ({
            syncOperation = {}
        }) => syncOperation.type === typeUtils.TYPES.OPERATIONS_LIST.id,
        render: ({
            loading = false,
            syncOperation = {},
            operations = []
        }) => <OperationsView
            loading={loading}
            syncOperation={syncOperation}
            operations={operations} />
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
            onChange = () => {},
            onRefreshFiles,
            onUploadFile,
            onDownloadFile,
            onDeleteFile
        }) => <Attachments
            loading={loading}
            disabled={processing}
            syncOperation={syncOperation}
            pipes={pipes}
            onChange={onChange}
            onRefreshFiles={onRefreshFiles}
            onUploadFile={onUploadFile}
            onDownloadFile={onDownloadFile}
            onDeleteFile={onDeleteFile} />
    },
    SCHEDULE: {
        id: 'schedule',
        title: 'Schedule',
        show: true,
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