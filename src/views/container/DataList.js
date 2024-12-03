import {
    Link
} from "react-router-dom";

import {
    Box,
    Container,
    Stack,
    Typography,
    Button
} from "@mui/material";

import AddIcon from '@mui/icons-material/Add';

import AppBar from "../common/AppBar";

import DataTable, {
    utils as dataTableUtils
} from '../common/dataTable/DataTableClient';

const DEFAULT_SLOTS = {
    topComponents: {
        left: [],
        right: []
    }
};

export {
    dataTableUtils as utils
};

export default function DataList({
    size = 'small',
    title = 'List',
    menu,
    loading = false,
    columns = dataTableUtils.column.DEFAULT_ALL,
    rows = dataTableUtils.row.DEFAULT_ALL,
    defaultSorts = dataTableUtils.sort.DEFAULT_ALL,
    newUrl,
    slots = DEFAULT_SLOTS
}) {
    const dataTableSlots = {
        navigation: [
            <Typography
                key="title"
                variant="h5"
            >{title}</Typography>,
            ...(slots?.topComponents?.left || []),
            newUrl?.length && <Button
                key="new-element"
                variant="contained"
                color="primary"
                startIcon={<AddIcon fontSize="inherit" />}
                size={size}
                component={Link}
                sx={{
                    textWrap: 'nowrap'
                }}
                to={`/${newUrl}`}>New</Button>,
            ...(slots?.topComponents?.right || []),
        ]
    };

    return <Stack spacing={1} marginBottom={1}>
        <AppBar menu={menu} />
        <Box>
            <Container maxWidth={false}>
                <DataTable
                    size={size}
                    loading={loading}
                    columns={columns}
                    rows={rows}
                    defaultSorts={defaultSorts}
                    slots={dataTableSlots} />
            </Container>
        </Box>
    </Stack>;
}
