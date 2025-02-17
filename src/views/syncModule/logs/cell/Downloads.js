import {
    Stack
} from '@mui/material';

import Download from './Download';

const DEFAULT = [];

export default function Downloads({
    children = DEFAULT
}) {
    return <Stack spacing={0.25} useFlexGap>
        {children.map(download => <Download key={download.id}>{download}</Download>)}
    </Stack>;
}