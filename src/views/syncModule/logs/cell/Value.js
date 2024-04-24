import {
    useState,
} from 'react';

import {
    Typography,
    Button
} from '@mui/material';

import moment from 'moment';

import JsonViewer from './JsonViewer';

export default function Value({
    cell = {}
}) {
    const [openJsonViewer, setOpenJsonViewer] = useState(false);

    if (cell.type.name === 'unixtime') {
        let date = moment(cell.value).format('YYYY-MM-DD HH:mm:ss');
        let stillUtc = moment.utc(date).toDate();
        let local = moment(stillUtc).local().format('YYYY-MM-DD HH:mm:ss');
        return <Typography variant="body1" gutterBottom>{local}</Typography>;
    }

    if (cell.type.name === 'json') {
        return <>
            <Button onClick={() => setOpenJsonViewer(true)}>More</Button>
            {openJsonViewer && <JsonViewer json={cell.diff || cell.value} onClose={() => setOpenJsonViewer(false)} />}
        </>;
    }

    return <Typography variant="body1" gutterBottom>{cell.value?.toString()}</Typography>;
}