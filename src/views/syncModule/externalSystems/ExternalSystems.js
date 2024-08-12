import {
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import DataGridWrapper from '../../common/simpleList/DataGridWrapper';

import systemTypeUtils from '../externalSystem/utils/systemType';

const SYSTEM_TYPES_AS_OPTIONS = Object.values(systemTypeUtils.TYPES);

const createColumns = () => [
    {
        type: 'number',
        field: 'id',
        headerName: 'ID',
        width: 90,
        renderCell: ({ id, formattedValue }) => <Link to={`/external-systems/${id}`}>{formattedValue}</Link>
    },
    {
        field: 'name',
        headerName: 'Name',
        minWidth: 400,
        flex: 1,
        renderCell: ({ id, formattedValue }) => <Link to={`/external-systems/${id}`}>{formattedValue}</Link>
    },
    {
        type: 'singleSelect',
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

    return <DataGridWrapper
        loading={loading}
        columns={columns}
        rows={externalSystems}
        breadcrumbs={breadcrumbs}
        newUrl="external-systems/new"
        newEntity="External system" />;
};