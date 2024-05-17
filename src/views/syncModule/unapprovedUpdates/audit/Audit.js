import {
    useMemo
} from 'react';

import DataGrid from '../../../common/simpleList/DataGrid';

import createTableModel from './createTableModel';

export default function Audit({
    loading = false,
    audit = {},
    onPaginationChange = () => {}
}) {
    const tableModel = useMemo(() => createTableModel(audit), [audit]);

    return <DataGrid
        server
        loading={loading}
        columns={tableModel.columns}
        columnGrouping={tableModel.groups}
        rows={tableModel.rows}
        rowCount={tableModel.rowCount}
        pagination={tableModel.pagination}
        onPaginationChange={onPaginationChange} />;
};