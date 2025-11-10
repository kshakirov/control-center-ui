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

import ConverterView from '../../../views/syncModule/converter/Converter';

import useDocumentTitle from '../../hooks/useDocumentTitle';
import ConverterContext from './converterContext';

const PARENT = {
    title: 'Converters',
    url: '/converters'
};

export default function Converter() {
    const {
        id
    } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [converter, setConverter] = useState(() => ({
        id: id
    }));

    useEffect(() => {
        setLoading(true);

        axios.get(`/sync-module/converters/${id}`)
            .then(({
                data
            }) => {
                setConverter(data?.converter ? {
                    ...data.converter,
                    ...(data.fileValidations && {
                        fileValidations: data.fileValidations
                    })
                } : {
                    id: id
                });
            })
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }))
            .finally(() => setLoading(false));
    }, [id]);

    const save = useCallback((data, rawData) => {
        return axios.post('/sync-module/converters', data)
            .then(({
                data: responseData
            }) => {
                responseData?.converter && setConverter({
                    ...(rawData || {}),
                    ...responseData.converter
                });
                setMessageData({
                    severity: MESSAGE_SEVERITY.SUCCESS,
                    text: 'Successfully saved'
                });
            })
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }));
    }, []);

    const close = useCallback(() => navigate({
        pathname: '/converters'
    }), [navigate]);

    const uploadFile = useCallback((
        file,
        options = {},
        onProgress = () => { }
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

    const onValidateFile = useCallback(fileName => {
        return axios.post('/files/validate', {
            operationId: `file_validator_${converter.id}`,
            converterId: converter.id,
            fileName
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
    }, [converter.id]);

    const refreshFiles = useCallback(() => {
        return axios.get(`/files/operation/validated-files/file_validator_${converter.id}`)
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
    }, [converter.id]);

    const downloadFile = useCallback((
        fileName,
        onProgress = () => { }
    ) => {
        return axios.post('/files/download/operation-validation', {
            operationId: `file_validator_${converter.id}`,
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
    }, [converter.id]);

    const deleteFile = useCallback(fileName => {
        return axios.delete('/files/delete/operation-validation', {
            data: {
                operationId: `file_validator_${converter.id}`,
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
    }, [converter.id]);

    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle(() => `CN - ${converter.name || converter.id}`, [converter.name, converter.id]);

    return <ConverterContext.Provider value={{ onValidateFile }}>
        <ConverterView
            parent={PARENT}
            title={converter.name || converter.id}
            menu={MENU}
            loading={loading}
            converter={converter}
            onSave={save}
            onClose={close}
            onUploadFile={uploadFile}
            onRefreshFiles={refreshFiles}
            onDownloadFile={downloadFile}
            onDeleteFile={deleteFile} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </ConverterContext.Provider>;
};
