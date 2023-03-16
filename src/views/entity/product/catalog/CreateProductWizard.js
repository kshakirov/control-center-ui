import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Checkbox from '@mui/material/Checkbox';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import axios from 'axios';
import { Wizard, useWizard } from 'react-use-wizard';


import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import SendIcon from '@mui/icons-material/Send';

import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ButtonGroup from '@mui/material/ButtonGroup';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};

export default function CreateProduct(props) {
    const url = "/entity/products/views";
    const [open, setOpen] = React.useState(false);
    const [create, setCreate] = React.useState(false);
    const [defaultView, setDefaultView] = React.useState(false);
    let viewNameToCreate = "";

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleCancel=()=> {
        setOpen(false);
        setCreate(false);
    };



    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const Header = () => <p></p>;

    // Example: show the "previous" and "next" buttons in the footer
    const Footer = () => <p></p>;

    // Example: Wrap steps in an `<AnimatePresence` from framer-motion 
    //const Wrapper = () => <AnimatePresence exitBeforeEnter />;

    
    const Step1 = () => {
        const { handleStep, previousStep, nextStep } = useWizard();

        // Attach an optional handler
        handleStep(() => {
            alert('Going to step 2');
        });

        return (
            <>
              <Typography  sx={{ mt: 2 }}>
                The sku or Internal Reference, must be unique
              </Typography>
              <br/>
              <TextField id="outlined-basic" label="Internal Reference" required variant="outlined" defaultValue=" "   />
              <br/>
              <br/>
              <Button variant="contained"  onClick={() => nextStep()} endIcon={<NavigateNextIcon />}> Next  </Button>
              {/* <button onClick={() => previousStep()}>Previous ⏮️</button> */}
              {/* <button onClick={() => nextStep()}>Next ⏭</button> */}
            </>
        );
    };


    const Step2 = () => {
        const { handleStep, previousStep, nextStep } = useWizard();

        // Attach an optional handler
        handleStep(() => {
            alert('Going to step 3');
        });

        return (
            <>
              
              <ButtonGroup variant="outlined" aria-label="outlined button group">
                <Button variant="contained"  onClick={() => previousStep()} endIcon={<ArrowBackIosIcon />}> Previous  </Button>
                <Button variant="contained"  onClick={() => nextStep()} endIcon={<NavigateNextIcon />}> Next  </Button>
              </ButtonGroup>
              {/* <button onClick={() => previousStep()}>Previous ⏮️</button> */}
              {/* <button onClick={() => nextStep()}>Next ⏭</button> */}
            </>
        );
    };
   
    return (
        <div>
          <Button onClick={handleOpen}>Open modal</Button>
          <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
          >
            <Box sx={style}>
              <Typography id="modal-modal-title" variant="h6" component="h2">
                BASIC INFO
              </Typography>
           
              <Wizard
                startIndex={0}
                header={<Header />}
                footer={<Footer />}>
                <Step1 />
                <Step2 />
              </Wizard>
              <Button onClick={handleClose}>Cancel</Button>
            </Box>
          </Modal>
        </div>
    );
    
}
