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
    const { handleStep, previousStep, nextStep } = useWizard();
    handleStep(() => {
        console.log('Going to step 3');
    });

    return (
        <>
          <Typography variant="h5" component="h5">
            Images to associate with the product (Optional)
          </Typography>
          <Box component="form"
               sx={{
                   minWidth: 200, pt: 5, pb:5
               }}
               noValidate
               autoComplete="off">
            <FormGroup aria-label="position" >

              <FormControlLabel control={<TextField id="outlined-required" label="Image Name"  defaultValue=" " />} />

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
          <ButtonGroup variant="outlined" aria-label="outlined button group">
            <Button variant="outlined"  onClick={() => previousStep()} endIcon={<ArrowBackIosIcon />}> Previous  </Button>
            <Button variant="outlined"  onClick={() => nextStep()} endIcon={<NavigateNextIcon />}> Next  </Button>
          </ButtonGroup>
        </>
    );
};

