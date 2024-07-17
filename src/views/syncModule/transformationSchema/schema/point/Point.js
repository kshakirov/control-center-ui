import SingleSelect from '../../../../common/SingleSelect';
import FormControlInput from '../../../../common/FormControlInput';
import TypeValue from '../../../../common/type/TypeValue';

import pointUtils from '../../utils/point';
import entityPropertyUtils from '../../utils/entityProperty';

const ENTITY_PROPERTY_TYPES_AS_MENU_ITEMS = Object.values(entityPropertyUtils.TYPES);

const TYPES = [
    pointUtils.TYPES.NONE,
    Object.assign({
        render: () => <span>TODO</span>
    }, pointUtils.TYPES.ATTRIBUTE),
    pointUtils.TYPES.UUID,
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
    Object.assign({
        render: () => <span>TODO</span>
    }, pointUtils.TYPES.REFERENCE),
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
    }, pointUtils.TYPES.ENTITY_PROPERTY)
];

export default function Point({
    loading = false,
    disabled = false,
    label,
    value = {},
    onChange = () => {}
}) {
    return <TypeValue
        fullWidth
        loading={loading}
        disabled={disabled}
        label={label}
        types={TYPES}
        value={value}
        onChange={onChange} />;
};