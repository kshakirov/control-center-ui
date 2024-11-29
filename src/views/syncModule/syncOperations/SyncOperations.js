import {
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import DataList, {
    utils as dataListUtils
} from '../../container/DataList';

const createColumns = (
    pipes = [],
    entityTypes = [],
    directions = []
) => {
    return [
        {
            type: dataListUtils.column.TYPES.NUMBER,
            field: 'id',
            headerName: 'ID',
            width: 130,
            renderCell: ({ id, formattedValue }) => <Link to={`/sync-operations/${id}`}>{formattedValue}</Link>
        },
        {
            field: 'name',
            headerName: 'Name',
            minWidth: 200,
            maxWidth: 500,
            renderCell: ({ id, formattedValue }) => <Link to={`/sync-operations/${id}`}>{formattedValue}</Link>
        },
        {
            type: dataListUtils.column.TYPES.SINGLE_SELECT,
            field: 'pipeId',
            headerName: 'Pipe',
            width: 200,
            valueOptions: pipes,
            getOptionValue: pipe => pipe?.id,
            getOptionLabel: pipe => pipe?.name,
        },
        {
            type: dataListUtils.column.TYPES.SINGLE_SELECT,
            field: 'entityTypeId',
            headerName: 'Entity type',
            width: 200,
            valueOptions: entityTypes,
            getOptionValue: entityType => entityType?.id,
            getOptionLabel: entityType => entityType?.name,
        },
        {
            type: dataListUtils.column.TYPES.SINGLE_SELECT,
            field: 'direction',
            headerName: 'Direction',
            width: 130,
            valueOptions: directions
        },
        {
            type: dataListUtils.column.TYPES.BOOLEAN,
            field: 'scheduled',
            headerName: 'Scheduled',
            width: 150
        }
    ];
};

export default function SyncOperations({
    title = 'Sync operations',
    menu,
    loading = false,
    syncOperations = [],
    pipes = [],
    entityTypes = [],
    directions = []
}) {
    const columns = useMemo(
        () => createColumns(pipes, entityTypes, directions), [pipes, entityTypes, directions]);

    return <DataList
        title={title}
        menu={menu}
        loading={loading}
        columns={columns}
        rows={syncOperations}
        newUrl="sync-operations/new"
        newEntity="Sync operation" />;
};