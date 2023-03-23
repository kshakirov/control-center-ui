import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

import axios from 'axios';
import { Wizard, useWizard } from 'react-use-wizard';


import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import SendIcon from '@mui/icons-material/Send';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ButtonGroup from '@mui/material/ButtonGroup';


import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';


export default function  Step10  (props) {
    const { handleStep, previousStep, nextStep } = useWizard();
    handleStep(() => {
        console.log('submitting');
    });


    const rows = [
  createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
  createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
  createData('Eclair', 262, 16.0, 24, 6.0),
  createData('Cupcake', 305, 3.7, 67, 4.3),
  createData('Gingerbread', 356, 16.0, 49, 3.9),
];

    function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}

   
    
    return (
        <>
          <Typography variant="h5" component="h5">
            Product to  Create
          </Typography>

          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell>No</TableCell>
                  <TableCell >Attribute</TableCell>
                  <TableCell >Value</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>1</TableCell>
                  <TableCell>Internal Reference</TableCell>
                  <TableCell></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>2</TableCell>
                  <TableCell>Image</TableCell>
                  <TableCell></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>3</TableCell>
                  <TableCell>Short Description</TableCell>
                  <TableCell></TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>4</TableCell>
                  <TableCell>Long Description</TableCell>
                  <TableCell></TableCell>
                </TableRow>
                {/* {rows.map((row) => ( */}
                {/*     <TableRow */}
                {/*       key={row.name} */}
                {/*       sx={{ '&:last-child td, &:last-child th': { border: 0 } }} */}
                {/*     > */}
                {/*       <TableCell component="th" scope="row"> */}
                {/*         {row.name} */}
                {/*       </TableCell> */}
                {/*       <TableCell align="right">{row.calories}</TableCell> */}
                {/*       <TableCell align="right">{row.fat}</TableCell> */}
                {/*       <TableCell align="right">{row.carbs}</TableCell> */}
                {/*       <TableCell align="right">{row.protein}</TableCell> */}
                {/*     </TableRow> */}
                {/* ))} */}
              </TableBody>
            </Table>
          </TableContainer>
          
          
          <ButtonGroup variant="outlined" aria-label="outlined button group">
            <Button variant="outlined"  onClick={() => previousStep()} endIcon={<ArrowBackIosIcon />}> Previous  </Button>
          </ButtonGroup>
        </>
    );
};



