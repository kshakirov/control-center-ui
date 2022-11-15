import * as React from 'react';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';

const GridMarginItem = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode == '#fff',
    boxShadow: 0,
}));

export default  GridMarginItem;

