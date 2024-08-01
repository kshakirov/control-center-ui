import {
    useState,
    useMemo,
    useCallback
} from 'react';

import SingleSelect from '../../../../common/SingleSelect';
import FormControlInput from '../../../../common/FormControlInput';
import TypeValue from '../../../../common/type/TypeValue';

import Attribute from './Attribute';
import Reference from './reference/Reference';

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
            onChange = () => {}
        }) => <FormControlInput
            loading={loading}
            disabled={disabled}
            value={value}
            onChange={onChange} />
    }, pointUtils.TYPES.JSON_PATH),
    pointUtils.TYPES.UUID,
    Object.assign({
        render: ({
            loading = false,
            disabled = false,
            value = {},
            onChange = () => {},
            attributesResolver = () => Promise.resolve([])
        }) => <Attribute
            loading={loading}
            disabled={disabled}
            value={value}
            onChange={onChange}
            attributesResolver={attributesResolver} />
    }, pointUtils.TYPES.ATTRIBUTE),
    Object.assign({
        render: ({
            loading = false,
            disabled = false,
            value = '',
            onChange = () => {}
        }) => <SingleSelect
            loading={loading}
            disabled={disabled}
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
            availableAttributes = [],
            onChange = () => {},
            attributesResolver = () => Promise.resolve([])
        }) => <Reference
            loading={loading}
            disabled={disabled}
            value={value}
            entityTypes={entityTypes}
            criteriaInputAttributes={availableAttributes}
            onChange={onChange}
            attributesResolver={attributesResolver} />
    }, pointUtils.TYPES.REFERENCE)
];

const createTypes = (
    entityTypesAvailable = false
) => !entityTypesAvailable ? TYPES.filter(type => !type.availableForEntityOnly) : TYPES;

export default function Point({
    loading = false,
    disabled = false,
    entityTypesAvailable = false,
    label,
    value = {},
    entityTypes = [],
    availableAttributes = [],
    onChange = () => {},
    attributesResolver = () => Promise.resolve([])
}) {
    const [processing, setProcessing] = useState(false);

    const types = useMemo(() => createTypes(entityTypesAvailable), [entityTypesAvailable]);

    const additionalTypeRenderParameters = useMemo(() => ({
        entityTypes,
        availableAttributes,
        attributesResolver
    }), [entityTypes, availableAttributes, attributesResolver]);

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