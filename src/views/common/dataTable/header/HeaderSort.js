import {
    useCallback
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    IconButton
} from '@mui/material';

import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

import sortUtils from '../utils/sort';

const UnsetIconButton = styled(IconButton)(() => ({
    opacity: 0.5
}));

export default function HeaderSort({
    size = 'small',
    direction = sortUtils.DIRECTION.UNSET,
    onDirectionChange = sortUtils.DEFAULT_SINGLE_ON_DIRECTION_CHANGE
}) {
    const changeDirection = useCallback(() => {
        if (!onDirectionChange) {
            return;
        }

        onDirectionChange(oldDirection => {
            if (oldDirection === sortUtils.DIRECTION.ASC) {
                return sortUtils.DIRECTION.DESC;
            }

            if (oldDirection === sortUtils.DIRECTION.DESC) {
                return sortUtils.DIRECTION.UNSET;
            }

            return sortUtils.DIRECTION.ASC;
        });
    }, [onDirectionChange]);

    if (direction !== sortUtils.DIRECTION.UNSET) {
        return <IconButton
            size={size}
            onClick={changeDirection}
        >
            {direction === sortUtils.DIRECTION.ASC && <ArrowUpwardIcon fontSize="inherit" />}
            {direction === sortUtils.DIRECTION.DESC && <ArrowDownwardIcon fontSize="inherit" />}
        </IconButton>;
    }

    return <UnsetIconButton
        size={size}
        onClick={changeDirection}
    >
        <ArrowUpwardIcon fontSize="inherit" />
    </UnsetIconButton>;
};