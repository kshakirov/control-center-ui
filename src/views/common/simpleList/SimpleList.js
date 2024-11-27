import {
    Link
} from "react-router-dom";

import {
    Button,
    Stack
} from "@mui/material";

import Breadcrumbs from "../Breadcrumbs.js";
import GridItem from "../GridItem";
import DataTable from '../dataTable/DataTableClient';

import dataTableColumnUtils from '../dataTable/utils/column';
import dataTableRowUtils from '../dataTable/utils/row';

export default function SimpleList({
    size = 'small',
    loading = false,
    columns = dataTableColumnUtils.DEFAULT_ALL,
    rows = dataTableRowUtils.DEFAULT_ALL,
    breadcrumbs = [],
    newUrl,
    newEntity,
    slots = {
        topComponents: {
            left: [],
            right: []
        }
    }
}) {
    const showTopBar = slots?.topComponents?.left?.length || newUrl?.length || slots?.topComponents?.left?.right;

    return <Stack spacing={1}>
        <GridItem>
            <Breadcrumbs breadcrumbs={breadcrumbs} />
        </GridItem>
        {showTopBar && <GridItem>
            <Stack direction="row" spacing={1}>
                {slots?.topComponents?.left || []}
                {newUrl?.length && <Button
                    key="new-element"
                    variant="contained"
                    color="primary"
                    size={size}
                    component={Link}
                    sx={{
                        textWrap: 'nowrap'
                    }}
                    to={`/${newUrl}`}>{newEntity ? `NEW ${newEntity}` : 'NEW'}</Button>}
                {slots?.topComponents?.right || []}
            </Stack>
        </GridItem>}
        <DataTable
            size={size}
            loading={loading}
            columns={columns}
            rows={rows} />
    </Stack>;
}
