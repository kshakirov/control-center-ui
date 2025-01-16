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
    FormControlLabel,
    FormHelperText
} from '@mui/material';

import {
    Add as AddIcon
} from '@mui/icons-material';

import TransformationSchemasSelectionDialog from './TransformationSchemasSelectionDialog';
import DNDListTransformationSchemas from './dndList/DNDListTransformationSchemas';
import TableTransformationSchemas from './table/TableTransformationSchemas';

import schemaUtils from '../../utils/schema';

export default function TransformationSchemas({
    loading = false,
    disabled = false,
    syncOperation = {},
    transformationSchemas = [],
    validationState = {},
    onChange = () => {}
}) {
    const [viewMode, setViewMode] = useState(false);

    const operationAvailableTransformationSchemas = useMemo(() => schemaUtils.getAllByEntityTypeId(transformationSchemas, syncOperation.entityTypeId), [transformationSchemas, syncOperation.entityTypeId]);

    const transformationSchemasAsMapById = useMemo(() => operationAvailableTransformationSchemas.reduce((result, transformationSchema) => {
        result.set(transformationSchema.id, transformationSchema);
        return result;
    }, new Map()), [operationAvailableTransformationSchemas]);

    const selectedTransformationSchemaIds = useMemo(() => syncOperation.schemaIds || [], [syncOperation.schemaIds]);

    const availableTransformationSchemas = useMemo(
        () => operationAvailableTransformationSchemas.filter(transformationSchema => !selectedTransformationSchemaIds.includes(transformationSchema.id)), [operationAvailableTransformationSchemas, selectedTransformationSchemaIds]);

    const selectedTransformationSchemas = useMemo(() => selectedTransformationSchemaIds.map(selectedTransformationSchemaId => transformationSchemasAsMapById.get(selectedTransformationSchemaId) || ({
        id: selectedTransformationSchemaId
    })), [selectedTransformationSchemaIds, transformationSchemasAsMapById]);

    const [selectTransformationSchemas, setSelectTransformationSchemas] = useState(false);

    const changeMode = useCallback(() => setViewMode(viewMode => !viewMode), []);

    const changeTransformationSchemas = useCallback((
        transformationSchemaIds = []
    ) => {
        onChange({
            schemaIds: [...new Set(transformationSchemaIds)]
        });
    }, [onChange]);

    const add = useCallback(newTransformationSchemaIds => changeTransformationSchemas([
        ...selectedTransformationSchemaIds,
        ...newTransformationSchemaIds
    ]), [selectedTransformationSchemaIds, changeTransformationSchemas]);

    const remove = useCallback(
        id => changeTransformationSchemas(selectedTransformationSchemaIds.filter(selectedTransformationSchemaId => selectedTransformationSchemaId !== id)),
        [selectedTransformationSchemaIds, changeTransformationSchemas]);

    const reorder = useCallback((sourceIndex, destinationIndex) => {
        const newTransformationSchemaIds = [
            ...selectedTransformationSchemaIds
        ];

        const [transformationSchemaIdsToMove] = newTransformationSchemaIds.splice(sourceIndex, 1);
        newTransformationSchemaIds.splice(destinationIndex, 0, transformationSchemaIdsToMove);

        changeTransformationSchemas(newTransformationSchemaIds);
    }, [selectedTransformationSchemaIds, changeTransformationSchemas]);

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
                onClick={() => setSelectTransformationSchemas(true)}>Transformation schema</Button>}
        </Stack>
        {validationState.schemaIds && <FormHelperText error>{validationState.schemaIds}</FormHelperText>}
        {!viewMode && <DNDListTransformationSchemas
            loading={loading}
            disabled={disabled}
            transformationSchemas={selectedTransformationSchemas}
            onRemove={remove}
            onReorder={reorder} />}
        {viewMode && <TableTransformationSchemas
            loading={loading}
            transformationSchemas={selectedTransformationSchemas} />}
        {selectTransformationSchemas && <TransformationSchemasSelectionDialog
            transformationSchemas={availableTransformationSchemas}
            onSelect={add}
            onClose={() => setSelectTransformationSchemas(false)} />}
    </Stack>;
}