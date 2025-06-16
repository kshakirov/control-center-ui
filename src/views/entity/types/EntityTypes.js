import {
    useMemo
} from 'react';

import {
    Stack,
    IconButton
} from "@mui/material";

import HardwareIcon from '@mui/icons-material/Hardware';
import HomeRepairServiceIcon from '@mui/icons-material/HomeRepairService';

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
        renderCell: ({ id, formattedValue }) => <Stack direction="row" spacing={0.25} alignItems="center">
            <Link to={`/entity-types/${id}`}>{formattedValue}</Link>
            <Link to={`/attributes?entityTypeId=${id}`}>
                <IconButton
                    size="small"
                    title="Open attributes"
                >
                    <HardwareIcon fontSize="inherit" />
                </IconButton>
            </Link>
            <Link to={`/attribute-sets?entityTypeId=${id}`}>
                <IconButton
                    size="small"
                    title="Open attribute sets"
                >
                    <HomeRepairServiceIcon fontSize="inherit" />
                </IconButton>
            </Link>
        </Stack>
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