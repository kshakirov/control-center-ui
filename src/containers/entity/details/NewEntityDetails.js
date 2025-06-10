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

export default function NewEntityDetails() {
    const {
        entityTypeId
    } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [messageData, setMessageData] = useState(undefined);
    const [initialEntity, setInitialEntity] = useState({});
    const [attributeSets, setAttributeSets] = useState([]);
    const [customMasks, setCustomMasks] = useState([]);

    const currentAttributeSetId = useMemo(
        () => attributeSets.find(attributeSet => attributeSet.selected)?.id, [attributeSets]);

    const loadData = useCallback((entityTypeId, attributeSetId, customMasks = []) => {
        setLoading(true);

        axios.post(`/entity/entity-type/${entityTypeId}/entities/new/load`, {
            attributeSetId,
            customMasks
        }).then(({
            data
        }) => {
            setInitialEntity(data?.entity || {});
            setAttributeSets(data?.attributeSets || []);
            setCustomMasks(data?.customMasks || []);
        })
        .catch(e => setMessageData({
            severity: MESSAGE_SEVERITY.ERROR,
            text: e.response?.data?.error || e.message
        }))
        .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        loadData(entityTypeId);
    }, [loadData, entityTypeId]);

    const parent = useMemo(() => ({
        title: 'Entities',
        url: entityTypeId >= 0 ? `/entities?entityTypeId=${entityTypeId}` : '/entities'
    }), [entityTypeId]);

    const attributeChainAttributesResolver = useCallback(entityTypeId => catalogUtils.loadEntityTypeAttributes(entityTypeId), []);

    const changeCurrentAttributeSetId = useCallback(
        attributeSetId => loadData(entityTypeId, attributeSetId), [loadData, entityTypeId]);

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
        entityTypeId, currentAttributeSetId, catalogUtils.prepareMasks(attributeChains)), [loadData, entityTypeId, currentAttributeSetId]);

    const loadEntities = useCallback((...args) => catalogUtils.loadData(...args)
        .catch(error => {
            setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            });
            throw error;
        }), []);

    const downloadFromExternalUrl = useCallback((
        url = ''
    ) => {
        return axios.get(`/proxy?stream=true&target=${encodeURIComponent(url)}`, {
            responseType: 'blob'
        })
            .then(detailsUtils.parseDownloadResponse);
    }, []);

    const save = useCallback(attributes => {
        return axios.post(`/entity/entity-type/${entityTypeId}/entities/new`, {
            attributes
        })
            .then(({
                data: responseData
            }) => {
                setMessageData({
                    severity: MESSAGE_SEVERITY.SUCCESS,
                    text: 'Entity created'
                });

                navigate({
                    pathname: `/entities/${entityTypeId}/${responseData.id}`
                });
            })
            .catch(e => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: e.response?.data?.error || e.message
            }));
    }, [entityTypeId, navigate]);

    const close = useCallback(() => navigate({
        pathname: '/entities',
        search: entityTypeId >= 0 ? `entityTypeId=${entityTypeId}` : ''
    }), [entityTypeId, navigate]);
    
    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle('New entity');

    return <>
        <EntityDetailsView
            parent={parent}
            title="New entity"
            menu={MENU}
            loading={loading}
            entity={initialEntity}
            attributeSets={attributeSets}
            currentAttributeSetId={currentAttributeSetId}
            customMasksActive={customMasks.length > 0}
            attributeChainAttributesResolver={attributeChainAttributesResolver}
            onCurrentAttributeSetIdChange={changeCurrentAttributeSetId}
            onCustomMasksDataLoad={loadCustomMasksData}
            onCustomMasksApply={applyCustomMasks}
            onLoadEntities={loadEntities}
            onDownloadFromExternalUrl={downloadFromExternalUrl}
            onSave={save}
            onClose={close} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
}