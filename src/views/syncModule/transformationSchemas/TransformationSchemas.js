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
    entityTypes = [],
    directions = []
) => {
    return [
        {
            type: dataListUtils.column.TYPES.NUMBER,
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
        }
    ];
};

export default function TransformationSchemas({
    title = 'Transformation schemas',
    menu,
    favoriteContext,
    loading = false,
    transformationSchemas = [],
    entityTypes = [],
    directions = []
}) {
    const columns = useMemo(() => createColumns(entityTypes, directions), [entityTypes, directions]);

    return <DataList
        title={title}
        menu={menu}
        favoriteContext={favoriteContext}
        loading={loading}
        columns={columns}
        rows={transformationSchemas}
        newUrl="transformation-schemas/new"
        newEntity="Transformation schema" />;
};