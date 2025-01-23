import {
    Link
} from 'react-router-dom';

import DateTime from '../../../common/DateTime';

import routeUtils from '../../../../router/route';

export default function TimeValue({
    link,
    children
}) {
    if (link) {
        return <Link
            to={routeUtils.createPath(link.type, link.parameters)}
        >
            <DateTime>{children}</DateTime>
        </Link>;
    }

    return <DateTime>{children}</DateTime>;
}