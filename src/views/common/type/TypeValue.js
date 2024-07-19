import {
    useCallback,
    useMemo
} from "react";

import {
    styled
} from '@mui/material/styles';

import {
    Stack
} from '@mui/material';

import SingleSelect from '../SingleSelect';

const TypeWrapper = styled('div')(() => ({
    minWidth: '140px',
    // maxWidth: '140px'
}));

export default function TypeValue({
    direction = 'column',
    spacing = 1,
    alignItems = undefined,
    fullWidth = false,
    loading = false,
	disabled = false,
    label,
    types = [],
    value = {
        typeId: undefined,
        value: undefined
    },
    additionalTypeRenderParameters = {},
    onChange
}) {
    const typesAsMap = useMemo(() => (types || []).reduce((result, type) => {
        result.set(type.id, type);
        return result;
    }, new Map()), [types]);

    const type = useMemo(() => typesAsMap.get(value?.typeId), [typesAsMap, value?.typeId]);

    const change = useCallback(changedProperties => onChange && onChange({
        ...value,
        ...changedProperties
    }), [value, onChange]);

    const changeValue = useCallback(newValue => change({
        value: newValue
    }), [change]);

    const typeRenderParameters = useMemo(() => ({
        loading,
        disabled,
        value: value.value,
        onChange: changeValue,
        ...(additionalTypeRenderParameters || {})
    }), [loading, disabled, value.value, changeValue, additionalTypeRenderParameters]);

    return <Stack
        alignItems={alignItems}
        flex={fullWidth ? 1 : undefined}
        direction={direction}
        spacing={spacing}
    >
        <TypeWrapper>
            <SingleSelect
                loading={loading}
                disabled={disabled}
                label={label}
                menuItems={types}
                value={type?.id || ''}
                onChange={newTypeId => change({
                    typeId: newTypeId
                })} />
        </TypeWrapper>
        {(type && type.render) && type.render(typeRenderParameters)}
    </Stack>;
}
