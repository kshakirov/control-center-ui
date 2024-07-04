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

export default function SaveView(props) {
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
    const toggleDefault = () => {
        setDefaultView(!defaultView);
    };

    const createViewName=(ev) => {
        viewNameToCreate = ev.target.value;
    };
    const handleSave = () => {
        let body = {columnHeaders: props.table.columnHeaders, default: defaultView};
        if(create){
            body.name = viewNameToCreate;
        }else{
            body.name = props.currentUserView.name;
            body.id = props.currentUserView.id;
            
        }
     
        props.setLoadingFunc(true);
        axios.post(url, body)
	    .then(res => {
                console.log(res.data);
                let newTable = {...props.table, userViews: res.data.userViews};
                props.setTableFunc(newTable);
                setOpen(false);
                setCreate(false);
                 props.setLoadingFunc(false);
	    }).catch(e => {
                console.log(e);
                setOpen(false);
                setCreate(false);
                props.setLoadingFunc(false);
            });
    };

    const toggleCreate = () => {
        setCreate(!create);
    };
    
    return (
        <div>
          <Button variant="contained" textSizeSmall onClick={handleClickOpen} fullWidth>
            Save
          </Button>
          <Dialog open={open} >
            <DialogTitle>Creating/Updating View</DialogTitle>
            <DialogContent dividers>
              <DialogContentText>
                <FormGroup>
                  <FormControlLabel control={<Checkbox onChange={toggleCreate} />}  label="Create" />
                  <FormControlLabel control={<Checkbox  defaultChecked />} label="With Search Criteria" />
                  <FormControlLabel control={<Checkbox  onChange={toggleDefault}  />} label="Default" />
                </FormGroup>
              </DialogContentText>
              { create &&
                <TextField     autoFocus   margin="dense"     id="name"            label="View Name"            type="text"            fullWidth            variant="standard" onChange={createViewName}          />
              }
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCancel}>Cancel</Button>
              <Button onClick={handleSave}>Save</Button>
            </DialogActions>
          </Dialog>
        </div>
    );
}
