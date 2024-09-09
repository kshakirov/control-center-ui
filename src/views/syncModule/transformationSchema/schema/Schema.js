import {
    useState,
    useMemo,
    useDeferredValue,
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

import FormControlInput from '../../../common/FormControlInput';
import DragDropList from '../../../common/dragDropList/DragDropList';

import Rule from './rule/Rule';

import transformationSchemaUtils from '../utils/transformationSchema';
import ruleUtils from '../utils/rule';

const schemaForLoading = Array.from({
    length: 2
}, () => ruleUtils.create());

const DEFAULT_SEARCH_STATE = {}; // To prevent unnecessary renders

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
    const [searchText, setSearchText] = useState('');
    const searchTextDeferred = useDeferredValue(searchText);

    const searchState = useMemo(() => {
        if (!searchTextDeferred) {
            return DEFAULT_SEARCH_STATE;
        }

        return transformationSchemaUtils.search(transformationSchema, searchTextDeferred, entityTypes, converters);
    }, [transformationSchema, searchTextDeferred, entityTypes, converters]);

    const changeSchema = useCallback(changeSchemaFunction => onChange && onChange(transformationSchema => ({
        ...transformationSchema,
        schema: changeSchemaFunction(transformationSchema.schema || [])
    })), [onChange]);

    const create = useCallback(() => changeSchema(schema => [
        ...schema,
        ruleUtils.create()
    ]), [changeSchema]);

    const update = useCallback(({
        id,
        ...changedProperties
    }) => changeSchema(schema => schema.map(rule => rule.id === id ? {
        ...rule,
        ...changedProperties
    } : rule)), [changeSchema]);

    const remove = useCallback(id => changeSchema(schema => schema.filter(rule => rule.id !== id)), [changeSchema]);

    const reorder = useCallback((sourceIndex, destinationIndex) => changeSchema(schema => {
        const newSchema = [
            ...schema
        ];

        const [rulesToMove] = newSchema.splice(sourceIndex, 1);
        newSchema.splice(destinationIndex, 0, rulesToMove);

        return newSchema;
    }), [changeSchema]);

    const itemRenderer = useCallback(
        rule => <Rule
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
            searchState={searchState[rule.id]}
            onUpdate={update}
            onRemove={remove}
            attributesResolver={attributesResolver} />,
        [
            loading,
            disabled,
            transformationSchema.direction,
            entityTypes,
            transformationSchema.entityTypeId,
            transformationSchema.targetEntityTypeId,
            inputAvailableAttributes,
            outputAvailableAttributes,
            converters,
            searchState,
            update,
            remove,
            attributesResolver
        ]);

    return <Stack spacing={1}>
        <FormControlInput
            id="transformation-schema-search"
            label="Search"
            loading={loading}
            disabled={disabled}
            value={searchText}
            onChange={setSearchText} />
        <DragDropList
            droppableId="rules"
            emptyMessage="The list of rules is empty. Use the button below to add new rule"
            loading={loading}
            disabled={disabled}
            items={transformationSchema.schema || []}
            itemsForLoading={schemaForLoading}
            itemRenderer={itemRenderer}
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