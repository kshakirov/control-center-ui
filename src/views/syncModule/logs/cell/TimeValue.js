import {
    useMemo,
} from 'react';

import moment from 'moment';

export default function JsonValue({
    children = undefined
}) {
    const formattedChildren = useMemo(() => {
        if (!children) {
            return undefined;
        }

        return moment(children).local().format('YYYY-MM-DD HH:mm:ss');
    }, [children]);

    return <span>{formattedChildren}</span>;
}