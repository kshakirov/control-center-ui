import {
    useState,
    useMemo,
    useCallback
} from 'react';

import DeferredControl from '../../../../common/deferredControl/DeferredControl';
import FormControlInput from '../../../../common/FormControlInput';
import SingleSelect from '../../../../common/SingleSelect';
import TypeValue from '../../../../common/type/TypeValue';

import Attribute from './Attribute';
import Reference from './reference/Reference';

import attributeChainUtils from '../../../../common/utils/attributeChain';

import pointUtils from '../../utils/point';
import entityPropertyUtils from '../../utils/entityProperty';

const ENTITY_PROPERTY_TYPES_AS_MENU_ITEMS = Object.values(entityPropertyUtils.TYPES);

const TYPES = [
    pointUtils.TYPES.NONE,
    Object.assign({
        render: ({
            loading = false,
            disabled = false,
            value = '',
            searchState = {},
            onChange = () => {}
        }) => <DeferredControl
            value={value}
            onChange={onChange}
        >
            {(deferredValue, onDeferredValueChange) => <FormControlInput
                loading={loading}
                disabled={disabled}
                highlight={!!searchState.value}
                value={deferredValue}
                onChange={onDeferredValueChange} />}
        </DeferredControl>
    }, pointUtils.TYPES.JSON_PATH),
    pointUtils.TYPES.UUID,
    Object.assign({
        render: ({
            loading = false,
            disabled = false,
            value = {},
            searchState = {},
            onChange = () => {},
            attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER
        }) => <Attribute
            loading={loading}
            disabled={disabled}
            searchState={searchState.value}
            value={value}
            onChange={onChange}
            attributesResolver={attributesResolver} />
    }, pointUtils.TYPES.ATTRIBUTE),
    Object.assign({
        render: ({
            loading = false,
            disabled = false,
            value = '',
            searchState = {},
            onChange = () => {}
        }) => <SingleSelect
            loading={loading}
            disabled={disabled}
            highlight={!!searchState.value}
            menuItems={ENTITY_PROPERTY_TYPES_AS_MENU_ITEMS}
            value={value}
            onChange={onChange} />
    }, pointUtils.TYPES.ENTITY_PROPERTY),
    Object.assign({
        render: ({
            loading = false,
            disabled = false,
            value = {},
            entityTypes = [],
            entityTypeId =-1,
            availableAttributes = [],
            searchState = {},
            onChange = () => {},
            attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER
        }) => <Reference
            loading={loading}
            disabled={disabled}
            value={value}
            entityTypes={entityTypes}
            inputEntityTypeId={entityTypeId}
            inputAttributes={availableAttributes}
            searchState={!!searchState.value}
            onChange={onChange}
            attributesResolver={attributesResolver} />
    }, pointUtils.TYPES.REFERENCE)
];

export default function Point({
    loading = false,
    disabled = false,
    label,
    value = {},
    entityTypes = [],
    entityTypeId = -1,
    availableAttributes = [],
    searchState = {},
    onChange = () => {},
    typePredicator = () => true,
    attributesResolver = attributeChainUtils.DEFAULT_ATTRIBUTES_RESOLVER
}) {
    const [processing, setProcessing] = useState(false);

    const types = useMemo(() => TYPES.filter(typePredicator), [typePredicator]);

    const additionalTypeRenderParameters = useMemo(() => ({
        entityTypes,
        entityTypeId,
        availableAttributes,
        searchState,
        attributesResolver
    }), [entityTypes, entityTypeId, availableAttributes, searchState, attributesResolver]);

    const change = useCallback(newValue => {
        if (newValue.typeId === pointUtils.TYPES.ATTRIBUTE.id) {
            setProcessing(true);

            pointUtils.normalizeAttribute(attributesResolver, availableAttributes, newValue, value)
                .then(onChange)
                .catch(error => console.log(error))
                .finally(() => setProcessing(false));
        } else {
            onChange && onChange(newValue);
        }
    }, [attributesResolver, availableAttributes, value, onChange]);

    return <TypeValue
        fullWidth
        loading={loading}
        disabled={disabled || processing}
        label={label}
        types={types}
        value={value}
        additionalTypeRenderParameters={additionalTypeRenderParameters}
        onChange={change} />;
};