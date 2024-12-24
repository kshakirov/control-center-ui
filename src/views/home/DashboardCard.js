import * as React from 'react';

import {
    Card,
    CardContent,
    CardMedia,
    Typography
} from '@mui/material';

import {
    styled
} from '@mui/material/styles';

import {
    Link
} from "react-router-dom";

const Title = styled(Typography)(() => ({
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
}));

export default function DashboardCard({
    url,
    image,
    title
}) {
    return <Link to={url}>
        <Card>
            <CardMedia
                component="img"
                image={image}
                alt={title}
            />
            <CardContent>
                <Title variant="h6">{title}</Title>
            </CardContent>
        </Card>
    </Link>;
}
