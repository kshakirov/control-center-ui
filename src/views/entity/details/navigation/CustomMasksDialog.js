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

import attributeChainUtils from '../../../common/utils/attributeChain';

const DEFAULT_CALLBACK = () => {};

export default function CustomMasksDialog({
    active = false,
    attributeChainAttributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
    onDataLoad = DEFAULT_CALLBACK,
    onApply = DEFAULT_CALLBACK,
    onClose = DEFAULT_CALLBACK
}) {
    const [loading, setLoading] = useState(true);
    const [availableAttributes, setAvailableAttributes] = useState([]);
    const [attributeChains, setAttributeChains] = useState([]);

    const close = useCallback(() => onClose(), [onClose]);

    const apply = useCallback((
        attributeChains = []
    ) => {
        onApply(attributeChains);
        close();
    }, [onApply, close]);

    const clear = useCallback(() => apply([]), [apply]);

    const applyCustom = useCallback(() => apply(JSON.parse(JSON.stringify(attributeChains))), [apply, attributeChains]);

    useEffect(() => {
        if (!onDataLoad) {
            setLoading(false);
        }

        const dataLoadResult = onDataLoad();
        if (dataLoadResult instanceof Promise) {
            dataLoadResult
                .then(({
                    availableAttributes = [],
                    attributeChains = []
                }) => {
                    setAvailableAttributes(availableAttributes || []);
                    setAttributeChains(attributeChains || []);
                })
                .catch(() => {}) // Ignore here
                .finally(() => setLoading(false));
        } else {
            setAvailableAttributes(dataLoadResult?.availableAttributes || []);
            setAttributeChains(dataLoadResult?.attributeChains || []);
            setLoading(false);
        }
    }, [onDataLoad]);

    return <Dialog
        open
        fullWidth
        onClose={close}
    >
        <DialogTitle>Custom</DialogTitle>
        <DialogContent dividers>
            <AttributeChains
                loading={loading}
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
                disabled={!active}
                onClick={clear}>Clear</Button>
            <Button
                size="small"
                variant="contained"
                disabled={loading || attributeChains.length === 0}
                onClick={applyCustom}
            >Apply</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={close}
            >Close</Button>
        </DialogActions>
    </Dialog>;
}