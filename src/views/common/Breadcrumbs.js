import {
    useMemo
} from 'react';

import {
    Breadcrumbs
} from '@mui/material';

import {
    Link 
} from "react-router-dom";

const renderBreadcrumbs = breadcrumbs => {
    if (!breadcrumbs?.length) {
        return <></>;
    }

    const isArrayOfObjects = breadcrumbs.every(breadcrumb => typeof breadcrumb === 'object');
    if (isArrayOfObjects) {
        return <Breadcrumbs aria-label="breadcrumb" sx={{
            "& ol": {
                justifyContent: "center",
                margin: "auto"
            }
        }}>{breadcrumbs.map(breadcrumb => {
            if (!breadcrumb.url) {
                return <span key={breadcrumb.key}>{breadcrumb.title}</span>;
            }

            return <Link
                underline="hover"
                key={breadcrumb.key}
                color="inherit"
                to={breadcrumb.url.startsWith('/') ? breadcrumb.url : `/${breadcrumb.url}`}>{breadcrumb.title}</Link>;
        })}</Breadcrumbs>;
    }

    return <Breadcrumbs aria-label="breadcrumb" sx={{
        "& ol": {
            justifyContent: "center",
            margin: "auto"
        }
    }}>
        {breadcrumbs.length === 1 && <Link
            underline="hover"
            key={breadcrumbs[0]}
            color="inherit"
            to={"/" + breadcrumbs[0].toLowerCase()}>{breadcrumbs[0]}</Link>}
        {breadcrumbs.length === 2 && <Link
            key={breadcrumbs[0]}
            color="inherit"
            to={"/" + breadcrumbs[0].toLowerCase()}>{breadcrumbs[0]} / {breadcrumbs[1]}</Link>}
    </Breadcrumbs>;
};

export default function PimsBreadcrumbs({
    breadcrumbs = []
}) {
    const renderedBreadcrumbs = useMemo(() => renderBreadcrumbs(breadcrumbs), [breadcrumbs]);

    return renderedBreadcrumbs;
};
