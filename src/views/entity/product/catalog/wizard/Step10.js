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
import DOMPurify from "dompurify";

export default function  Step10  (props) {
    const { handleStep, previousStep, nextStep } = useWizard();
    handleStep(() => {
        console.log('submitting');
    });

    const cleanShortDescription = DOMPurify.sanitize(props.product.shortDescription, {
        USE_PROFILES: { html: true },
    });
     const cleanLongDescription = DOMPurify.sanitize(props.product.longDescription, {
        USE_PROFILES: { html: true },
    });
   
   
    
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
                  <TableCell>{props.product.internalReference}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>2</TableCell>
                  <TableCell>Image</TableCell>
                  <TableCell>{props.product.image.name}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>3</TableCell>
                  <TableCell>Short Description</TableCell>
                  <TableCell><div dangerouslySetInnerHTML={{ __html: cleanShortDescription }} /></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>4</TableCell>
                  <TableCell>Long Description</TableCell>
                  <TableCell><div dangerouslySetInnerHTML={{ __html: cleanLongDescription }} /></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>5</TableCell>
                  <TableCell>Package Dimensions</TableCell>
                  <TableCell>{props.product.packageDimensions}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>6</TableCell>
                  <TableCell>Bullet Points </TableCell>
                  <TableCell>{props.product.bulletPoints.name}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>7</TableCell>
                  <TableCell>Generic Keywords </TableCell>
                  <TableCell>{props.product.genericKeywords.name}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>8</TableCell>
                  <TableCell>List Price </TableCell>
                  <TableCell>{props.product.listPrice.name}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>9</TableCell>
                  <TableCell>  Minimum Advertised Price</TableCell>
                  <TableCell>{props.product.minimumAdvertisedPrice.name}</TableCell>
                </TableRow>
          
              </TableBody>
            </Table>
          </TableContainer>
          <Box sx={{position: 'absolute',  top: '75%', left: '80%',}}>
            <ButtonGroup variant="outlined" aria-label="outlined button group" sx={{pt:0}}>
              <Button variant="contained" fullWidth> Create  </Button>
              </ButtonGroup>
          </Box>
         <Box sx={{position: 'absolute',  top: '90%', left: '10%',}}>
        <ButtonGroup variant="outlined" aria-label="outlined button group" sx={{pt:0}}>
            <Button variant="outlined"  onClick={() => previousStep()} endIcon={<ArrowBackIosIcon />}> Previous  </Button>
        </ButtonGroup>
         </Box>
        </>
    );
};



