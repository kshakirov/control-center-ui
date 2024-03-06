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

import { EditorState, convertToRaw, ContentState } from 'draft-js';
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import draftToHtml from 'draftjs-to-html';
import htmlToDraft from 'html-to-draftjs';


export default function  Step4  (props) {
    const html =props.product.longDescription ;// '<p>Hey this <strong>editor</strong> rocks 😀</p>';
    const contentBlock = htmlToDraft(html);
    const contentState = ContentState.createFromBlockArray(contentBlock.contentBlocks);
    const [value, setValue] = React.useState('');
    const [editorState, setEditorState] = React.useState(EditorState.createWithContent(contentState));
    const editorChanged = (v) =>{
        if (typeof v.getCurrentContent === 'function' ) {
            let newProduct = {...props.product, longDescription:  draftToHtml(convertToRaw(v.getCurrentContent())) };
            props.setProductToCreateFunc(newProduct);
        }
        setEditorState(v);
    };
    const { handleStep, previousStep, nextStep } = useWizard();
    handleStep(() => {
        console.log('Going to step 5');
    });

    return (
        <>
          <Typography variant="h5" component="h5">
            Long Description (Required)
          </Typography>
          <Box component="form"
               sx={{
                   minWidth: 200, pt: 5, pb:5
               }}
               noValidate
               autoComplete="off">
            <Editor
              editorState={editorState}
              toolbarClassName="toolbarClassName"
              wrapperClassName="wrapperClassName"
              editorClassName="editorClassName"
              onEditorStateChange={editorChanged}
            />
            <TextField fullWidth  id="outlined-basic" label="HTML OUTPUT" required variant="outlined" defaultValue=" " 
                       value={  typeof editorState.getCurrentContent === 'function' ?  draftToHtml(convertToRaw(editorState.getCurrentContent())) : ""} 
            />   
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

