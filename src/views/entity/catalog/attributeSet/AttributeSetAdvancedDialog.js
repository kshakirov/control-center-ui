import {
    useState,
    useCallback,
    useEffect
} from 'react';

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button
} from '@mui/material';

import AttributeChains from '../../../common/attributeChain/AttributeChains';

import AttributeSetSaveDialog from './AttributeSetSaveDialog';

import attributeChainUtils from '../../../common/utils/attributeChain';

const DEFAULT_CALLBACK = () => {};

export default function AttributeSetAdvancedDialog({
    active = false,
    entityType = undefined,
    attributeSet = undefined,
    attributeChainAttributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
    onDataLoad = DEFAULT_CALLBACK,
    onApply = DEFAULT_CALLBACK,
    onSave = DEFAULT_CALLBACK,
    onClose = DEFAULT_CALLBACK
}) {
    const [loading, setLoading] = useState(true);
    const [availableAttributes, setAvailableAttributes] = useState([]);
    const [attributeChains, setAttributeChains] = useState([]);

    const [initialDataForSave, setInitialDataForSave] = useState(undefined);
    const [saving, setSaving] = useState(false);

    const closeSaveProcess = useCallback(() => setInitialDataForSave(undefined), []);

    const close = useCallback(() => {
        closeSaveProcess();
        onClose();
    }, [closeSaveProcess, onClose]);

    const apply = useCallback((
        dataToChange = {}
    ) => {
        onApply(dataToChange);
        close();
    }, [onApply, close]);

    const clear = useCallback(() => apply({
        attributeChains: []
    }), [apply]);

    const startSaveProcess = useCallback(() => setInitialDataForSave(attributeSet ? {
        entityType,
        new: false,
        name: attributeSet.name,
        slug: attributeSet.slug,
        isDefault: attributeSet.isDefault
    } : {}), [entityType, attributeSet]);

    const startSaveAsProcess = useCallback(() => setInitialDataForSave({
        entityType,
        new: true
    }), [entityType]);

    const save = useCallback((
        saveAsNew = true,
        name = 'Custom',
        slug = 'custom',
        isDefault = false
    ) => {
        closeSaveProcess();
        setSaving(true);

        const result = onSave(saveAsNew, name, slug, isDefault, JSON.parse(JSON.stringify(attributeChains)));
        if (result instanceof Promise) {
            result
                .then(attributeSet => apply(attributeSet?.id ? {
                    attributeSetId: attributeSet.id
                } : {}))
                .catch(() => {}) // Ignore here
                .finally(() => setSaving(false));
        } else {
            setSaving(false);
            apply(result?.id ? {
                attributeSetId: result.id
            } : {});
        }
    }, [closeSaveProcess, onSave, attributeChains, apply]);
    
    const applyCustom = useCallback(() => apply({
        attributeChains: JSON.parse(JSON.stringify(attributeChains))
    }), [apply, attributeChains]);

    useEffect(() => {
        if (!onDataLoad) {
            setLoading(false);
        }

        onDataLoad()
            .then(({
                availableAttributes = [],
                attributeChains = []
            }) => {
                setAvailableAttributes(availableAttributes || []);
                setAttributeChains(attributeChains || []);
            })
            .catch(() => {}) // Ignore here
            .finally(() => setLoading(false));
    }, [onDataLoad]);

    return <>
        <Dialog
            open
            fullWidth
            onClose={!saving ? close : undefined}
        >
            <DialogTitle>Custom view</DialogTitle>
            <DialogContent dividers>
                <AttributeChains
                    loading={loading}
                    disabled={saving}
                    attributeChains={attributeChains}
                    availableAttributes={availableAttributes}
                    attributesResolver={attributeChainAttributesResolver}
                    onChange={setAttributeChains} />
            </DialogContent>
            <DialogActions>
                <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    disabled={!active || saving}
                    onClick={clear}>Clear</Button>
                {attributeSet?.isEditable && <Button
                    size="small"
                    variant="outlined"
                    color="secondary"
                    disabled={loading || attributeChains.length === 0 || saving}
                    onClick={startSaveProcess}
                >Save</Button>}
                <Button
                    size="small"
                    variant="outlined"
                    color="success"
                    disabled={loading || attributeChains.length === 0 || saving}
                    onClick={startSaveAsProcess}
                >Save as</Button>
                <Button
                    size="small"
                    variant="contained"
                    disabled={loading || attributeChains.length === 0 || saving}
                    onClick={applyCustom}
                >Apply</Button>
                <Button
                    size="small"
                    variant="outlined"
                    disabled={saving}
                    onClick={close}
                >Close</Button>
            </DialogActions>
        </Dialog>
        {initialDataForSave && <AttributeSetSaveDialog
            initialData={initialDataForSave}
            onSave={save}
            onClose={closeSaveProcess} />}
    </>;
}