import {
    useState,
    useMemo,
    useEffect,
    useCallback
} from 'react';

import {
    ENTITY as MENU
} from '../../../navigation/menus';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from '../../../views/common/Message';

import EntitiesCatalogView, {
    DATA_DEFAULT_PAGINATION
} from '../../../views/entity/catalog/EntitiesCatalog';

import useDocumentTitle from '../../hooks/useDocumentTitle';
import useFavoriteContext from '../../hooks/useFavoriteContext';

import catalogUtils from './utils/catalog';

export default function EntitiesCatalog() {
    const [messageData, setMessageData] = useState(undefined);

    const [entityTypesLoading, setEntityTypesLoading] = useState(true);
    const [entityTypes, setEntityTypes] = useState([]);
    const [entityTypeId, setEntityTypeId] = useState(catalogUtils.getInitialEntityTypeId);

    const [attributeSetsLoading, setAttributeSetsLoading] = useState(true);
    const [attributeSets, setAttributeSets] = useState([]);
    const [attributeSetId, setAttributeSetId] = useState(catalogUtils.getInitialAttributeSetId);

    const [masks, setMasks] = useState(catalogUtils.getInitialMasks);

    const [dataLoading, setDataLoading] = useState(true);
    const [data, setData] = useState(catalogUtils.getInitialData);

    const currentEntityType = useMemo(() => entityTypes?.find(entityType => entityType.id === entityTypeId), [entityTypes, entityTypeId]);
    const currentAttributeSet = useMemo(() => attributeSets?.find(attributeSet => attributeSet.id === attributeSetId), [attributeSets, attributeSetId]);

    const changeDataParams = useCallback(newDataParams => setData(oldData => {
        const newData = {
            ...oldData,
            ...(newDataParams instanceof Function ? newDataParams(oldData) : newDataParams)
        };

        if (
            oldData.entityTypeId !== newData.entityTypeId ||
            oldData.attributeSetId !== newData.attributeSetId ||
            JSON.stringify(oldData.masks) !== JSON.stringify(newData.masks)
        ) {
            newData.filters = {};
        }

        if (
            oldData.entityTypeId !== newData.entityTypeId ||
            oldData.attributeSetId !== newData.attributeSetId ||
            JSON.stringify(oldData.masks) !== JSON.stringify(newData.masks) ||
            oldData.pagination?.rowsPerPage !== newData.pagination?.rowsPerPage ||
            JSON.stringify(oldData.filters) !== JSON.stringify(newData.filters)
        ) {
            newData.pagination = {
                ...(newData.pagination || DATA_DEFAULT_PAGINATION),
                page: 0
            };
        }

        const searchParamPage = newData.pagination?.page || DATA_DEFAULT_PAGINATION.page;
        const searchParamRowsPerPage = newData.pagination?.rowsPerPage || DATA_DEFAULT_PAGINATION.rowsPerPage;

        catalogUtils.changeSearchParams({
            page: searchParamPage !== DATA_DEFAULT_PAGINATION.page ? searchParamPage : undefined,
            rowsPerPage: searchParamRowsPerPage !== DATA_DEFAULT_PAGINATION.rowsPerPage ? searchParamRowsPerPage : undefined,
            filters: Object.keys(newData.filters).length > 0 ? JSON.stringify(newData.filters) : undefined
        });

        setDataLoading(true);
        catalogUtils.loadData(newData.entityTypeId, newData.attributeSetId, newData.masks, newData.filters, newData.pagination)
            .then(setData)
            .catch(error => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            }))
            .finally(() => setDataLoading(false));

        return newData;
    }), []);

    const changeMasksImpl = useCallback((
        masksToChange,
        additionalDataParamsToChange = {}
    ) => setMasks(masks => {
        const newMasks = (masksToChange instanceof Function ? masksToChange(masks) : masksToChange);

        catalogUtils.changeSearchParams({
            masks: newMasks.length > 0 ? JSON.stringify(newMasks) : undefined
        });
        
        changeDataParams(data => ({
            ...(additionalDataParamsToChange instanceof Function ? additionalDataParamsToChange(data) : additionalDataParamsToChange),
            masks: newMasks
        }));
        
        return newMasks;
    }), [changeDataParams]);

    const changeAttributeSetIdImpl = useCallback((
        attributeSetIdToChange,
        additionalDataParamsToChange = {}
    ) => setAttributeSetId(attributeSetId => {
        const newAttributeSetId = (attributeSetIdToChange instanceof Function ? attributeSetIdToChange(attributeSetId) : attributeSetIdToChange);

        catalogUtils.changeSearchParams({
            attributeSetId: newAttributeSetId
        });

        changeMasksImpl(oldMasks => newAttributeSetId !== attributeSetId ? [] : oldMasks, data => ({
            ...(additionalDataParamsToChange instanceof Function ? additionalDataParamsToChange(data) : additionalDataParamsToChange),
            attributeSetId: newAttributeSetId
        }));
        
        return newAttributeSetId;
    }), [changeMasksImpl]);

    const changeAttributeSetId = useCallback(attributeSetIdToChange => changeAttributeSetIdImpl(attributeSetIdToChange), [changeAttributeSetIdImpl]);

    const changeEntityTypeId = useCallback(entityTypeIdToChange => setEntityTypeId(entityTypeId => {
        const newEntityTypeId = (entityTypeIdToChange instanceof Function ? entityTypeIdToChange(entityTypeId) : entityTypeIdToChange);
    
        catalogUtils.changeSearchParams({
            entityTypeId: newEntityTypeId
        });

        setAttributeSetsLoading(true);
        catalogUtils.loadAttributeSets(newEntityTypeId)
            .then(attributeSets => {
                setAttributeSets(attributeSets);
                changeAttributeSetIdImpl(oldAttributeSetId => {
                    if (oldAttributeSetId >= 0) {
                        const oldAttributeSet = attributeSets.find(attributeSet => attributeSet.id === oldAttributeSetId);
                        if (oldAttributeSet) {
                            return oldAttributeSet.id;
                        }
                    }

                    return attributeSets.length > 0 ? attributeSets[0].id : -1;
                }, {
                    entityTypeId: newEntityTypeId
                });
            })
            .catch(error => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            }))
            .finally(() => setAttributeSetsLoading(false));
        
        return newEntityTypeId;
    }), [changeAttributeSetIdImpl]);

    const loadMasksData = useCallback(() => catalogUtils
        .loadMasksData(entityTypeId, attributeSetId, masks)
        .catch(error => {
            setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            });
            throw error;
        }), [entityTypeId, attributeSetId, masks]);

    const applyMasks = useCallback(dataToChange => {
        if (dataToChange.attributeChains) {
            changeMasksImpl(catalogUtils.prepareMasks(dataToChange.attributeChains));
        } else if (dataToChange.attributeSetId) {
            changeAttributeSetId(dataToChange.attributeSetId);
        }
    }, [changeMasksImpl, changeAttributeSetId]);

    const saveAttributeSet = useCallback((
        saveAsNew = true,
        name = 'Custom',
        slug = 'custom',
        isDefault = false,
        attributeChains = []
    ) => catalogUtils
        .saveAttributeSet(
            saveAsNew ? undefined : attributeSetId,
            entityTypeId,
            name, slug, isDefault, attributeChains)
        .then(attributeSet => {
            setAttributeSets(attributeSets => saveAsNew ?
                attributeSets.concat(attributeSet) :
                attributeSets.map(attributeSetLocal => attributeSetLocal.id === attributeSet.id ? attributeSet : attributeSetLocal));
            return attributeSet;
        })
        .catch(error => {
            setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            });
            throw error;
        }), [entityTypeId, attributeSetId]);

    const attributeChainAttributesResolver = useCallback(entityTypeId => catalogUtils.loadEntityTypeAttributes(entityTypeId), []);

    const loadCurrentEntityTypeAttributes = useCallback(() => catalogUtils
        .loadEntityTypeAttributes(entityTypeId)
        .catch(error => {
            setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            });
            throw error;
        }), [entityTypeId]);

    const runCSVExport = useCallback((
        request = {}
    ) => catalogUtils.runCSVExport(entityTypeId, request)
        .then(operationId => setMessageData({
            severity: MESSAGE_SEVERITY.INFO,
            text: `Operation '${operationId}' started`
        }))
        .catch(error => {
            setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            });
            throw error;
        }), [entityTypeId]);

    const loadCSVExports = useCallback(() => catalogUtils
        .loadCSVExports(entityTypeId)
        .catch(error => {
            setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            });
            throw error;
        }), [entityTypeId]);

    const downloadCSVExport = useCallback(exportToDownload => catalogUtils
        .downloadCSVExport(entityTypeId, exportToDownload.fileName)
        .catch(error => {
            setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            });
            throw error;
        }), [entityTypeId]);

    const deleteCSVExport = useCallback(exportToDelete => catalogUtils
        .deleteCSVExport(entityTypeId, exportToDelete.fileName)
        .catch(error => {
            setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            });
            throw error;
        }), [entityTypeId]);

    const runCSVImport = useCallback((
        file,
        request = {}
    ) => catalogUtils.runCSVImport(entityTypeId, file, request)
        .then(operationId => setMessageData({
            severity: MESSAGE_SEVERITY.INFO,
            text: `Operation '${operationId}' started`
        }))
        .catch(error => {
            setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            });
            throw error;
        }), [entityTypeId]);

    useEffect(() => {
        setEntityTypesLoading(true);
        catalogUtils.loadEntityTypes()
            .then(entityTypes => {
                setEntityTypes(entityTypes);
                changeEntityTypeId(oldEntityTypeId => {
                    if (oldEntityTypeId >= 0) {
                        const oldEntityType = entityTypes.find(entityType => entityType.id === oldEntityTypeId);
                        if (oldEntityType) {
                            return oldEntityType.id;
                        }
                    }

                    return entityTypes.length > 0 ? entityTypes[0].id : -1;
                });
            })
            .catch(error => setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            }))
            .finally(() => setEntityTypesLoading(false));
    }, [changeEntityTypeId]);

    const favoriteContextData = useMemo(() => catalogUtils.createFavoriteContextData(
        entityTypes, entityTypeId, attributeSetId, masks, data.filters), [entityTypes, entityTypeId, attributeSetId, masks, data.filters]);
    const favoriteContext = useFavoriteContext(favoriteContextData);

    const entityTypeContext = useMemo(() => ({
        loading: entityTypesLoading,
        options: entityTypes,
        currentId: entityTypeId,
        onCurrentIdChange: changeEntityTypeId
    }), [entityTypesLoading, entityTypes, entityTypeId, changeEntityTypeId]);

    const attributeSetContext = useMemo(() => ({
        loading: attributeSetsLoading,
        options: attributeSets,
        currentId: attributeSetId,
        onCurrentIdChange: changeAttributeSetId
    }), [attributeSetsLoading, attributeSets, attributeSetId, changeAttributeSetId]);

    const masksContext = useMemo(() => ({
        active: masks.length > 0,
        entityType: currentEntityType,
        attributeSet: currentAttributeSet,
        attributeChainAttributesResolver: attributeChainAttributesResolver,
        onDataLoad: loadMasksData,
        onApply: applyMasks,
        onSave: saveAttributeSet
    }), [masks, currentEntityType, currentAttributeSet, attributeChainAttributesResolver, loadMasksData, applyMasks, saveAttributeSet]);

    const dataContext = useMemo(() => ({
        loading: dataLoading,
        data: data,
        onParamsChange: changeDataParams
    }), [dataLoading, data, changeDataParams]);

    const csvExportContext = useMemo(() => ({
        onExport: runCSVExport,
        onLoad: loadCSVExports,
        onDownload: downloadCSVExport,
        onDelete: deleteCSVExport
    }), [runCSVExport, loadCSVExports, downloadCSVExport, deleteCSVExport]);

    const csvImportContext = useMemo(() => ({
        onImport: runCSVImport,
        attributeChainAttributesResolver: attributeChainAttributesResolver,
        onAttributesLoad: loadCurrentEntityTypeAttributes
    }), [runCSVImport, attributeChainAttributesResolver, loadCurrentEntityTypeAttributes]);
    
    const closeMessage = useCallback(() => setMessageData(undefined), []);

    useDocumentTitle(() => currentEntityType ? `${currentEntityType.name || currentEntityType.id} entities` : 'Entities', [currentEntityType]);

    return <>
        <EntitiesCatalogView
            menu={MENU}
            favoriteContext={favoriteContext}
            entityTypeContext={entityTypeContext}
            attributeSetContext={attributeSetContext}
            masksContext={masksContext}
            dataContext={dataContext}
            csvExportContext={csvExportContext}
            csvImportContext={csvImportContext} />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
}