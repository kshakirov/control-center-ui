import {
    useState,
} from 'react';

import {
    Button
} from '@mui/material';

import JsonViewer from '../../../common/JsonViewer';

export default function JsonValue({
    children = ''
}) {
    const [openJsonViewer, setOpenJsonViewer] = useState(false);

    return <>
        <Button size="small" onClick={() => setOpenJsonViewer(true)}>Open</Button>
        {openJsonViewer && <JsonViewer
            maxWidth="xl"
            json={children}
            onClose={() => setOpenJsonViewer(false)} />}
    </>;
}