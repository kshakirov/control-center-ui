import {
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import SimpleList, {
    utils as simpleListUtils
} from '../../common/simpleList/SimpleList';

const createColumns = (
    sourceSystems = [],
    targetSystems = [],
    directions = []
) => {
    return [
        {
            type: simpleListUtils.column.TYPES.NUMBER,
            field: 'id',
            headerName: 'ID',
            width: 130,
            renderCell: ({ id, formattedValue }) => <Link to={`/pipes/${id}`}>{formattedValue}</Link>
        },
        {
            field: 'name',
            headerName: 'Name',
            minWidth: 400,
            renderCell: ({ id, formattedValue }) => <Link to={`/pipes/${id}`}>{formattedValue}</Link>
        },
        {
            type: simpleListUtils.column.TYPES.SINGLE_SELECT,
            field: 'sourceSystemId',
            headerName: 'Source',
            width: 150,
            valueOptions: sourceSystems,
            getOptionValue: system => system?.id,
            getOptionLabel: system => system?.name,
        },
        {
            type: simpleListUtils.column.TYPES.SINGLE_SELECT,
            field: 'targetSystemId',
            headerName: 'Target',
            width: 150,
            valueOptions: targetSystems,
            getOptionValue: system => system?.id,
            getOptionLabel: system => system?.name,
        },
        {
            type: simpleListUtils.column.TYPES.SINGLE_SELECT,
            field: 'direction',
            headerName: 'Direction',
            width: 130,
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

    return <SimpleList
        loading={loading}
        columns={columns}
        rows={pipes}
        breadcrumbs={breadcrumbs}
        newUrl="pipes/new"
        newEntity="Pipe" />;
};