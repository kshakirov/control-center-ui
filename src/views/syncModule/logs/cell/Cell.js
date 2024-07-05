import {
    Link,
    generatePath,
} from 'react-router-dom';

import routeUtils from '../../../../router/route';

import Value from './Value';

const createLinkDestination = link => {
    const route = routeUtils.findById(link.type);
    if (!route) {
        return undefined;
    }

    try {
        return generatePath(route.path, link.parameters || {});
    } catch (error) {
        console.warn(`Can't generate link destination due to error '${error.message}'`);
        return undefined;
    }
};

export default function Cell({
    cell = {}
}) {
    if (cell.link) {
        return <Link to={createLinkDestination(cell.link)}>
            <Value cell={cell} />
        </Link>;
    }

    return <Value cell={cell} />;
}