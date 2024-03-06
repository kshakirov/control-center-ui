import * as React from 'react';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Card from '@mui/material/Card';

const
GridMarginItem = styled(Paper)(({ theme }) => ({
    backgroundColor: 'transparent',
    boxShadow: '',
    elevation: 0,
    border: 0,
    borderRadius: 0
}));

export default  GridMarginItem;

