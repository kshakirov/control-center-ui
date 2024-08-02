import {
    useCallback
} from 'react';

import {
    Box,
    Stack,
    Button
} from '@mui/material';

import {
    Add as AddIcon
} from '@mui/icons-material';

import DragDropList from '../../../common/dragDropList/DragDropList';

import Rule from './rule/Rule';

import ruleUtils from '../utils/rule';

const schemaForLoading = Array.from({
    length: 2
}, () => ruleUtils.create());

export default function Schema({
    loading = false,
    disabled = false,
    transformationSchema = {},
    entityTypes = [],
    inputAvailableAttributes = [],
    outputAvailableAttributes = [],
    converters = [],
    onChange = () => {},
    attributesResolver = () => Promise.resolve([])
}) {
    const changeSchema = useCallback(changeSchemaFunction => onChange && onChange(transformationSchema => ({
        ...transformationSchema,
        schema: changeSchemaFunction(transformationSchema.schema || [])
    })), [onChange]);

    const create = useCallback(() => changeSchema(schema => [
        ...schema,
        ruleUtils.create()
    ]), [changeSchema]);

    const update = useCallback(
        changedRule => changeSchema(schema => schema.map(rule => rule.id === changedRule.id ? changedRule : rule)), [changeSchema]);

    const remove = useCallback(
        id => changeSchema(schema => schema.filter(rule => rule.id !== id)), [changeSchema]);

    const reorder = useCallback((sourceIndex, destinationIndex) => changeSchema(schema => {
        const newSchema = [
            ...schema
        ];

        const [rulesToMove] = newSchema.splice(sourceIndex, 1);
        newSchema.splice(destinationIndex, 0, rulesToMove);

        return newSchema;
    }), [changeSchema]);

    return <Stack spacing={1}>
        <DragDropList
            droppableId="rules"
            emptyMessage="The list of rules is empty. Use the button below to add new rule"
            loading={loading}
            disabled={disabled}
            items={transformationSchema.schema || []}
            itemsForLoading={schemaForLoading}
            itemRenderer={rule => <Rule
                loading={loading}
                disabled={disabled}
                direction={transformationSchema.direction}
                rule={rule}
                entityTypes={entityTypes}
                entityTypeId={transformationSchema.entityTypeId}
                targetEntityTypeId={transformationSchema.targetEntityTypeId}
                inputAvailableAttributes={inputAvailableAttributes}
                outputAvailableAttributes={outputAvailableAttributes}
                converters={converters}
                onUpdate={update}
                onRemove={remove}
                attributesResolver={attributesResolver} />}
            onChange={reorder} />
        <Box alignSelf="flex-end">
            <Button
                variant="outlined"
                startIcon={<AddIcon />}
                disabled={loading || disabled}
                onClick={create}>Rule</Button>
        </Box>
    </Stack>;
};