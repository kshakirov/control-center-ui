import {
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import SimpleList from '../../common/simpleList/SimpleList';

const createColumns = (
    entityTypes = [],
    directions = []
) => {
    return [
        {
            type: 'number',
            field: 'id',
            headerName: 'ID',
            width: 90,
            renderCell: ({ id, formattedValue }) => <Link to={`/transformation-schemas/${id}`}>{formattedValue}</Link>
        },
        {
            field: 'name',
            headerName: 'Name',
            renderCell: ({ id, formattedValue }) => <Link to={`/transformation-schemas/${id}`}>{formattedValue}</Link>
        },
        {
            type: 'singleSelect',
            field: 'entityTypeId',
            headerName: 'Entity type',
            width: 200,
            valueOptions: entityTypes,
            getOptionValue: entityType => entityType?.id,
            getOptionLabel: entityType => entityType?.name,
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

export default function TransformationSchemas({
    breadcrumbs = [],
    loading = false,
    transformationSchemas = [],
    entityTypes = [],
    directions = []
}) {
    const columns = useMemo(() => createColumns(entityTypes, directions), [entityTypes, directions]);

    return <SimpleList
        loading={loading}
        columns={columns}
        rows={transformationSchemas}
        breadcrumbs={breadcrumbs}
        newUrl="transformation-schemas/new"
        newEntity="Transformation schema" />;
};