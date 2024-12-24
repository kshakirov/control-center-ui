import {
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import DataList, {
    utils as dataListUtils
} from '../../container/DataList';

const createColumns = () => [
    {
        field: 'id',
        headerName: 'ID',
        width: 130,
        renderCell: ({ id, formattedValue }) => <Link to={`/entity-types/${id}`}>{formattedValue}</Link>
    },
    {
        field: 'name',
        headerName: 'Name',
        minWidth: 150,
        renderCell: ({ id, formattedValue }) => <Link to={`/entity-types/${id}`}>{formattedValue}</Link>
    },
    {
        type: dataListUtils.column.TYPES.BOOLEAN,
        field: 'defaultType',
        headerName: 'Default',
        width: 130
    }
];

export default function EntityTypes({
    title = 'Entity types',
    menu,
    favoriteContext,
    loading = false,
    entityTypes = []
}) {
    const columns = useMemo(() => createColumns(), []);

    return <DataList
        title={title}
        menu={menu}
        favoriteContext={favoriteContext}
        loading={loading}
        columns={columns}
        rows={entityTypes}
        newUrl="entity-types/new"
        newEntity="Entity type" />;
};