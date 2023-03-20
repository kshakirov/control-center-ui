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
import Step3 from './wizard/Step3';
import Step1 from './wizard/Step1';
import Step2 from './wizard/Step2';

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

  //https://www.npmjs.com/package/react-use-wizard


    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const Header = () => <p></p>;

    const Footer = () => <p></p>;

   
    return (
        <div>
          <Button onClick={handleOpen}>Create</Button>
          <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
          >
            <Box sx={style}>
              <Typography variant="h4" component="h4">
                Basic Info
              </Typography>
           
              <Wizard
                startIndex={0}
                header={<Header />}
                footer={<Footer />}>
                <Step1 />
                <Step2 />
                <Step3/>
              </Wizard>
              <Button onClick={handleClose}>Cancel</Button>
            </Box>
          </Modal>
        </div>
    );
    
}
