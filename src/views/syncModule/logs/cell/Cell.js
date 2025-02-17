import {
    Stack
} from '@mui/material';

import Value from './Value';
import Downloads from './Downloads';

export default function Cell({
    cell = {}
}) {
    if (cell.downloads?.length > 0) {
        return <Stack spacing={0.25} useFlexGap>
            <span>
                <Value
                    type={cell.type?.name}
                    link={cell.link}
                >{cell.value}</Value>
            </span>
            <Downloads>{cell.downloads}</Downloads>
        </Stack>;
    }

    return <Value
        type={cell.type?.name}
        link={cell.link}
    >{cell.value}</Value>;
}