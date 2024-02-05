import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

import { useWizard } from 'react-use-wizard';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ButtonGroup from '@mui/material/ButtonGroup';

import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';

export default function  Step8  (props) {
    const { handleStep, previousStep, nextStep } = useWizard();
    handleStep(() => {
        console.log('Going to step 9');
    });

    const addListPrice = (v) => {
        let newProduct = {...props.product, listPrice: {name: v.target.value}};
        props.setProductToCreateFunc(newProduct);
    };


    return (
        <>
          <Typography variant="h5" component="h5">
            List Price (Required)
          </Typography>
          <Box component="form"
               sx={{
                   minWidth: 200, pt: 5, pb:5
               }}
               noValidate
               autoComplete="off">
            <FormGroup aria-label="position" row>
              <FormControlLabel control={<TextField id="outlined-required" label="List Price Name" onChange={addListPrice}  defaultValue=" " value={props.product.listPrice.name} />} />
            </FormGroup>
            
          </Box>
          <Box  sx={{position: 'absolute',  top: '90%', left: '10%',}}>
            <ButtonGroup variant="outlined" aria-label="outlined button group">
              <Button variant="outlined"  onClick={() => previousStep()} endIcon={<ArrowBackIosIcon />}> Previous  </Button>
              <Button variant="outlined"  onClick={() => nextStep()} endIcon={<NavigateNextIcon />}> Next  </Button>
            </ButtonGroup>
          </Box>
        </>
    );
};

