import {
    Link
} from 'react-router-dom';

import routeUtils from '../../../../router/route';

export default function DefaultValue({
    link,
    children
}) {
    if (link) {
        return <Link
            to={routeUtils.createPath(link.type, link.parameters)}
        >{children?.toString()}</Link>;
    }

    return <span>{children?.toString()}</span>;
}