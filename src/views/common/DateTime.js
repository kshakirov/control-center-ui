import {
    useMemo,
} from 'react';

import dateUtils from './utils/date';

export default function DateTime({
    children = undefined
}) {
    const formattedChildren = useMemo(() => dateUtils.formatDateTime(children), [children]);

    return <span>{formattedChildren}</span>;
}