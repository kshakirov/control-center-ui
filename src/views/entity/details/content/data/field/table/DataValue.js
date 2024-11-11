import {
    styled
} from '@mui/material/styles';

import {
    Link
} from 'react-router-dom';

import DateTime from '../../../../../../common/DateTime';
import FilePreview from '../../../../../../common/filePreview/FilePreview';

import attributeFrontendTypeUtils from '../../../../../attribute/utils/frontendType';

const Wrapper = styled('div')(() => ({
}));

const PATH_ID = 'id';

export default function DataValue({
    column = {
        path: '',
        type: undefined
    },
    entityTypeId = -1,
    newEntity = false,
    children
}) {
    if (column.type === attributeFrontendTypeUtils.TYPES.DATE.id) {
        return <DateTime>{children > 0 ? children * 1000 : undefined}</DateTime>;
    }

    if (column.type === attributeFrontendTypeUtils.TYPES.FILE.id) {
        return <FilePreview
            fileInfo={children}
            size={column.previewSize} />;
    }

    if (column.path === PATH_ID && entityTypeId >= 0) {
        if (newEntity) {
            return <></>;
        }

        return <Wrapper>
            <Link to={`/entities/${entityTypeId}/${children}`}>{children}</Link>
        </Wrapper>;
    }

    return <Wrapper>{typeof children !== 'string' ? JSON.stringify(children) : children}</Wrapper>;
};