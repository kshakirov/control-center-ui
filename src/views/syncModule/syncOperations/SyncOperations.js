import {
    useState,
    useEffect,
    useMemo
} from 'react';

import {
    Link
} from 'react-router-dom';

import axios from 'axios';

import SimpleList, {
    utils as simpleListUtils
} from '../../common/simpleList/SimpleList';

const createColumns = (
    pipes = [],
    entityTypes = [],
    directions = []
) => {
    return [
        {
            type: simpleListUtils.column.TYPES.NUMBER,
            field: 'id',
            headerName: 'ID',
            width: 130,
            renderCell: ({ id, formattedValue }) => <Link to={`/sync-operations/${id}`}>{formattedValue}</Link>
        },
        {
            field: 'name',
            headerName: 'Name',
            minWidth: 200,
            maxWidth: 500,
            renderCell: ({ id, formattedValue }) => <Link to={`/sync-operations/${id}`}>{formattedValue}</Link>
        },
        {
            type: simpleListUtils.column.TYPES.SINGLE_SELECT,
            field: 'pipeId',
            headerName: 'Pipe',
            width: 200,
            valueOptions: pipes,
            getOptionValue: pipe => pipe?.id,
            getOptionLabel: pipe => pipe?.name,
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
        },
        {
            type: simpleListUtils.column.TYPES.BOOLEAN,
            field: 'scheduled',
            headerName: 'Scheduled',
            width: 150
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

    return <SimpleList
        loading={syncOperationsLoading}
        columns={columns}
        rows={syncOperations}
        breadcrumbs={breadcrumbs}
        newUrl="sync-operations/new"
        newEntity="Sync operation" />;
};