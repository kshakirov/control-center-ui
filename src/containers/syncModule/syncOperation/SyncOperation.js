import {
    useState,
    useEffect,
    useCallback
} from 'react';

import {
    useParams,
    useNavigate
} from 'react-router-dom';

import axios from 'axios';

import {
    SYNC as MENU
} from '../../../navigation/menus';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

import SyncOperationView from '../../../views/syncModule/syncOperation/SyncOperation';

import useDocumentTitle from '../../hooks/useDocumentTitle';
import SyncOperationContext from './syncOperationContext';

const PARENT = {
    title: 'Sync operations',
    url: '/sync-operations'
};

const getSaveUrl = (data, rawData) => {
    if (data.schedule?.scheduled !== rawData.schedule?.scheduled) {
        return data.schedule.scheduled ? `/operations/${data.id}/schedule` : `/operations/${data.id}/unschedule`;
    }

    return `/operations/${data.id}`;
};

export default function SyncOperation() {
    const {
        id
    } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [syncOperation, setSyncOperation] = useState(() => ({
        id: id
    }));
    const [pipes, setPipes] = useState([]);
    const [entityTypes, setEntityTypes] = useState([]);
    const [attributes, setAttributes] = useState([]);
    const [schemas, setSchemas] = useState([]);
    const [filters, setFilters] = useState([]);
    const [operations, setOperations] = useState([]);
    const [fileValidators, setFileValidators] = useState([]);
    
    useEffect(() => {
        setLoading(true);

        axios.get(`/operations/${id}`)
            .then(({
                data
            }) => {
                setSyncOperation(data?.operation ? {
                    ...data.operation,
                    ...(data.operationExportedFiles && {
                        files: data.operationExportedFiles
                    }),
                    ...(data.fileValidations && {
                        fileValidations: data.fileValidations
                    })
                } : {
                    id: id
                });
                setPipes(data?.pipes || []);
                setEntityTypes(data?.entityTypes || []);
                setAttributes(data?.attributes || []);
                setSchemas(data?.schemas || []);
                setFilters(data?.filters || []);
                setOperations(data?.operations || []);
                setFileValidators(data?.fileValidators || []);
            })
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setLoading(false));
    }, [id]);

    const save = useCallback((data, rawData) => {
        return axios.put(getSaveUrl(data, rawData), data)
            .then(({
                data: responseData
            }) => {
                responseData?.operation && setSyncOperation({
                    ...(rawData || {}),
                    ...responseData.operation
                });
                setMessageData({
                    severity: MESSAGE_SEVERITY.SUCCESS,
                    text: 'Successfully saved'
                });
            })
            .catch(error => {
                setMessageData({
                    severity: MESSAGE_SEVERITY.ERROR,
                    text: error.response?.data?.error || error.message
                });
                throw error;
            });
    }, []);

    const copy = useCallback(data => {
        return axios.post('/operations/new', data)
            .then(({
                data: responseData
            }) => navigate({
                pathname: `/sync-operations/${responseData?.operation?.id || ''}`
            }))
            .catch(error => {
                setMessageData({
                    severity: MESSAGE_SEVERITY.ERROR,
                    text: error.response?.data?.error || error.message
                });
                throw error;
            });
    }, [navigate]);

    const run = useCallback(data => {
        const url = data.hasOwnProperty('incremental') || data.hasOwnProperty('runSince') ? `/operations/${data.id}/run/incremental` : `/operations/${data.id}/run/full`;

        return axios.post(url, data)
            .then(({
                data
            }) => setMessageData({
                severity: MESSAGE_SEVERITY.INFO,
                text: data?.message || 'Success'
            }))
            .catch(error => {
                setMessageData({
                    severity: MESSAGE_SEVERITY.ERROR,
                    text: error.response?.data?.error || error.message
                });
                throw error;
            });
    }, []);

    const refreshLastRun = useCallback(() => {
        return axios.get(`/operations/${syncOperation.id}/last-run`)
            .then(({
                data
            }) => data || 0)
            .catch(error => {
                setMessageData({
                    severity: MESSAGE_SEVERITY.ERROR,
                    text: error.response?.data?.error || error.message
                });
                throw error;
            });
    }, [syncOperation.id]);

    const close = useCallback(() => navigate({
        pathname: '/sync-operations'
    }), [navigate]);

    const uploadFile = useCallback((
        file,
        options = {},
        onProgress = () => {}
    ) => {
        return axios.postForm('/files/upload/operation-attachment', {
            ...options,
            file: file
        }, {
            onUploadProgress: progressEvent => onProgress && onProgress(progressEvent.progress)
        })
            .then(({
                data
            }) => data?.fileName)
            .catch(error => {
                if (error.response?.status !== 409) {
                    setMessageData({
                        severity: MESSAGE_SEVERITY.ERROR,
                        text: error.response?.data?.error || error.message
                    });
                }

                throw error;
            });
    }, []);
    
    const onValidateFile = useCallback((
        fileName,
        converterId = -1
    ) => {
        return axios.post('/files/validate', {
            operationId: syncOperation.id,
            fileName,
            converterId
        })
            .then(({
                data
            }) => data)
            .catch(error => {
                setMessageData({
                    severity: MESSAGE_SEVERITY.ERROR,
                    text: error.response?.data?.error || error.message
                });
                throw error;
            });
    }, [syncOperation.id]);

    const refreshFiles = useCallback((
        type = 'exported'
    ) => {
        return axios.get(`/files/operation/${type}-files/${syncOperation.id}`)
            .then(({
                data
            }) => data?.files || [])
            .catch(error => {
                setMessageData({
                    severity: MESSAGE_SEVERITY.ERROR,
                    text: error.response?.data?.error || error.message
                });
                throw error;
            });
    }, [syncOperation.id]);

    const downloadFile = useCallback((
        fileName, 
        type = 'attachment',
        onProgress = () => {}
    ) => {
        return axios.post(`/files/download/operation-${type}`, {
            operationId: syncOperation.id,
            fileName: fileName
        }, {
            responseType: 'blob',
            onDownloadProgress: progressEvent => onProgress && onProgress(progressEvent.progress)
        })
            .then(({
                data
            }) => ({
                data: data,
                fileName: fileName
            }))
            .catch(error => {
                setMessageData({
                    severity: MESSAGE_SEVERITY.ERROR,
                    text: error.response?.data?.error || error.message
                });
                throw error;
            });
    }, [syncOperation.id]);

    const deleteFile = useCallback((
        fileName, 
        type = 'attachment'
    ) => {
        return axios.delete(`/files/delete/operation-${type}`, {
            data: {
                operationId: syncOperation.id,
                fileName: fileName
            }
        })
            .catch(error => {
                setMessageData({
                    severity: MESSAGE_SEVERITY.ERROR,
                    text: error.response?.data?.error || error.message
                });
                throw error;
            });
    }, [syncOperation.id]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);
    useDocumentTitle(() => `OP - ${syncOperation.name || syncOperation.id}`, [syncOperation.name, syncOperation.id]);
    return <SyncOperationContext.Provider value = {{onValidateFile}}>
        <SyncOperationView
            parent={PARENT}
            title={syncOperation.name || syncOperation.id}
            menu={MENU}
            loading={loading}
            syncOperation={syncOperation}
            pipes={pipes}
            entityTypes={entityTypes}
            attributes={attributes}
            schemas={schemas}
            filters={filters}
            operations={operations}
            fileValidators={fileValidators}
            onSave={save}
            onCopy={copy}
            onRun={run}
            onRefreshLastRun={refreshLastRun}
            onClose={close}
            onUploadFile={uploadFile}
            onValidateFile={onValidateFile}
            onRefreshFiles={refreshFiles}
            onDownloadFile={downloadFile}
            onDeleteFile={deleteFile} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </SyncOperationContext.Provider>;
};
