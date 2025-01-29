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
    attributeChainAttributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
    onDataLoad = DEFAULT_CALLBACK,
    onApply = DEFAULT_CALLBACK,
    onAttributeSetSave = DEFAULT_CALLBACK,
    onClose = DEFAULT_CALLBACK
}) {
    const [loading, setLoading] = useState(true);
    const [attributeSetSave, setAttributeSetSave] = useState(false);
    const [attributeSetSaving, setAttributeSetSaving] = useState(false);
    const [availableAttributes, setAvailableAttributes] = useState([]);
    const [attributeChains, setAttributeChains] = useState([]);

    const closeAttributeSetSave = useCallback(() => setAttributeSetSave(false), []);
    const close = useCallback(() => {
        closeAttributeSetSave();
        onClose();
    }, [closeAttributeSetSave, onClose]);

    const apply = useCallback((
        dataToChange = {}
    ) => {
        onApply(dataToChange);
        close();
    }, [onApply, close]);

    const clear = useCallback(() => apply({
        attributeChains: []
    }), [apply]);

    const startAttributeSetSave = useCallback(() => setAttributeSetSave(true), []);

    const saveAttributeSet = useCallback((
        name = 'Custom',
        isDefault = false
    ) => {
        closeAttributeSetSave();
        setAttributeSetSaving(true);

        const result = onAttributeSetSave(name, isDefault, JSON.parse(JSON.stringify(attributeChains)));
        if (result instanceof Promise) {
            result
                .then(attributeSet => apply(attributeSet?.id ? {
                    attributeSetId: attributeSet.id
                } : {}))
                .catch(() => {}) // Ignore here
                .finally(() => setAttributeSetSaving(false));
        } else {
            setAttributeSetSaving(false);
            apply(result?.id ? {
                attributeSetId: result.id
            } : {});
        }
    }, [closeAttributeSetSave, onAttributeSetSave, attributeChains, apply]);
    
    const applyCustom = useCallback(() => apply({
        attributeChains: JSON.parse(JSON.stringify(attributeChains))
    }), [apply, attributeChains]);

    useEffect(() => {
        if (!onDataLoad) {
            setLoading(false);
        }

        onDataLoad().then(({
            availableAttributes = [],
            attributeChains = []
        }) => {
            setAvailableAttributes(availableAttributes || []);
            setAttributeChains(attributeChains || []);
        }).finally(() => setLoading(false));
    }, [onDataLoad]);

    return <>
        <Dialog
            open
            fullWidth
            onClose={!attributeSetSaving ? close : undefined}
        >
            <DialogTitle>Custom view</DialogTitle>
            <DialogContent dividers>
                <AttributeChains
                    loading={loading}
                    disabled={attributeSetSaving}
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
                    disabled={!active || attributeSetSaving}
                    onClick={clear}>Clear</Button>
                <Button
                    size="small"
                    variant="outlined"
                    color="success"
                    disabled={loading || attributeChains.length === 0 || attributeSetSaving}
                    onClick={startAttributeSetSave}
                >Save</Button>
                <Button
                    size="small"
                    variant="contained"
                    disabled={loading || attributeChains.length === 0 || attributeSetSaving}
                    onClick={applyCustom}
                >Apply</Button>
                <Button
                    size="small"
                    variant="outlined"
                    disabled={attributeSetSaving}
                    onClick={close}
                >Close</Button>
            </DialogActions>
        </Dialog>
        {attributeSetSave && <AttributeSetSaveDialog
            onSave={saveAttributeSet}
            onClose={closeAttributeSetSave} />}
    </>;
}