import * as React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import Grid from '@mui/material/Grid';



import ResourceSelect from "./ResourceSelect"
import OperationList from "./OperationList"
import RuleEdit from "../rule/FormSelectGroup"
import RulesStack from "./RulesStack"
const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));

export default function RuleStack(resources) {
    console.log(resources);
    return (
        <Box sx={{ flexGrow: 1 }}>

          <Grid container spacing={1}>
            <Grid item xs={6}>
              <RulesStack resources = {resources}/>
            </Grid>
            <Grid item xs={6}>
              <Stack spacing={2}>
                <Item>
                  
                </Item>
              </Stack>
            </Grid>
          </Grid>
        </Box>
);
}
