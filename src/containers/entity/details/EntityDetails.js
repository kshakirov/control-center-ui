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
    ENTITY as MENU
} from '../../../navigation/menus';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

import EntityDetailsView from '../../../views/entity/details/EntityDetails';

import useDocumentTitle from '../../hooks/useDocumentTitle';

import catalogUtils from '../catalog/utils/catalog';
import detailsUtils from './utils/details';

export default function EntityDetails() {
    const {
        entityTypeId,
        id
    } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [entity, setEntity] = useState(() => ({
        id: id
    }));
    const [attributeSets, setAttributeSets] = useState([]);
    const [customMasks, setCustomMasks] = useState([]);

    const currentAttributeSetId = useMemo(
        () => attributeSets.find(attributeSet => attributeSet.selected)?.id, [attributeSets]);

    const loadData = useCallback((entityTypeId, id, attributeSetId, customMasks = []) => {
        setLoading(true);

        axios.post(`/entity/entity-type/${entityTypeId}/entities/${id}/load`, {
            attributeSetId,
            customMasks
        }).then(({
            data
        }) => {
            setEntity(data?.entity || {
                id: id
            });
            setAttributeSets(data?.attributeSets || []);
            setCustomMasks(data?.customMasks || []);
        })
        .catch(e => {
            setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            });
            setEntity({
                id: id
            });
            setAttributeSets([]);
            setCustomMasks([]);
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

    const attributeChainAttributesResolver = useCallback(entityTypeId => catalogUtils.loadEntityTypeAttributes(entityTypeId), []);

    const changeCurrentAttributeSetId = useCallback(
        attributeSetId => loadData(entityTypeId, id, attributeSetId), [loadData, entityTypeId, id]);

    const loadCustomMasksData = useCallback(() => catalogUtils
        .loadMasksData(entityTypeId, -1, customMasks)
        .catch(error => {
            setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            });
            throw error;
        }), [entityTypeId, customMasks]);

    const applyCustomMasks = useCallback(attributeChains => loadData(
        entityTypeId, id, currentAttributeSetId, catalogUtils.prepareMasks(attributeChains)), [loadData, entityTypeId, id, currentAttributeSetId]);

    const loadAudits = useCallback(request => {
        return axios.post(`/entity/entities/${id}/audits`, request)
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
    }, [id]);

    const loadEntities = useCallback((...args) => catalogUtils.loadData(...args)
        .catch(error => {
            setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            });
            throw error;
        }), []);

    const downloadFile = useCallback((
        url = ''
    ) => {
        return axios.get(url, {
            responseType: 'blob'
        })
            .then(detailsUtils.parseDownloadResponse)
            .catch(error => {
                setMessageData({
                    severity: MESSAGE_SEVERITY.ERROR,
                    text: error.response?.data?.error || error.message
                });
                throw error;
            });
    }, []);

    const downloadFromExternalUrl = useCallback((
        url = ''
    ) => {
        return axios.get(`/proxy?stream=true&target=${encodeURIComponent(url)}`, {
            responseType: 'blob'
        })
            .then(detailsUtils.parseDownloadResponse);
    }, []);

    const save = useCallback(changedAttributes => {
        const reloadParameters = {
            attributeSetId: currentAttributeSetId,
            customMasks,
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
                setMessageData({
                    severity: MESSAGE_SEVERITY.SUCCESS,
                    text: 'Entity updated'
                });
            })
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }));
    }, [entityTypeId, id, currentAttributeSetId, customMasks]);

    const close = useCallback(() => navigate({
        pathname: '/entities',
        search: entityTypeId >= 0 ? `entityTypeId=${entityTypeId}` : ''
    }), [entityTypeId, navigate]);

    const del = useCallback(() => {
        return axios.delete(`/entity/entity-type/${entityTypeId}/entities/${id}`)
            .then(() => close())
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }));
    }, [entityTypeId, id, close]);
    
    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle(() => `Entity #${id}`, [id]);

    return <>
        <EntityDetailsView
            parent={parent}
            title={entity.name || entity.id}
            menu={MENU}
            loading={loading}
            entity={entity}
            attributeSets={attributeSets}
            currentAttributeSetId={currentAttributeSetId}
            customMasksActive={customMasks.length > 0}
            attributeChainAttributesResolver={attributeChainAttributesResolver}
            onCurrentAttributeSetIdChange={changeCurrentAttributeSetId}
            onCustomMasksDataLoad={loadCustomMasksData}
            onCustomMasksApply={applyCustomMasks}
            onLoadEntities={loadEntities}
            onLoadAudits={loadAudits}
            onDownloadFile={downloadFile}
            onDownloadFromExternalUrl={downloadFromExternalUrl}
            onSave={save}
            onDelete={del}
            onClose={close} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
}
