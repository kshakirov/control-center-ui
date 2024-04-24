
import {
    useState,
    useEffect
} from "react";

import styled from "@emotion/styled";

import {
    Typography,
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Paper,
    Stack,
    LinearProgress
} from '@mui/material';

import axios from 'axios';

import PimsBreadcrumbs from "../../common/Breadcrumbs.js";
import GridItem from '../../common/GridItem.js';

import Pagination from '../../entity/product/catalog/./Pagination';

import SearchCriteria from './SearchCriteria';
import ColumnControl from "./column/Control";
import CellValue from './cell/Value';

const TableHeaderCell = styled(TableCell)(() => ({
    textWrap: 'nowrap'
}));

const TableRowStyled = styled(TableRow)`
    &:nth-of-type(odd) {
        background-color: #c4e0f9;
    }
    &:nth-of-type(even) {
        background-color: #77b2e0;
    }
    & > td {
        color: white;
    }
`;

const DEFAULT_TABLE = {
    columnHeaders: [],
    rows: [],
    pagination: {
        page: 0,
        rowsPerPage: 10,
        total: 0
    }
};

export default function OperationLog({
    url = '',
    breadcrumbs = []
}) {
    const [initialLoading, setInitialLoading] = useState(true);
    const [loading, setLoading] = useState(false);
    const [table, setTable] = useState(DEFAULT_TABLE);

    useEffect(() => {
        setLoading(true);
        axios.post(url, {})
            .then(({
                data
            }) => setTable({
                ...data
            }))
            .catch(e => console.log(e))
            .finally(() => {
                setInitialLoading(false);
                setLoading(false);
            });
    }, [url]);

    return <Stack spacing={1}>
        <GridItem>
            <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
        </GridItem>
        {(initialLoading || loading) && <LinearProgress />}
        {!initialLoading && <SearchCriteria
            table={table}
            url={url}
            setLoadingFunc={setLoading}
            setTableFunc={setTable} />}
        {!initialLoading && <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <Pagination table={table} setTableFunc={setTable} setLoadingFunc={setLoading} url={url} />
                    </TableRow>
                    <TableRow>
                        {table.columnHeaders.map(columnHeader => {
                            if (columnHeader.searchable) {
                                return <TableHeaderCell align="left" key={columnHeader.id}>
                                    <ColumnControl
                                        columnId={columnHeader.id}
                                        columnType={columnHeader.type}
                                        columnName={columnHeader.name}
                                        table={table}
                                        url={url}
                                        setLoadingFunc={setLoading}
                                        setTableFunc={setTable} />
                                </TableHeaderCell>;
                            } else {
                                return <TableHeaderCell align="left" key={columnHeader.id}>
                                    <Typography variant="body1" gutterBottom>{columnHeader.name.toUpperCase()}</Typography>
                                </TableHeaderCell>;
                            }
                        })}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {table.rows.map(row => (
                        <TableRowStyled
                            sx={{
                                '&:last-child td, &:last-child th': {
                                    border: 0
                                }
                            }}
                        >
                            {row.map(cell => <TableCell
                                component="th"
                                scope="row"
                                align="left"
                            >
                                <CellValue cell={cell} />
                            </TableCell>)}
                        </TableRowStyled>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>}
    </Stack>;
}