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
import OutlinedInput from '@mui/material/OutlinedInput';

import Input from '@mui/material/Input';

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

    const addPackageDimension = (v) => {
        let newProduct = {...props.product, packageDimensions: v.target.value};
        props.setProductToCreateFunc(newProduct);
    };

    const addBulletPointsName = (v) => {
        let newProduct = {...props.product, bulletPoints: {name: v.target.value, sequence: props.product.bulletPoints.sequence}};
        props.setProductToCreateFunc(newProduct);
    };

    return (
        <>
          <Typography variant="h5" component="h5">
            Internal Reference
          </Typography>
           <Box
      component="form"
      sx={{
        '& .MuiTextField-root': { m: 1, width: '30ch' },
      }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          id="outlined-error"
          label="Internal Reference"
          defaultValue=""
          value={props.product.internalReference}  onChange={addInternalReference}
        />
        {/* <TextField */}
        {/*   error */}
        {/*   id="outlined-error-helper-text" */}
        {/*   label="Right" */}
        {/*   defaultValue="Hello World" */}
        {/*   helperText="Incorrect entry." */}
        {/* /> */}
      </div>
      <div>
        <TextField
          id="filled-error"
          label="Bullet Points Content"
          onChange={addBulletPointsName}
          defaultValue=" "
          value={props.product.bulletPoints.name} 
          /* variant="filled" */
        />
        <TextField
          type="number"
          inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }} 
          id="filled-error-helper-text"
          label="Bullet Points Sequence"
          defaultValue=""
          helperText=""
          /* variant="filled" */
        />
      </div>
      <div>
        <TextField
          
          id="standard-error"
          label="Package Dimension"
          variant="standard"
          value={props.product.packageDimensions}
          defaultValue=" "
          onChange={addPackageDimension}
        />
        <TextField
          type='number'
          id="standard-error-helper-text"
          label="Package Sequence"
          defaultValue=""
          helperText="."
          variant="standard"
        />
      </div>
    </Box>
          {/* <Box component="form" */}
          {/*      sx={{ */}
          {/*           pt: 5, pb:5 */}
          {/*      }} */}
          {/*      noValidate */}
          {/*      autoComplete="off"> */}
          {/*   <FormGroup aria-label="position" row> */}
          {/*     <FormControlLabel control={ */}
          {/*         <TextField id="outlined-required" label="Internal Reference"  defaultValue="" value={props.product.internalReference}  onChange={addInternalReference} /> */}
          {/*     } /> */}
              
          {/*   </FormGroup> */}
            
          {/* </Box> */}
          <Box sx={{position: 'absolute',  top: '90%', left: '10%',}}>
            <Button variant="outlined"  onClick={() => nextStep()} endIcon={<NavigateNextIcon />}> Next  </Button>
        </Box>
        </>
    );
};
