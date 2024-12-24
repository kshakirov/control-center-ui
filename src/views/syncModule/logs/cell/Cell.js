import {
    Link
} from 'react-router-dom';

import routeUtils from '../../../../router/route';

import Value from './Value';

export default function Cell({
    cell = {}
}) {
    if (cell.link) {
        return <Link
            to={routeUtils.createPath(cell.link.type, cell.link.parameters)}
        >
            <Value cell={cell} />
        </Link>;
    }

    return <Value cell={cell} />;
}