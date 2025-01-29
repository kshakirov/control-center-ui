
import SingleSelect from '../../../common/SingleSelect';
import CheckBox from '../../../common/CheckBox';

import roleUtils from '../utils/role';
import shareUtils from '../utils/share';

const SHARE_MODES_AS_MENU_ITEMS = Object.values(shareUtils.MODES);

export default function TypeRelated({
    loading = false,
    disabled = false,
    attributeSet = {},
    onChange = () => {}
}) {
    return <>
        {roleUtils.isView(attributeSet.role) && <>
            <SingleSelect
                label="Share mode"
                loading={loading}
                // disabled={disabled}
                disabled
                menuItems={SHARE_MODES_AS_MENU_ITEMS}
                value={attributeSet.shareMode}
                onChange={shareMode => onChange({
                    shareMode: shareMode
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