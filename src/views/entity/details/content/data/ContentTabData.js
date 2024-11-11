import {
    useMemo
} from 'react';

import {
    Stack
} from '@mui/material';

import Field from './field/Field';

import attributeFrontendTypeUtils from '../../../attribute/utils/frontendType';

const contentForLoading = Array.from({
    length: 3
}, (_value, index) => ({
    path: `data-for-loading-${index}`,
    type: attributeFrontendTypeUtils.TYPES.TEXT.id,
    name: `Data ${index}`,
    value: `Value ${index}`
}));

export default function ContentTabData({
    loading = false,
    disabled = false,
    content = [],
    onLoadEntities,
    onLoadAudits,
    onDownloadFile,
    onChange
}) {
    const renderedContent = useMemo(() => (loading ? contentForLoading : content).map(contentItem => <Field
        key={contentItem.path}
        loading={loading}
        disabled={disabled}
        item={contentItem}
        onLoadEntities={onLoadEntities}
        onLoadAudits={onLoadAudits}
        onDownloadFile={onDownloadFile}
        onChange={onChange} />), [loading, disabled, content, onLoadEntities, onLoadAudits, onDownloadFile, onChange]);

    return <Stack spacing={2}>{renderedContent}</Stack>;
}