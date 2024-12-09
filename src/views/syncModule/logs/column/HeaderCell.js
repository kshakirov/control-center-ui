import {
    styled
} from '@mui/material/styles';

import {
    TableCell
} from '@mui/material';

import ColumnControl from './Control';

const HeaderCellContent = styled(TableCell)(() => ({
    whiteSpace: 'nowrap'
}));

export default function HeaderCell({
    disabled = false,
    columnHeader = {},
    table = {},
    url = '',
    setLoadingFunc = () => {},
    setTableFunc = () => {}
}) {
    if (columnHeader.searchable) {
        return <HeaderCellContent align="left">
            <ColumnControl
                disabled={disabled}
                columnHeader={columnHeader}
                table={table}
                url={url}
                setLoadingFunc={setLoadingFunc}
                setTableFunc={setTableFunc} />
        </HeaderCellContent>;
    }

    return <HeaderCellContent align="left">{columnHeader.name.toUpperCase()}</HeaderCellContent>;
}