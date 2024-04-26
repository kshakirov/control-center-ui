import {
    useState,
} from 'react';

import {
    Button
} from '@mui/material';

import JsonViewer from './JsonViewer';

export default function JsonValue({
    children = ''
}) {
    const [openJsonViewer, setOpenJsonViewer] = useState(false);

    return <>
        <Button onClick={() => setOpenJsonViewer(true)}>Open</Button>
        {openJsonViewer && <JsonViewer json={children} onClose={() => setOpenJsonViewer(false)} />}
    </>;
}