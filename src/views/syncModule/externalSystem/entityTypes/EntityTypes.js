import {
    useState,
    useMemo,
    useCallback
} from 'react';

import {
    Box,
    Stack,
    Button
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

import {
    GridActionsCellItem
} from '@mui/x-data-grid';

import DataGrid, {
    DEFAULT_PAGINATION
} from '../../../common/simpleList/DataGrid';

import AddDialog from './AddDialog';
import EditDialog from './EditDialog';
import DeleteDialog from './DeleteDialog';

const createColumns = (
    disabled = false,
    onSelect  = () => {},
    onDelete = () => {}
) => [
    {
        type: 'number',
        field: 'id',
        headerName: 'ID',
        width: 90
    },
    {
        field: 'name',
        headerName: 'Name',
        flex: 1
    },
    {
        field: 'actions',
        type: 'actions',
        getActions: ({
            id
        }) => [
            <GridActionsCellItem
                disabled={disabled}
                icon={<EditIcon color="info" />}
                label="Edit"
                onClick={() => onSelect(id)} />,
            <GridActionsCellItem
                disabled={disabled}
                icon={<DeleteIcon color="error" />}
                label="Delete"
                onClick={() => onDelete(id)} />
        ]
    }
];

export default function EntityTypes({
    loading = false,
    disabled = false,
    externalSystem = {},
    entityTypes = [],
    validationState = {},
    onChange = () => {}
}) {
    const [pagination, setPagination] = useState(() => DEFAULT_PAGINATION);
    const [adding, setAdding] = useState(false);
    const [editing, setEditing] = useState(undefined);
    const [deleting, setDeleting] = useState(undefined);

    const availableEntityTypes = useMemo(() => {
        const usedentityTypeIds = new Set(externalSystem.entityTypes?.map(entityType => entityType.id) || []);

        return entityTypes.filter(entityType => !usedentityTypeIds.has(entityType.id));
    }, [entityTypes, externalSystem.entityTypes])

    const doAdd = useCallback(entityType => {
        setAdding(false);
        setEditing({
            id: entityType.id,
            name: entityType.name
        });
    }, []);

    const startEditing = useCallback(
        entityTypeId => setEditing(externalSystem.entityTypes?.find(entitytype => entitytype.id === entityTypeId)), [externalSystem.entityTypes]);

    const doEdit = useCallback(entityType => {
        setEditing(undefined);

        onChange(({
            entityTypes = []
        }) => {
            const newEntityTypes = entityTypes ? [
                ...entityTypes
            ] : [];

            const entityTypeId = newEntityTypes.findIndex(newEntityType => newEntityType.id === entityType.id);
            if (entityTypeId >= 0) {
                newEntityTypes[entityTypeId] = entityType;
            } else {
                newEntityTypes.push(entityType);
            }

            return {
                entityTypes: newEntityTypes
            };
        });
    }, [onChange]);

    const startDeliting = useCallback(
        entityTypeId => setDeleting(externalSystem.entityTypes?.find(entitytype => entitytype.id === entityTypeId)), [externalSystem.entityTypes]);

    const doDelete = useCallback(entityTypeForDelete => {
        setDeleting(undefined);

        onChange(({
            entityTypes = []
        }) => ({
            entityTypes: (entityTypes || []).filter(entityType => entityType.id !== entityTypeForDelete.id)
        }));
    }, [onChange]);

    const columns = useMemo(
        () => createColumns(disabled || loading, startEditing, startDeliting), [disabled, loading, startEditing, startDeliting]);

    return <>
        <Stack spacing={1}>
            <Box alignSelf="flex-start">
                <Button
                    startIcon={<AddIcon />}
                    disabled={loading || disabled}
                    onClick={() => setAdding(true)}>Entity type</Button>
            </Box>
            <DataGrid
                loading={loading}
                columns={columns}
                rows={externalSystem.entityTypes || []}
                pagination={pagination}
                onPaginationChange={setPagination} />
        </Stack>
        {adding && <AddDialog
            entityTypes={availableEntityTypes}
            onAdd={doAdd}
            onClose={() => setAdding(false)} />}
        {editing && <EditDialog
            type={externalSystem.type}
            entityType={editing}
            onSave={doEdit}
            onClose={() => setEditing(undefined)} />}
        {deleting && <DeleteDialog
            entityType={deleting}
            onDelete={doDelete}
            onClose={() => setDeleting(undefined)} />}
    </>;
};