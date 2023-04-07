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


export default function  Step9  (props) {
    const { handleStep, previousStep, nextStep } = useWizard();
    handleStep(() => {
        console.log('going to the form to submit');
    });
    const addMinimumAdvertisedPrice = (v) => {
        let newProduct = {...props.product, minimumAdvertisedPrice: {name: v.target.value}};
        props.setProductToCreateFunc(newProduct);
    };

    return (
        <>
          <Typography variant="h5" component="h5">
            Minimum Advertised Price (Optional)
          </Typography>
          <Box component="form"
               sx={{
                   minWidth: 200, pt: 5, pb:5
               }}
               noValidate
               autoComplete="off">
            <FormGroup aria-label="position" row>
              <FormControlLabel control={<TextField id="outlined-required" label=" Minimum Advertised Price Name" onChange={addMinimumAdvertisedPrice}  defaultValue=" " value={props.product.minimumAdvertisedPrice.name} />} />
              <FormControlLabel control={<TextField required  id="outlined-required" label="Price" type= "number" InputLabelProps={{
                  shrink: true,
              }}
                                                                                          variant="filled"  />} />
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

