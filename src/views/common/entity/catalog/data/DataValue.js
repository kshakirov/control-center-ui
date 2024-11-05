import {
    styled
} from '@mui/material/styles';

import DateTime from '../../../DateTime';
import FilePreview from '../../../filePreview/FilePreview';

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

    if (column.type === filterUtils.TYPES.FILE.id) {
        return <FilePreview
            fileInfo={value}
            size={column.previewSize} />;
    }

    return <Wrapper>{typeof value !== 'string' ? JSON.stringify(value) : value}</Wrapper>;
};