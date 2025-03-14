import {
    useState,
    useEffect,
    useMemo,
    useCallback
} from 'react';

import {
    useParams,
    useNavigate
} from 'react-router-dom';

import axios from 'axios';

import {
    Alert,
    Snackbar
} from '@mui/material';

import {
    ENTITY as MENU
} from '../../../navigation/menus';

import EntityDetailsView from '../../../views/entity/details/EntityDetails';

import catalogUtils from '../catalog/utils/catalog';
import detailsUtils from './utils/details';

export default function EntityDetails() {
    const {
        entityTypeId,
        id
    } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(undefined);
    const [entity, setEntity] = useState(() => ({
        id: id
    }));
    const [attributeSets, setAttributeSets] = useState([]);

    const currentAttributeSetId = useMemo(
        () => attributeSets.find(attributeSet => attributeSet.selected)?.id, [attributeSets]);

    const loadData = useCallback((entityTypeId, id, attributeSetId) => {
        const baseUrl = `/entity/entity-type/${entityTypeId}/entities/${id}`;

        setLoading(true);
        axios.get(attributeSetId ? `${baseUrl}?attributeSetId=${attributeSetId}` : baseUrl)
            .then(({
                data
            }) => {
                setEntity(data?.entity || {
                    id: id
                });
                setAttributeSets(data?.attributeSets || []);
            })
            .catch(e => {
                setError(e.response?.data?.error || e.message);
                setEntity({
                    id: id
                });
                setAttributeSets([]);
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        loadData(entityTypeId, id);
    }, [loadData, entityTypeId, id]);

    const parent = useMemo(() => ({
        title: 'Entities',
        url: entityTypeId >= 0 ? `/entities?entityTypeId=${entityTypeId}` : '/entities'
    }), [entityTypeId]);

    const changeCurrentAttributeSetId = useCallback(
        attributeSetId => loadData(entityTypeId, id, attributeSetId), [loadData, entityTypeId, id]);

    const loadAudits = useCallback(request => {
        return axios.post(`/entity/entities/${id}/audits`, request)
            .then(({
                data
            }) => data)
            .catch(error => {
                setError(error.response?.data?.error || error.message);
                throw error;
            });
    }, [id]);

    const loadEntities = useCallback((...args) => catalogUtils.loadData(...args)
        .catch(error => {
            setError(error.response?.data?.error || error.message);
            throw error;
        }), []);

    const downloadFile = useCallback((
        url = ''
    ) => {
        return axios.get(url, {
            responseType: 'blob'
        })
            .then(response => {
                let fileName = 'download';

                const contentDisposition = response.headers.get('content-disposition');
                if (contentDisposition && contentDisposition.indexOf('attachment') !== -1) {
                    const matches = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/.exec(contentDisposition);
                    if (matches != null && matches[1]) {
                        fileName = matches[1].replace(/['"]/g, '');
                    }
                }

                return {
                    data: response.data,
                    fileName: fileName
                };
            })
            .catch(error => {
                setError(error.response?.data?.error || error.message);
                throw error;
            });
    }, []);

    const save = useCallback(changedAttributes => {
        const reloadParameters = {
            attributeSetId: currentAttributeSetId,
            attributesToReload: Object.keys(changedAttributes)
        };
   
        return axios.put(`/entity/entity-type/${entityTypeId}/entities/${id}`, {
            attributes: changedAttributes,
            reloadParameters
        })
            .then(({
                data: responseData
            }) => {
                setEntity(entity => detailsUtils.prepareEntityAfterSave(entity, changedAttributes, responseData.dataToReload || {}));
                setSuccess(true);
            })
            .catch(e => setError(e.response?.data?.error || e.message));
    }, [entityTypeId, id, currentAttributeSetId]);

    const close = useCallback(() => navigate({
        pathname: '/entities',
        search: entityTypeId >= 0 ? `entityTypeId=${entityTypeId}` : ''
    }), [entityTypeId, navigate]);


    const del = useCallback(() => {
        return axios.delete(`/entity/entity-type/${entityTypeId}/entities/${id}`)
            .then((r) => {
            console.log(r);
            navigate({
                pathname: '/entities',
                search: entityTypeId >= 0 ? `entityTypeId=${entityTypeId}` : ''
            })})
            .catch(e => setError(e.response?.data?.error || e.message));
    }, [entityTypeId, navigate]);

    
    const closeSuccess = useCallback(() => setSuccess(false), []);
    const closeError = useCallback(() => setError(undefined), []);

    return <>
        <EntityDetailsView
            parent={parent}
            title={entity.name || entity.id}
            menu={MENU}
            loading={loading}
            entity={entity}
            attributeSets={attributeSets}
            currentAttributeSetId={currentAttributeSetId}
            onCurrentAttributeSetIdChange={changeCurrentAttributeSetId}
            onLoadEntities={loadEntities}
            onLoadAudits={loadAudits}
            onDownloadFile={downloadFile}
            onSave={save}
            onDelete={del}
            onClose={close} />
        <Snackbar open={success} autoHideDuration={6000} onClose={closeSuccess}>
            <Alert severity="success" variant="filled" onClose={closeSuccess}>Entity updated</Alert>
        </Snackbar>
        <Snackbar open={!!error} autoHideDuration={6000} onClose={closeError}>
            <Alert severity="error" variant="filled" onClose={closeError}>{error}</Alert>
        </Snackbar>
    </>;
}
