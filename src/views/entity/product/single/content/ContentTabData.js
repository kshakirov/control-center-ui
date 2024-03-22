import {
    useMemo
} from 'react';

import {
    Stack,
    Typography,
    Skeleton
} from '@mui/material';

import parse from 'html-react-parser';

const contentForLoading = Array.from({
    length: 3
}, (_value, index) => ({
    id: `data-for-loading-${index}`,
    name: `Data ${index}`,
    value: `Value ${index}`
}));

const contentItemPartSkeleton = <Skeleton variant="rounded" width={200} height={28} />;

const renderContentItem = (
    loading = false,
    disabled = false,
    contentItem = {}
) => {
    const value = typeof contentItem.value === 'string' ? parse(contentItem.value) : (contentItem.value?.toString() || '');

    return <Stack key={contentItem.id} direction="row" justifyContent="center">
        <Typography variant="subtitle1">{loading ? contentItemPartSkeleton : contentItem.name}</Typography>
        <Typography variant="subtitle1">:&nbsp;</Typography>
        <Typography variant="subtitle1">{loading ? contentItemPartSkeleton : value}</Typography>
    </Stack>;
};

export default function ContentTabData({
    loading = false,
    disabled = false,
    content = []
}) {
    const renderedContent = useMemo(() => (loading ? contentForLoading : content).map(
        contentItem => renderContentItem(loading, disabled, contentItem)), [loading, disabled, content]);

    return <Stack spacing={2}>{renderedContent}</Stack>;
}