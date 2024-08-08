import {
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import DataGridWrapper from '../../common/simpleList/DataGridWrapper';

const createColumns = (
    sourceSystems = [],
    targetSystems = [],
    directions = []
) => {
    return [
        {
            type: 'number',
            field: 'id',
            headerName: 'ID',
            width: 90,
            renderCell: ({ id, formattedValue }) => <Link to={`/pipes/${id}`}>{formattedValue}</Link>
        },
        {
            field: 'name',
            headerName: 'Name',
            minWidth: 400,
            flex: 1,
            renderCell: ({ id, formattedValue }) => <Link to={`/pipes/${id}`}>{formattedValue}</Link>
        },
        {
            type: 'singleSelect',
            field: 'sourceSystemId',
            headerName: 'Source',
            width: 150,
            valueOptions: sourceSystems,
            getOptionValue: system => system?.id,
            getOptionLabel: system => system?.name,
        },
        {
            type: 'singleSelect',
            field: 'targetSystemId',
            headerName: 'Target',
            width: 150,
            valueOptions: targetSystems,
            getOptionValue: system => system?.id,
            getOptionLabel: system => system?.name,
        },
        {
            type: 'singleSelect',
            field: 'direction',
            headerName: 'Direction',
            width: 100,
            valueOptions: directions
        }
    ];
};

export default function Pipes({
    breadcrumbs = [],
    loading = false,
    pipes = [],
    sourceSystems = [],
    targetSystems = [],
    directions = []
}) {
    const columns = useMemo(
        () => createColumns(sourceSystems, targetSystems, directions),[sourceSystems, targetSystems, directions]);

    return <DataGridWrapper
        loading={loading}
        columns={columns}
        rows={pipes}
        breadcrumbs={breadcrumbs}
        newUrl="pipes/new"
        newEntity="Pipe" />;
};