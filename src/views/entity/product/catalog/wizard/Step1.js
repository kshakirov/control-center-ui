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

import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';

export default  function  Step1(props)   {
    const { handleStep, previousStep, nextStep } = useWizard();

    // Attach an optional handler
    handleStep(() => {
        console.log('Going to step 2');
    });

    const addInternalReference =(v) =>{
        let newProduct = {...props.product, internalReference: v.target.value};
        props.setProductToCreateFunc(newProduct);
    };

    return (
        <>
          <Typography variant="h5" component="h5">
            Internal Reference
          </Typography>

          <Box component="form"
               sx={{
                    pt: 5, pb:5
               }}
               noValidate
               autoComplete="off">
            <FormGroup aria-label="position" row>
              <FormControlLabel control={
                  <TextField id="outlined-required" label="Internal Reference"  defaultValue="" value={props.product.internalReference}  onChange={addInternalReference} />
              } />
              
            </FormGroup>
            
          </Box>
          <Box sx={{position: 'absolute',  top: '90%', left: '10%',}}>
            <Button variant="outlined"  onClick={() => nextStep()} endIcon={<NavigateNextIcon />}> Next  </Button>
        </Box>
        </>
    );
};
