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

        const date = moment(children).format('YYYY-MM-DD HH:mm:ss');
        const stillUtc = moment.utc(date).toDate();
        return moment(stillUtc).local().format('YYYY-MM-DD HH:mm:ss');
    }, [children]);

    return <span>{formattedChildren}</span>;
}