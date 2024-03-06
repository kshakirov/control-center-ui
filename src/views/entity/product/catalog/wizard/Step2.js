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
import Select from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import PhotoCamera from '@mui/icons-material/PhotoCamera';


export default function  Step2  (props) {
    console.log(props);
    const { handleStep, previousStep, nextStep } = useWizard();
    handleStep(() => {
        console.log('Going to step 3');
    });

    const addImageName =(v) =>{
        let newImage = {...props.product.image, name: v.target.value}; 
        let newProduct = {...props.product, image: newImage};
        props.setProductToCreateFunc(newProduct);
    };
    
    return (
        <>
          <Typography variant="h5" component="h5">
            Images to associate with the product (Optional)
          </Typography>
          <Box component="form"
               sx={{
                   pt: 5, pb:5
               }}
               noValidate
               autoComplete="off">
            <FormGroup aria-label="position" >

              <FormControlLabel control={
                  <TextField id="image-required" label="Image Name"  defaultValue=" "
                             value={props.product.image.name}  onChange={addImageName}
                  />
              } />

              <ButtonGroup sx={{pt: 3}}>
                <Button variant="contained" component="label" >
                  Upload
                  <input hidden accept="image/*" multiple type="file" />
                </Button>
                <IconButton color="primary" aria-label="upload picture" component="label">
                  <input hidden accept="image/*" type="file" />
                  <PhotoCamera />
                </IconButton>
              </ButtonGroup>

              
            </FormGroup>
            
          </Box>
          <Box sx={{position: 'absolute',  top: '90%', left: '10%',}}>
            <ButtonGroup variant="outlined" aria-label="outlined button group">
              <Button variant="outlined"  onClick={() => previousStep()} endIcon={<ArrowBackIosIcon />}> Previous  </Button>
              <Button variant="outlined"  onClick={() => nextStep()} endIcon={<NavigateNextIcon />}> Next  </Button>
            </ButtonGroup>
          </Box>
        </>
    );
};

