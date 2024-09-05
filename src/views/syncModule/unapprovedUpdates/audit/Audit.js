import {
    useState,
    useMemo,
    useCallback
} from 'react';

import DataGrid from '../../../common/simpleList/DataGrid';

import AuditDetailsDialog from './AuditDetailsDialog';

import createTableModel from './createTableModel';

export default function Audit({
    loading = false,
    audit = {},
    onPaginationChange = () => {},
    onAccept = () => Promise.resolve(),
    onReject = () => Promise.resolve()
}) {
    const [auditDetailsForShow, setAuditDetailsForShow] = useState(undefined);

    const openAuditDetails = useCallback((field, cell) => setAuditDetailsForShow({
        field,
        cell
    }), []);

    const closeAuditDetails = useCallback(() => setAuditDetailsForShow(undefined), []);

    const tableModel = useMemo(
        () => createTableModel(audit, openAuditDetails, onAccept, onReject), [audit, openAuditDetails, onAccept, onReject]);

    return <>
        <DataGrid
            server
            loading={loading}
            columns={tableModel.columns}
            columnGrouping={tableModel.groups}
            rows={tableModel.rows}
            rowCount={tableModel.rowCount}
            pagination={tableModel.pagination}
            onPaginationChange={onPaginationChange} />
        {auditDetailsForShow && <AuditDetailsDialog
            field={auditDetailsForShow.field}
            cell={auditDetailsForShow.cell}
            onClose={closeAuditDetails} />}
    </>;
};