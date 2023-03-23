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
            <FormGroup aria-label="position" row>

              <FormControlLabel control={<TextField id="outlined-required" label="Image Name"  defaultValue=" " />} />
              <FormControl witdh="40">
                <InputLabel id="demo-simple-select-label">Amazon Variant Code</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  label="Age"
                >
                  <MenuItem value={10}>Ten</MenuItem>
                  <MenuItem value={20}>Twenty</MenuItem>
                  <MenuItem value={30}>Thirty</MenuItem>
                </Select>
              </FormControl>
            </FormGroup>
            
          </Box>
          <ButtonGroup variant="outlined" aria-label="outlined button group">
            <Button variant="contained"  onClick={() => previousStep()} endIcon={<ArrowBackIosIcon />}> Previous  </Button>
            <Button variant="contained"  onClick={() => nextStep()} endIcon={<NavigateNextIcon />}> Next  </Button>
          </ButtonGroup>
        </>
    );
};

