import {
    useState,
    useEffect
} from "react";

import {
    styled
} from '@mui/material/styles';

import {
    blue,
    grey
} from '@mui/material/colors';

import {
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

import LogsToolbar from './LogsToolbar';
import ColumnControl from "./column/Control";
import CellValue from './cell/Value';

const TableHeaderCell = styled(TableCell)(() => ({
    textWrap: 'nowrap'
}));

const TableRowStyled = styled(TableRow)(() => ({
    '&:nth-of-type(odd)': {
        backgroundColor: blue[50]
    },
    '&:nth-of-type(even)': {
        backgroundColor: grey[50]
    }
}));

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
    searchParams = [],
    breadcrumbs = []
}) {
    const [initialLoading, setInitialLoading] = useState(true);
    const [loading, setLoading] = useState(false);
    const [initialSearchParams] = useState(() => searchParams);
    const [table, setTable] = useState(DEFAULT_TABLE);

    useEffect(() => {
        const requestBody = {};

        if (initialSearchParams?.length > 0) {
            requestBody.search = initialSearchParams.reduce((result, initialSearchParam) => {
                result[initialSearchParam.key] = {
                    operator: 'equals',
                    value: initialSearchParam.value
                };
                return result;
            }, {});
        }

        setLoading(true);
        axios.post(url, requestBody)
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
    }, [url, initialSearchParams]);

    return <Stack spacing={1}>
        <GridItem>
            <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
        </GridItem>
        {(initialLoading || loading) && <LinearProgress />}
        {!initialLoading && <LogsToolbar
            table={table}
            url={url}
            loading={loading}
            setLoadingFunc={setLoading}
            setTableFunc={setTable} />}
        {!initialLoading && <TableContainer component={Paper}>
            <Table size="small">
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
                                return <TableHeaderCell align="left" key={columnHeader.id}>{columnHeader.name.toUpperCase()}</TableHeaderCell>;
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