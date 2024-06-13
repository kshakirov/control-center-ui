import {
    useState,
    useMemo,
    useCallback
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

const createActions = (
    status,
    processing = false,
    onResume = () => {},
    onPause = () => {},
    onStop = () => {}
) => {
    if (status === 'finished' || status === 'stopped') {
        return [];
    } else if (status === 'paused') {
        return [
            <IconButton
                key="resume"
                title="Resume"
                color="success"
                disabled={processing}
                onClick={onResume}
            >
                <PlayCircleFilledWhiteIcon />
            </IconButton>
        ];
    } else {
        return [
            <IconButton
                key="pause"
                title="Pause"
                color="warning"
                disabled={processing}
                onClick={onPause}
            >
                <PauseCircleFilledIcon />
            </IconButton>,
            <IconButton
                key="stop"
                title="Stop"
                color="error"
                disabled={processing}
                onClick={onStop}
            >
                <StopCircleIcon />
            </IconButton>
        ]
    }
};

export default function Actions({
    log = {},
    onResume = () => {},
    onPause = () => {},
    onStop = () => {}
}) {
    const [processing, setProcessing] = useState(false);

    const process = useCallback(callback => {
        if (!callback) {
            return;
        }

        setProcessing(true);

        const result = callback(log);
        if (result instanceof Promise) {
            result.finally(() => setProcessing(false));
        } else {
            setProcessing(false);
        }
    }, [log]);

    const resume = useCallback(() => process(onResume), [process, onResume]);
    const pause = useCallback(() => process(onPause), [process, onPause]);
    const stop = useCallback(() => process(onStop), [process, onStop]);

    const actions = useMemo(
        () => createActions(log.status, processing, resume, pause, stop),
        [log.status, processing, resume, pause, stop]);

    return <ButtonGroup variant="text">
        {actions}
    </ButtonGroup>;
}