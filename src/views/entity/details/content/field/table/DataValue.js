import {
    styled
} from '@mui/material/styles';

import {
    Link
} from 'react-router-dom';

import DateTime from '../../../../../common/DateTime';

import attributeFrontendTypeUtils from '../../../../attribute/utils/frontendType';

const Wrapper = styled('div')(() => ({
}));

const PATH_ID = 'id';

export default function DataValue({
    type = undefined,
    entityTypeId = -1,
    path = '',
    children
}) {
    if (type === attributeFrontendTypeUtils.TYPES.DATE.id) {
        return <DateTime>{children > 0 ? children * 1000 : undefined}</DateTime>;
    }

    if (path === PATH_ID && entityTypeId >= 0) {
        return <Wrapper>
            <Link to={`/entities/${entityTypeId}/${children}`}>{children}</Link>
        </Wrapper>;
    }

    return <Wrapper>{typeof children !== 'string' ? JSON.stringify(children) : children}</Wrapper>;
};