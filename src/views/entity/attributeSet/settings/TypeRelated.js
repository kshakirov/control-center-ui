import CheckBox from '../../../common/CheckBox';

import roleUtils from '../utils/role';

export default function TypeRelated({
    loading = false,
    disabled = false,
    attributeSet = {},
    onChange = () => {}
}) {
    return <>
        {roleUtils.isView(attributeSet.role) && <>
            <CheckBox
                label="Private"
                loading={loading}
                disabled={disabled}
                defaultValue={attributeSet.isPrivate || false}
                onChange={isPrivate => onChange({
                    isPrivate: isPrivate
                })} />
            <CheckBox
                label="Default"
                loading={loading}
                disabled={disabled}
                defaultValue={attributeSet.isDefault || false}
                onChange={isDefault => onChange({
                    isDefault: isDefault
                })} />
        </>}
    </>;
}