import {
    useState,
    useCallback
} from 'react';

import {
    Chip,
    Stack,
    Button,
    Badge
} from '@mui/material';

import SettingsIcon from '@mui/icons-material/Settings';

import Autocomplete from '../../../common/Autocomplete';

import CustomMasksDialog from './CustomMasksDialog';

import attributeChainUtils from '../../../common/utils/attributeChain';

import attributeSetRoleUtils from '../../attributeSet/utils/role';

const attributeSetItemFormatter = (
    state = {},
    props = {},
    optionId = undefined
) => {
    const item = state.options.get(optionId);
    const attributeSetRole = attributeSetRoleUtils.findById(item?.role);

    return <Stack direction="row" alignItems="center" spacing={1} {...props}>
        <span>{state.labels.get(optionId)}</span>
        <Chip size="small" label={attributeSetRole?.name || item?.role || 'Unknown'} />
    </Stack>;
};

export default function Navigation({
    loading = false,
    disabled = false,
    attributeSets = [],
    currentAttributeSetId,
    customMasksActive = false,
    attributeChainAttributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER,
    onCurrentAttributeSetIdChange,
    onCustomMasksDataLoad,
    onCustomMasksApply
}) {
    const [customMasks, setCustomMasks] = useState(false);

    const closeCustomMasks = useCallback(() => setCustomMasks(false), []);

    return <>
        <Stack direction="row" spacing={1}>
            <Autocomplete
                size="small"
                label="Attribute set"
                loading={loading}
                disabled={disabled}
                options={attributeSets}
                value={currentAttributeSetId}
                onChange={onCurrentAttributeSetIdChange}
                optionRenderer={attributeSetItemFormatter} />
            <Button
                size="small"
                variant="outlined"
                disabled={loading || disabled}
                onClick={() => setCustomMasks(true)}
            >
                <Badge
                    variant="dot"
                    color="warning"
                    invisible={!customMasksActive}
                >
                    <SettingsIcon fontSize="small" />
                </Badge>
            </Button>
        </Stack>
        {customMasks && <CustomMasksDialog
            active={customMasksActive}
            attributeChainAttributesResolver={attributeChainAttributesResolver}
            onDataLoad={onCustomMasksDataLoad}
            onApply={onCustomMasksApply}
            onClose={closeCustomMasks} />}
    </>;
}