import {
    useState,
    useCallback
} from 'react';

import {
    Stack,
    IconButton
} from '@mui/material';

import StarIcon from '@mui/icons-material/Star';

import {
    Link
} from "react-router-dom";

export default function DashboardFavorite({
    viewId,
    url,
    title,
    onRemove
}) {
    const [removing, setRemoving] = useState(false);

    const remove = useCallback(() => {
        if (!onRemove) {
            return;
        }

        setRemoving(true);

        const removeResult = onRemove(viewId);
        if (removeResult instanceof Promise) {
            removeResult
                .catch(() => {}) // Ignore error here
                .finally(() => setRemoving(false));
        } else {
            setRemoving(false);
        }
    }, [viewId, onRemove]);

    return <Stack
        direction="row"
        useFlexGap
        spacing={0.5}
        alignItems="center"
    >
        <Link to={url}>{title}</Link>
        <IconButton
            size="small"
            disabled={removing}
            onClick={remove}
        >
            <StarIcon fontSize="inherit" />
        </IconButton>
    </Stack>;
}
