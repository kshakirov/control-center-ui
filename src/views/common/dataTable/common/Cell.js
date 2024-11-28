import {
    useMemo
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    TableCell
} from '@mui/material';

import columnUtils from '../utils/column';

const CellComponent = styled(TableCell, {
    shouldForwardProp: prop => prop !== 'widths'
})(({
    widths = {}
}) => ({
    ...widths
}));

export default function Cell({
    column = columnUtils.DEFAULT_SINGLE,
    children
}) {
    const widths = useMemo(() => {
        const result = {};

        if (column.width > 0) {
            const width = `${column.width}px`;

            result.width = width;
            result.minWidth = width;
            result.maxWidth = width;
        }
        
        if (column.minWidth > 0) {
            result.minWidth = `${column.minWidth}px`;
        }

        if (column.maxWidth > 0) {
            result.maxWidth = `${column.maxWidth}px`;
        }

        return result;
    }, [column.width, column.minWidth, column.maxWidth]);

    return <CellComponent widths={widths}>{children}</CellComponent>;
};