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

export default function  Step6  (props) {
    const { handleStep, previousStep, nextStep } = useWizard();
    handleStep(() => {
        console.log('Going to step 7');
    });

    const addBulletPointsName = (v) => {
        let newProduct = {...props.product, bulletPoints: {name: v.target.value, sequence: props.product.bulletPoints.sequence}};
        props.setProductToCreateFunc(newProduct);
    };

    return (
        <>
          <Typography variant="h5" component="h5">
            Bullet Points (Optional)
          </Typography>
          <Box component="form"
               sx={{
                   minWidth: 200, pt: 5, pb:5
               }}
               noValidate
               autoComplete="off">
            <FormGroup aria-label="position" row>
              <FormControlLabel control={<TextField id="outlined-required" label="Bullet Points Content" onChange={addBulletPointsName}  defaultValue=" " value={props.product.bulletPoints.name} />} />
              <FormControlLabel control={<TextField required  id="outlined-required" label="Sequence" type= "number" value={props.product.bulletPoints.sequence} InputLabelProps={{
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

