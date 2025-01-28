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

const EMPTY_CALLBACK = () => {};

const createActions = (
    status,
    processing = false,
    onResume = EMPTY_CALLBACK,
    onPause = EMPTY_CALLBACK,
    onStop = EMPTY_CALLBACK
) => {
    if (status === 'finished' || status === 'stopped') {
        return [];
    } else if (status === 'paused') {
        return [
            <IconButton
                key="resume"
                size="small"
                title="Resume"
                color="success"
                disabled={processing}
                onClick={onResume}
            >
                <PlayCircleFilledWhiteIcon fontSize="inherit" />
            </IconButton>
        ];
    } else {
        return [
            <IconButton
                key="pause"
                size="small"
                title="Pause"
                color="warning"
                disabled={processing}
                onClick={onPause}
            >
                <PauseCircleFilledIcon fontSize="inherit" />
            </IconButton>,
            <IconButton
                key="stop"
                size="small"
                title="Stop"
                color="error"
                disabled={processing}
                onClick={onStop}
            >
                <StopCircleIcon fontSize="inherit" />
            </IconButton>
        ]
    }
};

export default function Actions({
    log = {},
    onResume = EMPTY_CALLBACK,
    onPause = EMPTY_CALLBACK,
    onStop = EMPTY_CALLBACK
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

    return <ButtonGroup size="small" variant="text">
        {actions}
    </ButtonGroup>;
}