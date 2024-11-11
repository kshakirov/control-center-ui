import {
    DataGrid,
    GridToolbar
} from '@mui/x-data-grid';

const PAGE_SIZES = [10, 25, 50];

const DEFAULT_PAGINATION = {
    pageSize: PAGE_SIZES[0],
    page: 0,
};

export {
    PAGE_SIZES,
    DEFAULT_PAGINATION
};

export default function PimsDataGrid({
    density = 'standard',
    server = false,
    loading = false,
    initialState = {},
    columns = [],
    columnGrouping = undefined,
    getRowId,
    rows = [],
    rowCount = -1,
    pagination = DEFAULT_PAGINATION,
    onPaginationChange = () => {}
}) {
    const safeRows = rows || [];

    return <div style={{ width: '100%' }}>
        <DataGrid
            density={density}
            experimentalFeatures={{
                columnGrouping: !!columnGrouping
            }}
            autoHeight
            loading={loading}
            initialState={initialState}
            columns={columns || []}
            columnGroupingModel={columnGrouping}
            getRowId={getRowId}
            rows={safeRows}
            {...(server && {
                rowCount: rowCount < 0 ? safeRows.length : rowCount,
                paginationMode: 'server'
            })}
            paginationModel={pagination || DEFAULT_PAGINATION}
            onPaginationModelChange={paginationModel => onPaginationChange && onPaginationChange(paginationModel)}
            pageSizeOptions={PAGE_SIZES}
            slots={{
                toolbar: GridToolbar
            }}
        />
    </div>;
}
