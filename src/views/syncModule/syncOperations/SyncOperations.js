import {
    useState,
    useEffect,
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import axios from 'axios';

import DataGridWrapper from '../../common/simpleList/DataGridWrapper';

const createColumns = (
    pipes = [],
    entityTypes = [],
    directions = []
) => {
    return [
        {
            type: 'number',
            field: 'id',
            headerName: 'ID',
            width: 90,
            renderCell: ({ id, formattedValue }) => <Link to={`/sync-operations/${id}`}>{formattedValue}</Link>
        },
        {
            field: 'name',
            headerName: 'Name',
            minWidth: 400,
            flex: 1,
            renderCell: ({ id, formattedValue }) => <Link to={`/sync-operations/${id}`}>{formattedValue}</Link>
        },
        {
            type: 'singleSelect',
            field: 'pipeId',
            headerName: 'Pipe',
            width: 200,
            valueOptions: pipes,
            getOptionValue: pipe => pipe?.id,
            getOptionLabel: pipe => pipe?.name,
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
        },
        {
            type: 'boolean',
            field: 'scheduled',
            headerName: 'Scheduled',
            width: 100
        }
    ];
};

export default function SyncOperations({
    breadcrumbs = []
}) {
    const [syncOperationsLoading, setSyncOperationsLoading] = useState(true);
    const [syncOperations, setSyncOperations] = useState([]);
    const [pipes, setPipes] = useState([]);
    const [entityTypes, setEntityTypes] = useState([]);
    const [directions, setDirections] = useState([]);

    const columns = useMemo(
        () => createColumns(pipes, entityTypes, directions), [pipes, entityTypes, directions]);

    useEffect(() => {
        setSyncOperationsLoading(true);
        axios.get('/operations')
            .then(res => {
                setSyncOperations(res.data?.operations || []);
                setDirections(res.data?.directions || []);
                setEntityTypes(res.data?.entityTypes || []);
                setPipes(res.data?.pipes || []);
            })
            .catch(e => console.log(e))
            .finally(() => setSyncOperationsLoading(false));
    }, []);

    return <DataGridWrapper
        loading={syncOperationsLoading}
        columns={columns}
        rows={syncOperations}
        breadcrumbs={breadcrumbs}
        newUrl="sync-operations/new"
        newEntity="Sync operation" />;
};