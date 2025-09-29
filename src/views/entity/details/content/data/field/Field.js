import IdField from './IdField';
import TextField from './TextField';
import DateField from './DateField';
import NumberField from './NumberField';
import SelectField from './SelectField';
import MultiselectField from './MultiselectField';
import TableField from './table/TableField';
import FileField from './file/FileField';
import CheckboxField from './CheckboxField';
import LongTextField from './LongTextField';
import TextHtmlField from './TextHtmlField';

import attributeFrontendTypeUtils from '../../../../attribute/utils/frontendType';
import ObjectField from './ObjectField';

const ID_TYPE = 'id';

export default function Field({
    loading = false,
    disabled = false,
    item = {},
    onLoadEntities,
    onLoadAudits,
    onDownloadFile,
    onDownloadFromExternalUrl,
    onChange
}) {
    switch (item.type) {
        case ID_TYPE:
            return <IdField
                loading={loading}
                item={item} />;
        case attributeFrontendTypeUtils.TYPES.TEXT.id:
            return <TextField
                loading={loading}
                disabled={disabled}
                item={item}
                onLoadAudits={onLoadAudits}
                onChange={onChange} />
        case attributeFrontendTypeUtils.TYPES.NUMBER.id:
            return <NumberField
                loading={loading}
                disabled={disabled}
                item={item}
                onLoadAudits={onLoadAudits}
                onChange={onChange} />
        case attributeFrontendTypeUtils.TYPES.DATE.id:
            return <DateField
                loading={loading}
                disabled={disabled}
                item={item}
                onLoadAudits={onLoadAudits}
                onChange={onChange} />
        case attributeFrontendTypeUtils.TYPES.SELECT.id:
            return <SelectField
                loading={loading}
                disabled={disabled}
                item={item}
                onLoadAudits={onLoadAudits}
                onChange={onChange} />
        case attributeFrontendTypeUtils.TYPES.MULTISELECT.id:
            return <MultiselectField
                loading={loading}
                disabled={disabled}
                item={item}
                onLoadEntities={onLoadEntities}
                onLoadAudits={onLoadAudits}
                onChange={onChange} />
        case attributeFrontendTypeUtils.TYPES.TABLE.id:
            return <TableField
                loading={loading}
                disabled={disabled}
                item={item}
                onLoadEntities={onLoadEntities}
                onLoadAudits={onLoadAudits}
                onDownloadFromExternalUrl={onDownloadFromExternalUrl}
                onChange={onChange} />
        case attributeFrontendTypeUtils.TYPES.FILE.id:
            return <FileField
                loading={loading}
                disabled={disabled}
                item={item}
                onLoadAudits={onLoadAudits}
                onDownloadFile={onDownloadFile}
                onChange={onChange} />
        case attributeFrontendTypeUtils.TYPES.CHECKBOX.id:
            return <CheckboxField
                loading={loading}
                disabled={disabled}
                item={item}
                onLoadAudits={onLoadAudits}
                onChange={onChange} />
        case attributeFrontendTypeUtils.TYPES.LONG_TEXT.id:
            return <LongTextField
                loading={loading}
                disabled={disabled}
                item={item}
                onLoadAudits={onLoadAudits}
                onChange={onChange} />
        case attributeFrontendTypeUtils.TYPES.TEXT_HTML.id:
            return <TextHtmlField
                loading={loading}
                disabled={disabled}
                item={item}
                onLoadAudits={onLoadAudits}
                onChange={onChange} />
        case attributeFrontendTypeUtils.TYPES.OBJECT.id:
            return <ObjectField
                loading={loading}
                disabled={disabled}
                item={item}
                onLoadAudits={onLoadAudits}
                onChange={onChange} />
        default:
            return <div>Unsupported: {item.type} - {item.name}</div>;
    }
}