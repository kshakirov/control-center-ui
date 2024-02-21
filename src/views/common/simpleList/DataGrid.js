import * as React from 'react';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';

export default function PimsDataGrid({
    loading = false,
    columns = [],
    rows = []
}) {
    return <div style={{ width: '100%' }}>
        <DataGrid
            autoHeight
            loading={loading}
            columns={columns || []}
            rows={rows || []}
            initialState={{
                pagination: {
                    paginationModel: {
                        pageSize: 10,
                        page: 0
                    },
                },
            }}
            pageSizeOptions={[10, 25, 50]}
            slots={{ toolbar: GridToolbar }}
        />
    </div>;
}
