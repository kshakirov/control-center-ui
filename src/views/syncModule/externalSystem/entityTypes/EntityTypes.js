import {
    useState,
    useMemo,
    useCallback
} from 'react';

import {
    Button
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

import DataTable, {
    utils as dataTableUtils
} from '../../../common/dataTable/DataTableClient';

import AddDialog from './AddDialog';
import EditDialog from './EditDialog';
import DeleteDialog from './DeleteDialog';

const createColumns = (
    onSelect  = () => {},
    onDelete = () => {}
) => [
    {
        type: dataTableUtils.column.TYPES.NUMBER,
        field: 'id',
        headerName: 'ID',
        width: 130
    },
    {
        field: 'name',
        headerName: 'Name',
    },
    {
        type: dataTableUtils.column.TYPES.ACTIONS,
        field: 'actions',
        width: 100,
        getActions: ({
            id
        }) => [
            {
                icon: <EditIcon fontSize="inherit" color="info" />,
                label: 'Edit',
                onClick: () => onSelect(id)
            }, {
                icon: <DeleteIcon fontSize="inherit" color="error" />,
                label: 'Delete',
                onClick: () => onDelete(id)
            }
        ]
    }
];

export default function EntityTypes({
    loading = false,
    disabled = false,
    externalSystem = {},
    entityTypes = [],
    onChange = () => {}
}) {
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
        () => createColumns(startEditing, startDeliting), [startEditing, startDeliting]);

    const dataTableSlots = {
        navigation: [
            <Button
                key="add"
                size="small"
                variant="outlined"
                startIcon={<AddIcon fontSize="inherit" />}
                disabled={loading || disabled}
                onClick={() => setAdding(true)}
            >Entity type</Button>
        ]
    };

    return <>
        <DataTable
            loading={loading}
            disabled={disabled}
            columns={columns}
            rows={externalSystem.entityTypes || []}
            slots={dataTableSlots} />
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