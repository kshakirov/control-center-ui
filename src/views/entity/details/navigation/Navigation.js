import {
    Chip,
    Stack
} from '@mui/material';

import Autocomplete from '../../../common/Autocomplete';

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
    onCurrentAttributeSetIdChange
}) {
    return <Stack direction="row" spacing={1}>
        <Autocomplete
            size="small"
            label="Attribute set"
            loading={loading}
            disabled={disabled}
            options={attributeSets}
            value={currentAttributeSetId}
            onChange={onCurrentAttributeSetIdChange}
            optionRenderer={attributeSetItemFormatter} />
    </Stack>;
}