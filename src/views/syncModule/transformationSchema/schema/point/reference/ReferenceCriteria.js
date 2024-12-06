import {
    useCallback
} from 'react';

import {
    Box,
    Stack,
    Grid,
    IconButton
} from '@mui/material';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DeleteIcon from '@mui/icons-material/Delete';

import SingleSelect from '../../../../../common/SingleSelect';
import AttributeChain from '../../../../../common/attributeChain/AttributeChain';

import ReferenceCriteriaValue from './ReferenceCriteriaValue';

import attributeChainUtils from '../../../../../common/utils/attributeChain';

import referenceUtils from '../../../utils/reference';

const CRITERIA_OPERATORS_AS_MENU_ITEMS = Object.values(referenceUtils.CRITERIA_OPERATORS);

// Keep updated with ReferenceCriteriaHeader component
export default function ReferenceCriteria({
    disabled = false,
    criteria = {},
    availableAttributes = [],
    validationState = {},
    onUpdate = () => {},
    onRemove = () => {},
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER
}) {
    const update = useCallback(async changeFunction => onUpdate && onUpdate(await changeFunction(criteria || {})), [criteria, onUpdate]);

    const changeKey = useCallback(({
        chain,
        index,
        newAttributeId
    }) => {
        return attributeChainUtils.updateChain(attributesResolver, chain, index, newAttributeId)
            .then(newKey => update(criteria => ({
                ...criteria,
                key: newKey
            })))
            .catch(error => console.log(error));
    }, [attributesResolver, update]);

    const changeOperator = useCallback(async newOperator => update(criteria => referenceUtils.normalizeCriteria(
        attributesResolver,
        availableAttributes,
        {
            ...criteria,
            operator: newOperator
        },
        criteria
    )), [attributesResolver, availableAttributes, update]);

    const changeValue = useCallback(newValue => update(criteria => ({
        ...criteria,
        value: newValue
    })), [update]);

    return <Stack direction="row" alignItems="center" spacing={1}>
        <DragIndicatorIcon fontSize="small" />
        <Box flex={1}>
            <Grid container spacing={1}>
                <Grid item xs={4}>
                    <AttributeChain
                        disabled={disabled}
                        value={criteria.key}
                        onChange={changeKey} />
                </Grid>
                <Grid item xs={4}>
                    <SingleSelect
                        disabled={disabled}
                        menuItems={CRITERIA_OPERATORS_AS_MENU_ITEMS}
                        value={criteria.operator}
                        onChange={changeOperator} />
                </Grid>
                <Grid item xs={4}>
                    <ReferenceCriteriaValue
                        disabled={disabled}
                        operator={criteria.operator}
                        value={criteria.value}
                        validationState={validationState.value}
                        onChange={changeValue}
                        attributesResolver={attributesResolver} />
                </Grid>
            </Grid>
        </Box>
        <IconButton
            size="small"
            color="error"
            disabled={disabled}
            onClick={() => onRemove(criteria.id)}
        >
            <DeleteIcon fontSize="inherit" />
        </IconButton>
    </Stack>;
}