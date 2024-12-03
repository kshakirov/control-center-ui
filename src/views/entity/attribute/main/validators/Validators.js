import {
    useState,
    useCallback,
    useMemo
} from 'react';

import {
    Box,
    Stack,
    Button
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';

import DragDropList from '../../../../common/dragDropList/DragDropList';

import ValidatorRow from './ValidatorRow';
import ValidatorSelectionDialog from './ValidatorSelectionDialog';

const validatorsForLoading = Array.from({
    length: 2
}, (_value, index) => ({
    id: `validator-for-loading-${index}`
}));

export default function Enums({
    loading = false,
    disabled = false,
    attribute = {},
    validators = [],
    onChange = () => {}
}) {
    const validatorsAsMapById = useMemo(() => (validators || []).reduce((result, validator) => {
        result.set(validator.id, validator);
        return result;
    }, new Map()), [validators]);

    const selectedValidatorIds = useMemo(() => attribute.validatorIds || [], [attribute.validatorIds]);

    const availableValidators = useMemo(
        () => validators.filter(validator => !selectedValidatorIds.includes(validator.id)), [validators, selectedValidatorIds]);

    const selectedValidators = useMemo(() => selectedValidatorIds.map(selectedValidatorId => validatorsAsMapById.get(selectedValidatorId) || ({
        id: selectedValidatorId
    })), [selectedValidatorIds, validatorsAsMapById]);

    const [selectValidators, setSelectValidators] = useState(false);

    const changeValidators = useCallback((
        validatorIds = []
    ) => {
        onChange({
            validatorIds: [...new Set(validatorIds)]
        });
    }, [onChange]);

    const add = useCallback(newValidatorIds => changeValidators([
        ...selectedValidatorIds,
        ...newValidatorIds
    ]), [selectedValidatorIds, changeValidators]);

    const remove = useCallback(
        id => changeValidators(selectedValidatorIds.filter(selectedValidatorId => selectedValidatorId !== id)),
        [selectedValidatorIds, changeValidators]);

    const reorder = useCallback((sourceIndex, destinationIndex) => {
        const newValidatorIds = [
            ...selectedValidatorIds
        ];

        const [validatorIdsToMove] = newValidatorIds.splice(sourceIndex, 1);
        newValidatorIds.splice(destinationIndex, 0, validatorIdsToMove);

        changeValidators(newValidatorIds);
    }, [selectedValidatorIds, changeValidators]);

    return <>
        <Stack spacing={1}>
            <Box alignSelf="flex-start">
                <Button
                    size="small"
                    variant="outlined"
                    startIcon={<AddIcon fontSize="inherit" />}
                    disabled={loading || disabled}
                    onClick={() => setSelectValidators(true)}>Validator</Button>
            </Box>
            <DragDropList
                droppableId="validators"
                emptyMessage="The list of validators is empty. Use the button above to add validator"
                loading={loading}
                disabled={disabled}
                items={selectedValidators}
                itemsForLoading={validatorsForLoading}
                itemRenderer={validatorRow => <ValidatorRow
                    loading={loading}
                    disabled={disabled}
                    validatorRow={validatorRow}
                    onRemove={remove} />}
                onChange={reorder} />
        </Stack>
        {selectValidators && <ValidatorSelectionDialog
            validators={availableValidators}
            onSelect={add}
            onClose={() => setSelectValidators(false)} />}
    </>;
}