import {
    useState
} from 'react';

import {
    Link
} from "react-router-dom";

import {
    Button,
    Stack
} from "@mui/material";

import PimsBreadcrumbs from "../Breadcrumbs.js";
import GridItem from "../GridItem";

import PimsDataGrid, {
    DEFAULT_PAGINATION
} from './DataGrid.js';

export default function PimsDataGridWrapper({
    loading = false,
    initialState = {},
    columns = [],
    rows = [],
    breadcrumbs,
    newUrl, newEntity,
    slots = {
        topComponents: {
            left: [],
            right: []
        }
    }
}) {
    const showTopBar = slots?.topComponents?.left?.length || newUrl?.length || slots?.topComponents?.left?.right;

    const [pagination, setPagination] = useState(() => DEFAULT_PAGINATION);

    return <Stack spacing={2}>
        <GridItem>
            <PimsBreadcrumbs breadcrumbs={breadcrumbs} />
        </GridItem>
        {showTopBar && <GridItem>
            <Stack direction="row" spacing={2}>
                {slots?.topComponents?.left || []}
                {newUrl?.length && <Button
                    key="new-element"
                    variant="contained"
                    color="primary"
                    component={Link}
                    sx={{
                        whiteSpace: 'nowrap'
                    }}
                    to={`/${newUrl}`}>{newEntity ? `NEW ${newEntity}` : 'NEW'}</Button>}
                {slots?.topComponents?.right || []}
            </Stack>
        </GridItem>}
        <GridItem>
            <PimsDataGrid
                loading={loading}
                initialState={initialState}
                columns={columns}
                rows={rows}
                pagination={pagination}
                onPaginationChange={setPagination} />
        </GridItem>
    </Stack>;
}
