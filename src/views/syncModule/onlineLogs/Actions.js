import {
    useMemo
} from 'react';

import {
    ButtonGroup,
    IconButton
} from '@mui/material';

import {
    StopCircle as StopCircleIcon,
    PlayCircleFilledWhite as PlayCircleFilledWhiteIcon,
    PauseCircleFilled as PauseCircleFilledIcon
} from '@mui/icons-material';

const createActions = log => {
    if (log.finished) {
        return [];
    }

    if (log.status === 'stopped') {
        return [];
    } else if (log.status === 'paused') {
        return [
            <IconButton key="resume" title="Resume" color="success">
                <PlayCircleFilledWhiteIcon />
            </IconButton>
        ];
    } else {
        return [
            <IconButton key="pause" title="Pause" color="warning">
                <PauseCircleFilledIcon />
            </IconButton>,
            <IconButton key="stop" title="Stop" color="error">
                <StopCircleIcon />
            </IconButton>
        ]
    }
};

export default function Actions({
    log = {
        status: ''
    }
}) {
    const actions = useMemo(() => createActions(log.status), [log.status]);

    return <ButtonGroup variant="text">
        {actions}
    </ButtonGroup>;
}