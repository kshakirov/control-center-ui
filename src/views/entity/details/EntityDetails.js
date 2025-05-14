import {
    useState,
    useMemo,
    useEffect,
    useCallback
} from 'react';

import {
    Stack
} from '@mui/material';

import SingleElementContainer from "../../container/SingleElement";

import Navigation from './navigation/Navigation';
import Content from './content/Content';

import attributeChainUtils from '../../common/utils/attributeChain';

export default function EntityDetails({
    parent,
    title = 'Entity',
    menu,
    loading = false,
    entity = {},
    attributeSets = [],
    currentAttributeSetId,
    customMasksActive = false,
    attributeChainAttributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
    onCurrentAttributeSetIdChange,
    onCustomMasksDataLoad,
    onCustomMasksApply,
    onLoadEntities,
    onLoadAudits,
    onDownloadFile,
    onDownloadFromExternalUrl,
    onSave,
    onDelete,
    onClose
}) {
    const [changedProperties, setChangedProperties] = useState({});
    const [processing, setProcessing] = useState(false);

    const canSave = useMemo(() => Object.keys(changedProperties).length > 0, [changedProperties]);

    useEffect(() => {
        setChangedProperties({});
    }, [entity]);

    const changeItemValue = useCallback((item, value) => setChangedProperties(changedProperties => ({
        ...changedProperties,
        [item.path]: {
            type: item.type,
            value
        }
    })), []);

    const save = useCallback(() => {
        if (!onSave) {
            return;
        }

        setProcessing(true);

        const saveResult = onSave(changedProperties);
        if (saveResult instanceof Promise) {
            saveResult.finally(() => setProcessing(false));
        } else {
            setProcessing(false);
        }
    }, [onSave, changedProperties]);

    const del = useCallback(() => {
        if (!onDelete) {
            return;
        }

        setProcessing(true);

        const saveResult = onDelete();
        if (saveResult instanceof Promise) {
            saveResult.finally(() => setProcessing(false));
        } else {
            setProcessing(false);
        }
    }, [onDelete]);

    return <SingleElementContainer
        parent={parent}
        title={title}
        menu={menu}
        paper
        loading={loading}
        disabled={processing}
        canSave={canSave}
        onSave={onSave ? save : undefined}
        onDelete={onDelete ? del : undefined}
        onClose={onClose}
    >
        <Stack spacing={1}>
            <Navigation
                loading={loading}
                disabled={processing}
                currentAttributeSetId={currentAttributeSetId}
                customMasksActive={customMasksActive}
                attributeSets={attributeSets}
                attributeChainAttributesResolver={attributeChainAttributesResolver}
                onCurrentAttributeSetIdChange={onCurrentAttributeSetIdChange}
                onCustomMasksDataLoad={onCustomMasksDataLoad}
                onCustomMasksApply={onCustomMasksApply} />
            <Content
                loading={loading}
                disabled={processing}
                entity={entity}
                changedProperties={changedProperties}
                onLoadEntities={onLoadEntities}
                onLoadAudits={onLoadAudits}
                onDownloadFile={onDownloadFile}
                onDownloadFromExternalUrl={onDownloadFromExternalUrl}
                onChange={changeItemValue} />
        </Stack>
    </SingleElementContainer>;
}
