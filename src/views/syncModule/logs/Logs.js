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
    Container,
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

import AppBar from "../../common/appBar/AppBar";
import LineSeparator from "../../common/LineSeparator";
import Pagination from '../../entity/product/catalog/Pagination';

import LogsToolbar from './LogsToolbar';
import HeaderCell from "./column/HeaderCell";
import Cell from './cell/Cell';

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
    title = 'Logs',
    menu,
    url = '',
    searchParams = []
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

    return <Stack spacing={1} marginBottom={1}>
        <AppBar menu={menu} />
        <Container maxWidth={false}>
            <Paper>
                <Stack spacing={1} paddingTop={1} paddingBottom={1}>
                    {!initialLoading && <LogsToolbar
                        table={table}
                        title={title}
                        url={url}
                        loading={loading}
                        setLoadingFunc={setLoading}
                        setTableFunc={setTable} />}
                    {(initialLoading || loading) && <LinearProgress />}
                    {!initialLoading && <LineSeparator>
                        <TableContainer>
                            <Table size="small">
                                <TableHead>
                                    <TableRow>
                                        <Pagination table={table} setTableFunc={setTable} setLoadingFunc={setLoading} url={url} />
                                    </TableRow>
                                    <TableRow>
                                        {table.columnHeaders.map(columnHeader => <HeaderCell
                                            key={columnHeader.id}
                                            disabled={loading}
                                            columnHeader={columnHeader}
                                            table={table}
                                            url={url}
                                            setLoadingFunc={setLoading}
                                            setTableFunc={setTable} />)}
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
                                                <Cell cell={cell} />
                                            </TableCell>)}
                                        </TableRowStyled>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </LineSeparator>}
                </Stack>
            </Paper>
        </Container>
    </Stack>;
}