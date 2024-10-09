import {
    Chip,
    Stack
} from '@mui/material';

import SingleSelect from '../../../common/SingleSelect';

import attributeSetRoleUtils from '../../attributeSet/utils/role';

const attributeSetItemFormatter = item => {
    const attributeSetRole = attributeSetRoleUtils.findById(item.role);

    return <Stack direction="row" alignItems="center" spacing={1}>
        <span>{item.name}</span>
        <Chip label={attributeSetRole?.name || item.role || 'Unknown'} />
    </Stack>;
};

export default function Navigation({
    loading = false,
    disabled = false,
    attributeSets = [],
    currentAttributeSetId,
    onCurrentAttributeSetIdChange
}) {
    return <Stack direction="column" spacing={1}>
        <SingleSelect
            size="small"
            label="Attribute set"
            loading={loading}
            disabled={disabled}
            menuItems={attributeSets}
            value={currentAttributeSetId}
            onChange={onCurrentAttributeSetIdChange}
            itemFormatter={attributeSetItemFormatter} />
    </Stack>;
}