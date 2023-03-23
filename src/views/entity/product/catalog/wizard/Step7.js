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


import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';

export default function  Step7  (props) {
    const { handleStep, previousStep, nextStep } = useWizard();
    handleStep(() => {
        console.log('Going to step 8');
    });

    return (
        <>
          <Typography variant="h5" component="h5">
            Generic Keywords (Optional)
          </Typography>
          <Box component="form"
               sx={{
                   minWidth: 200, pt: 5, pb:5
               }}
               noValidate
               autoComplete="off">
            <FormGroup aria-label="position" row>
              <FormControlLabel control={<TextField id="outlined-required" label="Generic Keyword Content"  defaultValue=" " />} />
              <FormControlLabel control={<TextField required  id="outlined-required" label="Sequence" type= "number" InputLabelProps={{
                  shrink: true,
              }}
                                                  variant="filled"  />} />
            </FormGroup>
            
          </Box>
          <ButtonGroup variant="outlined" aria-label="outlined button group">
            <Button variant="contained"  onClick={() => previousStep()} endIcon={<ArrowBackIosIcon />}> Previous  </Button>
            <Button variant="contained"  onClick={() => nextStep()} endIcon={<NavigateNextIcon />}> Next  </Button>
          </ButtonGroup>
        </>
    );
};

