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

const Header = () => <p>I am the header component</p>;

// Example: show the "previous" and "next" buttons in the footer
const Footer = () => <p>I am the footer component</p>;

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
      <button onClick={() => previousStep()}>Previous ⏮️</button>
      <button onClick={() => nextStep()}>Next ⏭</button>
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
      <button onClick={() => previousStep()}>Previous ⏮️</button>
      <button onClick={() => nextStep()}>Next ⏭</button>
    </>
  );
};
    return (
        <div>
        <Button variant="contained" textSizeSmall onClick={handleClickOpen} fullWidth>
            Create Product
          </Button>
          <Dialog open={open} >
            <DialogTitle>Basic Product Info</DialogTitle>
            <DialogContent>
              <Wizard
                startIndex={0}
        header={<Header />}
        footer={<Footer />}>
                <Step1 />
                 <Step2 />
  </Wizard>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCancel}>Cancel</Button>
              <Button >Next</Button>
            </DialogActions>
          </Dialog>
        </div>
    );
}
