import {
    useCallback,
} from 'react';

import {
    TextField
} from '@mui/material';

import OperatorSelect, {
    TYPES
} from './OperatorSelect';
import EnumValueSelect from './EnumValueSelect';
import DateTimeSelect from './DateTimeSelect';

export default function ControlDialogContent({
    columnHeader = {},
    operator = '',
    searchValue,
    onOperatorChange = () => {},
    onSearchValueChange = () => {}
}) {
    const handleOperatorChange = useCallback(
        operator => onOperatorChange && onOperatorChange(operator), [onOperatorChange]);
    const handleSearchValueChange = useCallback(
        searchValue => onSearchValueChange && onSearchValueChange(searchValue), [onSearchValueChange]);

    switch (columnHeader.type?.name || 'undefined') {
        case 'string':
            return <>
                <OperatorSelect
                    type={TYPES.STRING.id}
                    operator={operator}
                    setOperatorFunc={handleOperatorChange} />
                <TextField
                    fullWidth
                    autoFocus
                    margin="dense"
                    type="text"
                    variant="standard"
                    defaultValue={searchValue}
                    onChange={event => handleSearchValueChange(event.target.value)}
                />
            </>;
        case 'number':
        case 'operation_stats':
            return <>
                <OperatorSelect
                    type={TYPES.NUMBER.id}
                    operator={operator}
                    setOperatorFunc={handleOperatorChange} />
                <TextField
                    fullWidth
                    autoFocus
                    margin="dense"
                    type="number"
                    variant="standard"
                    defaultValue={searchValue}
                    onChange={event => handleSearchValueChange(event.target.value)}
                />
            </>;
        case 'enum':
            return <EnumValueSelect
                values={columnHeader.type?.values || []}
                enumValue={searchValue}
                setEnumValueFunc={handleSearchValueChange} />;
        case 'unixtime':
            return <DateTimeSelect
                defaultRange={searchValue}
                setOperatorFunc={handleOperatorChange}
                setSearchValueFunc={handleSearchValueChange} />;
        default:
            return <TextField
                autoFocus
                fullWidth
                margin="dense"
                type="text"
                variant="standard"
                defaultValue={searchValue}
                onChange={event => handleSearchValueChange(event.target.value)}
            />;
    }
}