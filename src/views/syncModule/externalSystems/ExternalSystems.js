import {
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import SimpleList, {
    utils as simpleListUtils
} from '../../common/simpleList/SimpleList';

import systemTypeUtils from '../externalSystem/utils/systemType';

const SYSTEM_TYPES_AS_OPTIONS = Object.values(systemTypeUtils.TYPES);

const createColumns = () => [
    {
        type: simpleListUtils.column.TYPES.NUMBER,
        field: 'id',
        headerName: 'ID',
        width: 130,
        renderCell: ({ id, formattedValue }) => <Link to={`/external-systems/${id}`}>{formattedValue}</Link>
    },
    {
        field: 'name',
        headerName: 'Name',
        minWidth: 400,
        renderCell: ({ id, formattedValue }) => <Link to={`/external-systems/${id}`}>{formattedValue}</Link>
    },
    {
        type: simpleListUtils.column.TYPES.SINGLE_SELECT,
        field: 'type',
        headerName: 'System type',
        width: 200,
        valueOptions: SYSTEM_TYPES_AS_OPTIONS,
        getOptionValue: systemType => systemType?.id,
        getOptionLabel: systemType => systemType?.name,
    }
];

export default function ExternalSystems({
    breadcrumbs = [],
    loading = false,
    externalSystems = []
}) {
    const columns = useMemo(() => createColumns(), []);

    return <SimpleList
        loading={loading}
        columns={columns}
        rows={externalSystems}
        breadcrumbs={breadcrumbs}
        newUrl="external-systems/new"
        newEntity="External system" />;
};