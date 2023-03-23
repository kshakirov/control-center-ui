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


import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import { convertToRaw } from 'draft-js';
import draftToHtml from 'draftjs-to-html';
import htmlToDraft from 'html-to-draftjs';


export default function  Step3  (props) {
    const [value, setValue] = React.useState('');
    const [editorState, setEditorState] = React.useState("");
    const editorChanged = (v) =>{
      
        setEditorState(v);
    };
    const { handleStep, previousStep, nextStep } = useWizard();
        handleStep(() => {
            console.log('Going to step 4');
        });

    

        return (
            <>
              <Typography variant="h5" component="h5">
                Short Description (Required)
              </Typography>
           
              <Box sx={{
                  minHeight: 300
              }}>
              <Editor
                editorState={editorState}
                toolbarClassName="toolbarClassName"
                wrapperClassName="wrapperClassName"
                editorClassName="editorClassName"
                onEditorStateChange={editorChanged}
              />
                 <TextField id="outlined-basic" label="HTML OUTPUT" required variant="outlined" defaultValue=" " 
            value={  typeof editorState.getCurrentContent === 'function' ?  draftToHtml(convertToRaw(editorState.getCurrentContent())) : ""} 
                                           />   
</Box>
              
             
              <Box>
              <ButtonGroup variant="outlined" aria-label="outlined button group">
                <Button variant="contained"  onClick={() => previousStep()} endIcon={<ArrowBackIosIcon />}> Previous  </Button>
                <Button variant="contained"  onClick={() => nextStep()} endIcon={<NavigateNextIcon />}> Next  </Button>
            </ButtonGroup>
            </Box>
            </>
        );
    };
   
