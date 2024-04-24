import {
    useState,
} from 'react';

import axios from 'axios';

import {
    Tooltip,
    TextField,
    Button,
    Dialog,
    DialogTitle,
    DialogActions,
    DialogContent,
    DialogContentText
} from '@mui/material';

import SearchIcon from '@mui/icons-material/Search';

import OperatorSelect from './OperatorSelect';
import EnumValueSelect from './EnumValueSelect';
import DateTimeSelect from './DateTimeSelect';

const createSearchRequestBody = (id, table, value, operator) => {
    console.log(`createSearchRequestBody: ${id}, ${value}`);
    
    let requestTable = {
        ...table,
        rows: [],
        pagination: table.pagination
    };

    requestTable.pagination.page = 0;

    requestTable.columnHeaders = table.columnHeaders.map(columnHeader => {
        if (columnHeader.id === id) {
            if (columnHeader.hasOwnProperty("search")) {
                columnHeader.search.value = value;
                columnHeader.search.operator = operator;
            } else {
                columnHeader.search = {
                    value: value,
                    operator: operator
                };
            }
            return columnHeader;
        } else {
            return columnHeader;
        }
    });

    console.log(requestTable);

    return requestTable;
}

export default function ColumnControl({
    columnId = '',
    columnType = {},
    columnName = '',
    table = {},
    url = '',
    setLoadingFunc = () => {},
    setTableFunc = () => {}
}) {
    const [open, setOpen] = useState(false);
    const [searchValue, setSearchValue] = useState(() => {
        if (columnType.name === 'enum') {
            return columnType.values && columnType.values.length > 0 ? columnType.values[0].id : '';
        }

        return '';
    });
    const [operator, setOperator] = useState('equals');

    const handleClickOpen = () => setOpen(true);
    const handleCancel = () => setOpen(false);

    const handleClose = () => {
        setOpen(false);
        setLoadingFunc(true);
        return axios.post(url, createSearchRequestBody(columnId, table, searchValue, operator))
            .then(({
                data
            }) => setTableFunc({
                ...data
            }))
            .catch(e => console.log(e))
            .finally(() => setLoadingFunc(false));
    };

    const handleSearchInput = (evt) => {
        setSearchValue(evt.target.value);
    };

    return <>
        <Tooltip title="Search">
            <Button
                fullWidth
                variant="outlined"
                startIcon={<SearchIcon />}
                onClick={handleClickOpen}>{columnName}</Button>
        </Tooltip>
        <Dialog open={open} onClose={handleCancel} fullWidth PaperProps={{ sx: { width: "50%", height: "60%" } }}>
            <DialogTitle>Search</DialogTitle>
            <DialogContent>
                <DialogContentText>{columnName}</DialogContentText>
                {columnType.name === "string" && <OperatorSelect operator={operator} setOperatorFunc={setOperator} />}
                {columnType.name !== "unixtime" && columnType.name !== "enum" &&
                    <TextField
                        autoFocus
                        margin="dense"
                        id="name"
                        type="text"
                        fullWidth
                        variant="standard"
                        onChange={handleSearchInput}
                    />
                }
                {columnType.name === "enum" && <EnumValueSelect values={columnType.values} enumValue={searchValue} setEnumValueFunc={setSearchValue} />}
                {columnType.name === "unixtime" && <DateTimeSelect setSearchValueFunc={setSearchValue} setOperatorFunc={setOperator} />}
            </DialogContent>
            <DialogActions>
                <Button onClick={handleCancel}>Cancel</Button>
                <Button variant="outlined" onClick={handleClose}>Search</Button>
            </DialogActions>
        </Dialog>
    </>;
}