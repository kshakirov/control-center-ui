import {
    Chip,
    Stack
} from '@mui/material';

import SingleSelect from '../../../../common/SingleSelect';

import roleUtils from '../../../attributeSet/utils/role';

const attributeSetItemFormatter = item => {
    const role = roleUtils.findById(item.role);

    return <Stack direction="row" alignItems="center" spacing={1}>
        <span>{item.name}</span>
        <Chip label={role?.name || item.role || 'Unknown'} />
    </Stack>;
};

export default function Navigation({
    loading = false,
    disabled = false,
    attributeSets = [],
    currentAttributeSetId,
    onCurrentAttributeSetIdChange = () => {}
}) {
    return <Stack direction="column" spacing={2}>
        <SingleSelect
            label="Attribute set"
            loading={loading}
            disabled={disabled}
            menuItems={attributeSets}
            value={currentAttributeSetId}
            onChange={attributeSetId => onCurrentAttributeSetIdChange(attributeSetId)}
            itemFormatter={attributeSetItemFormatter} />
    </Stack>;
}