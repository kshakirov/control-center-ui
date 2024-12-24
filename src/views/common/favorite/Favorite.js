import {
    useState,
    useCallback
} from 'react';

import {
    IconButton
} from "@mui/material";

import StarHalfIcon from '@mui/icons-material/StarHalf';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';

import favoriteUtils from './utils/favorite';

export {
    favoriteUtils as utils
};

export default function Favorite({
    size = 'small',
    loading = false,
    disabled = false,
    value = false,
    onAdd = favoriteUtils.DEFAULT_ON_ADD,
    onRemove = favoriteUtils.DEFAULT_ON_REMOVE
}) {
    const [processing, setProcessing] = useState(false);

    const process = useCallback(callback => {
        if (!callback) {
            return;
        }

        setProcessing(true);

        const callbackResult = callback();
        if (callbackResult instanceof Promise) {
            callbackResult
                .catch(() => {}) // Ignore error here
                .finally(() => setProcessing(false));
        } else {
            setProcessing(false);
        }
    }, []);

    const add = useCallback(() => process(onAdd), [process, onAdd]);
    const remove = useCallback(() => process(onRemove), [process, onRemove]);

    if (loading) {
        return <IconButton
            size={size}
            disabled
        >
            <StarHalfIcon />
        </IconButton>
    }

    return <IconButton
        size={size}
        disabled={loading || disabled || processing}
        onClick={value ? remove : add}
    >
        {value && <StarIcon />}
        {!value && <StarBorderIcon />}
    </IconButton>;
};