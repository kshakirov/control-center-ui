import {
    useRef,
    useState,
    useCallback,
    useEffect
} from 'react';

import {
    Box,
    Stack,
    Button,
} from '@mui/material';

import {
    Add as AddIcon
} from '@mui/icons-material';

import DragDropList from '../../../common/dragDropList/DragDropList';

import Search, {
    DEFAULT_SEARCH_STATE
} from './search/Search';
import Rule from './rule/Rule';

import attributeChainUtils from '../../../common/utils/attributeChain';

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
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER
}) {
    const ddListRef = useRef();

    const [searchState, setSearchState] = useState(DEFAULT_SEARCH_STATE);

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
            focus={searchState.focus?.currentId === rule.id}
            direction={transformationSchema.direction}
            rule={rule}
            entityTypes={entityTypes}
            entityTypeId={transformationSchema.entityTypeId}
            targetEntityTypeId={transformationSchema.targetEntityTypeId}
            inputAvailableAttributes={inputAvailableAttributes}
            outputAvailableAttributes={outputAvailableAttributes}
            converters={converters}
            searchState={searchState.result ? searchState.result[rule.id] : undefined}
            onUpdate={update}
            onRemove={remove}
            attributesResolver={attributesResolver}/>,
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
            searchState.result,
            searchState.focus?.currentId,
            update,
            remove,
            attributesResolver
        ]);

    useEffect(() => {
        if (searchState.focus?.currentId && searchState.result) {
            ddListRef.current?.scrollToIndex(searchState.result[searchState.focus.currentId]?.index || 0);
        }
    }, [searchState.focus?.currentId, searchState.result]);

    return <Stack spacing={1}>
        <Stack direction="row" justifyContent="center" alignItems="center" spacing={1}>
            <Box width="100%" maxWidth="500px">
                <Search
                    loading={loading}
                    disabled={disabled}
                    transformationSchema={transformationSchema}
                    entityTypes={entityTypes}
                    converters={converters}
                    onSearchStateChange={setSearchState}/>
            </Box>
        </Stack>
        <Box sx={{
            height: `${(transformationSchema.schema?.length ?? 1) * 230}px`,
            minHeight: '100px',
            maxHeight: '70vh',
            '@supports (height: 100dvh)': {
                maxHeight: '70dvh',
            },
        }}>
            <DragDropList
                virtualize
                ref={ddListRef}
                droppableId="rules"
                emptyMessage="The list of rules is empty. Use the button below to add new rule"
                loading={loading}
                disabled={disabled}
                height="100%"
                items={transformationSchema.schema || []}
                itemsForLoading={schemaForLoading}
                itemRenderer={itemRenderer}
                onChange={reorder}/>
        </Box>
        <Box alignSelf="center">
            <Button
                // size="small"
                variant="outlined"
                startIcon={<AddIcon fontSize="inherit"/>}
                disabled={loading || disabled}
                onClick={create}>Rule</Button>
        </Box>
        <Box height={16}/>
    </Stack>;
};