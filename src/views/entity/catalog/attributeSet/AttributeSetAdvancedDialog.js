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

export default function AttributeSetAdvancedDialog({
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

    const clear = useCallback(() => {
        onApply && onApply([]);
        close();
    }, [onApply, close]);
    
    const apply = useCallback(() => {
        onApply && onApply(attributeChains);
        close();
    }, [attributeChains, onApply, close]);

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

    return <Dialog open fullWidth onClose={close}>
        <DialogTitle>Custom view</DialogTitle>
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
                onClick={apply}
            >Apply</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={close}
            >Close</Button>
        </DialogActions>
    </Dialog>;
}