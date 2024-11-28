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
    entityTypes = [],
    directions = []
) => {
    return [
        {
            type: simpleListUtils.column.TYPES.NUMBER,
            field: 'id',
            headerName: 'ID',
            width: 130,
            renderCell: ({ id, formattedValue }) => <Link to={`/transformation-schemas/${id}`}>{formattedValue}</Link>
        },
        {
            field: 'name',
            headerName: 'Name',
            minWidth: 200,
            maxWidth: 500,
            renderCell: ({ id, formattedValue }) => <Link to={`/transformation-schemas/${id}`}>{formattedValue}</Link>
        },
        {
            type: simpleListUtils.column.TYPES.SINGLE_SELECT,
            field: 'entityTypeId',
            headerName: 'Entity type',
            width: 200,
            valueOptions: entityTypes,
            getOptionValue: entityType => entityType?.id,
            getOptionLabel: entityType => entityType?.name,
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