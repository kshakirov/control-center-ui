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


export default function SaveView() {
    const [open, setOpen] = React.useState(false);
    const [create, setCreate] = React.useState(false);
  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
      setOpen(false);
      setCreate(false);
  };

    const toggleCreate = () => {
        
        setCreate(!create);
    };
    
  return (
    <div>
      <Button variant="contained" onClick={handleClickOpen} fullWidth>
        Save View
      </Button>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Creating/Updating View</DialogTitle>
        <DialogContent>
          <DialogContentText>
            <FormGroup>
              <FormControlLabel control={<Checkbox onChange={toggleCreate} />}  label="Create" />
              <FormControlLabel control={<Checkbox  defaultChecked />} label="With Search Criteria" />
            </FormGroup>
          </DialogContentText>
          { create && <TextField            autoFocus            margin="dense"            id="name"            label="View Name"            type="text"            fullWidth            variant="standard"          />}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleClose}>Save</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
