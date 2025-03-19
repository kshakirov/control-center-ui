import {
    useState,
} from 'react';

import {
    Button,
    Dialog,
    DialogTitle,
    DialogActions,
    DialogContent
} from '@mui/material';

import ControlDialogContent from './ControlDialogContent';

import {
    OPERATORS
} from './OperatorSelect';

export default function ControlDialog({
    columnHeader = {},
    onClear = () => {},
    onSearch = () => {},
    onCancel = () => {}
}) {
    const [operator, setOperator] = useState(() => {
        if (!!columnHeader.search) {
            return columnHeader.search.operator;
        }

        return OPERATORS.EQUALS.id;
    });

    const [searchValue, setSearchValue] = useState(() => {
        if (!!columnHeader.search) {
            return columnHeader.search.value;
        }

        const columnType = columnHeader.type || {};

        if (columnType.name === 'number' || columnType.name === 'operation_stats') {
            return 0;
        }

        if (columnType.name === 'enum' && columnType.values?.length > 0) {
            return columnType.values[0].id || '';
        }

        if (columnType.name === 'unixtime') {
            return undefined;
        }

        if (columnType.name === 'operation_status') {
            return undefined;
        }

        return '';
    });

    const handleClear = () => onClear && onClear();
    const handleCancel = () => onCancel && onCancel();
    const handleSearch = () => onSearch && onSearch(operator, searchValue);

    return <Dialog open fullWidth onClose={handleCancel}>
        <DialogTitle>Search by {columnHeader?.name?.toLowerCase()}</DialogTitle>
        <DialogContent dividers>
            <ControlDialogContent
                columnHeader={columnHeader}
                operator={operator}
                searchValue={searchValue}
                onOperatorChange={setOperator}
                onSearchValueChange={setSearchValue} />
        </DialogContent>
        <DialogActions>
            {!!columnHeader.search && <Button
                size="small"
                variant="outlined"
                color="error"
                onClick={handleClear}
            >Clear</Button>}
            <Button
                size="small"
                variant="outlined"
                onClick={handleCancel}
            >Close</Button>
            <Button
                size="small"
                variant="contained"
                onClick={handleSearch}
            >Search</Button>
        </DialogActions>
    </Dialog>;
}