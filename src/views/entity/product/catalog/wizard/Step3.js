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



export default function  Step3  (props) {
        const { handleStep, previousStep, nextStep } = useWizard();
        handleStep(() => {
            console.log('Going to step 4');
        });

        return (
            <>
              <Typography variant="h5" component="h5">
                Short Description (Required)
              </Typography>
              <TextField id="outlined-basic" label="Internal Reference" required variant="outlined" defaultValue=" "   />
              <Box>
              <ButtonGroup variant="outlined" aria-label="outlined button group">
                <Button variant="contained"  onClick={() => previousStep()} endIcon={<ArrowBackIosIcon />}> Previous  </Button>
                <Button variant="contained"  onClick={() => nextStep()} endIcon={<NavigateNextIcon />}> Next  </Button>
            </ButtonGroup>
            </Box>
            </>
        );
    };
   
