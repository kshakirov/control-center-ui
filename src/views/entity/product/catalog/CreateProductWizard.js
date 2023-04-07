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
import IconButton from '@mui/material/IconButton';


import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ButtonGroup from '@mui/material/ButtonGroup';
import Step3 from './wizard/Step3';
import Step1 from './wizard/Step1';
import Step2 from './wizard/Step2';
import Step4 from './wizard/Step4';
import Step5 from './wizard/Step5';
import Step6 from './wizard/Step6';
import Step7 from './wizard/Step7';
import Step8 from './wizard/Step8';
import Step9 from './wizard/Step9';
import Step10 from './wizard/Step10';
import CloseIcon from '@mui/icons-material/Close';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    minWidth: 700,
    maxWidth: 700,
    minHeight: 1000,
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
    const [productToCreate, setProductToCreate] = React.useState({internaReference: "", image: {name: ""}, shortDescription: "<p>Hey this <strong>editor</strong> rocks 😀</p>", longDescription: "<p>Description</p>", packageDimensions: "", bulletPoints: {name: "", sequence: 0},
                                                                  genericKeywords: {name: "", sequence: 0}, listPrice: {name: ""} , minimumAdvertisedPrice: {name: ""}});

  //https://www.npmjs.com/package/react-use-wizard


    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const Header = () => <p></p>;

    const Footer = () => <p></p>;

   
    return (
        <div>
          <Button onClick={handleOpen} fullWidth variant="contained">Create</Button>
          <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
          >
            
           <Box sx={style}>
              {/* <Typography variant="h4" component="h4"> */}
              {/*   Basic Info */}
              {/* </Typography> */}
              <Box sx={{ pt: 1, pr: 5}}>
                <IconButton color="primary" aria component="label" onClick={handleClose}>
                  <CloseIcon />
                </IconButton>
              </Box>
             <Wizard
               startIndex={0}
               header={<Header />}
               footer={<Footer />}>
               <Step1 product={productToCreate} setProductToCreateFunc={setProductToCreate}  />
                <Step2 product={productToCreate} setProductToCreateFunc={setProductToCreate} />
                <Step3 product={productToCreate} setProductToCreateFunc={setProductToCreate} />
                <Step4 product={productToCreate} setProductToCreateFunc={setProductToCreate} />
                <Step5  product={productToCreate} setProductToCreateFunc={setProductToCreate} />
                <Step6 product={productToCreate} setProductToCreateFunc={setProductToCreate} />
                <Step7 product={productToCreate} setProductToCreateFunc={setProductToCreate} />
                <Step8 product={productToCreate} setProductToCreateFunc={setProductToCreate} />
                <Step9 product={productToCreate} setProductToCreateFunc={setProductToCreate} />
                <Step10 product={productToCreate} setProductToCreateFunc={setProductToCreate} />
              </Wizard>
       
            </Box>
          </Modal>
        </div>
    );
    
}
