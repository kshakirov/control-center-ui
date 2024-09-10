import {
    useMemo
} from 'react';

import DeferredControl from '../../../../common/deferredControl/DeferredControl';
import FormControlInput from '../../../../common/FormControlInput';
import CheckBox from '../../../../common/CheckBox';
import TypeValue from '../../../../common/type/TypeValue';

import defautUtils from '../../utils/default';

const TYPES = [
    defautUtils.TYPES.NONE,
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
    }, defautUtils.TYPES.STRING),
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
                type="number"
                loading={loading}
                disabled={disabled}
                highlight={!!searchState.value}
                value={deferredValue}
                onChange={onDeferredValueChange} />}
        </DeferredControl>
    }, defautUtils.TYPES.NUMBER),
    Object.assign({
        render: ({
            loading = false,
            disabled = false,
            value = '',
            searchState = {},
            onChange = () => {}
        }) => <CheckBox
            loading={loading}
            disabled={disabled}
            highlight={!!searchState.value}
            defaultValue={value || false}
            onChange={onChange} />
    }, defautUtils.TYPES.BOOLEAN),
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
                multiline
                loading={loading}
                disabled={disabled}
                highlight={!!searchState.value}
                value={deferredValue}
                onChange={onDeferredValueChange} />}
        </DeferredControl>
    }, defautUtils.TYPES.JSON),
    defautUtils.TYPES.EMPTY_STRING,
    defautUtils.TYPES.NULL
];

export default function Default({
    loading = false,
    disabled = false,
    defaultValue = {},
    searchState = {},
    onChange = () => {}
}) {
    const additionalTypeRenderParameters = useMemo(() => ({
        searchState
    }), [searchState]);

    return <TypeValue
        fullWidth
        loading={loading}
        disabled={disabled}
        label="Default"
        types={TYPES}
        value={defaultValue}
        additionalTypeRenderParameters={additionalTypeRenderParameters}
        onChange={onChange} />;
};