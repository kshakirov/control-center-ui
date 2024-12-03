import {
    useState,
    useCallback,
    useMemo
} from 'react';

import {
    Stack,
    Button,
    Switch,
    FormGroup,
    FormControlLabel
} from '@mui/material';

import {
    Add as AddIcon
} from '@mui/icons-material';

import OperationsSelectionDialog from './OperationsSelectionDialog';
import DNDListOperations from './dndList/DNDListOperations';
import TableOperations from './table/TableOperations';

export default function Operations({
    loading = false,
    disabled = false,
    syncOperation = {},
    operations = [],
    onChange = () => {}
}) {
    const [viewMode, setViewMode] = useState(false);

    const operationsAsMapById = useMemo(() => (operations || []).reduce((result, operation) => {
        result.set(operation.id, operation);
        return result;
    }, new Map()), [operations]);

    const selectedOperationIds = useMemo(() => syncOperation.operationIds || [], [syncOperation.operationIds]);

    const availableOperations = useMemo(
        () => operations.filter(operation => !selectedOperationIds.includes(operation.id)), [operations, selectedOperationIds]);

    const selectedOperations = useMemo(() => selectedOperationIds.map(selectedOperationId => operationsAsMapById.get(selectedOperationId) || ({
        id: selectedOperationId
    })), [selectedOperationIds, operationsAsMapById]);

    const [selectOperations, setSelectOperations] = useState(false);

    const changeMode = useCallback(() => setViewMode(viewMode => !viewMode), []);

    const changeOperations = useCallback((
        operationIds = []
    ) => {
        onChange({
            operationIds: [...new Set(operationIds)]
        });
    }, [onChange]);

    const add = useCallback(newOperationIds => changeOperations([
        ...selectedOperationIds,
        ...newOperationIds
    ]), [selectedOperationIds, changeOperations]);

    const remove = useCallback(
        id => changeOperations(selectedOperationIds.filter(selectedOperationId => selectedOperationId !== id)),
        [selectedOperationIds, changeOperations]);

    const reorder = useCallback((sourceIndex, destinationIndex) => {
        const newOperationIds = [
            ...selectedOperationIds
        ];

        const [operationIdsToMove] = newOperationIds.splice(sourceIndex, 1);
        newOperationIds.splice(destinationIndex, 0, operationIdsToMove);

        changeOperations(newOperationIds);
    }, [selectedOperationIds, changeOperations]);

    return <Stack spacing={1}>
        <Stack alignSelf="flex-start" alignItems="center" direction="row">
            <FormGroup>
                <FormControlLabel
                    control={<Switch size="small" />} 
                    label={viewMode ? 'View' : 'Edit'}
                    disabled={loading || disabled}
                    onChange={changeMode} />
            </FormGroup>
            {!viewMode && <Button
                size="small"
                variant="outlined"
                startIcon={<AddIcon fontSize="inherit" />}
                disabled={loading || disabled}
                onClick={() => setSelectOperations(true)}>Operation</Button>}
        </Stack>
        {!viewMode && <DNDListOperations
            loading={loading}
            disabled={disabled}
            operations={selectedOperations}
            onRemove={remove}
            onReorder={reorder} />}
        {viewMode && <TableOperations
            loading={loading}
            operations={selectedOperations} />}
        {selectOperations && <OperationsSelectionDialog
            operations={availableOperations}
            onSelect={add}
            onClose={() => setSelectOperations(false)} />}
    </Stack>;
}