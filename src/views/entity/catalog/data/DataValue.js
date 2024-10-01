import {
    styled
} from '@mui/material/styles';

import DateTime from '../../../common/DateTime';

import filterUtils from '../utils/filter';

const Wrapper = styled('div')(() => ({
}));

export default function DataValue({
    column = {},
    value
}) {
    if (column.type === filterUtils.TYPES.DATE.id) {
        return <DateTime>{value > 0 ? value * 1000 : undefined}</DateTime>;
    }

    return <Wrapper>{typeof value !== 'string' ? JSON.stringify(value) : value}</Wrapper>;
};