import * as React from 'react';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import ListItemText from '@mui/material/ListItemText';
import Select from '@mui/material/Select';
import Checkbox from '@mui/material/Checkbox';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
    PaperProps: {
        style: {
            maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
            width: 250,
        },
    },
};


export default function AddColumns(props) {
    const [addedColumns, setAddedColumns] = React.useState(props.table.columnHeaders.filter(c=>c.selected));

    const [open, setOpen] = React.useState(false);
    const handleClose = () => {
        setOpen(false);
    };
    const handleClickOpen = () => {
        setOpen(true);
    };
    const handleCancel = () => {
        setOpen(false);
    };
    const handleChange = (event) => {
        let selected = event.target.value;
        console.log(selected);
        setAddedColumns(selected.map(s => {
            let with_selected = {selected: true};
            return {...s, ...with_selected};
            
        }));
        props.setTableFunc(setTableColumnHeaders(selected, props.table));
    };

    return (
        <div>
          <Button variant="contained"  fullWidth onClick={handleClickOpen} >Add Column</Button>
          <Dialog open={open} onClose={handleClose} fullWidth>
            <DialogTitle>Search</DialogTitle>
            <DialogContent>
              <DialogContentText>
                Select Column: 
              </DialogContentText>
              
              <FormControl sx={{ m: 1, width: 300 }}>
                <InputLabel id="demo-multiple-checkbox-label">Tag</InputLabel>
                <Select
                  labelId="demo-multiple-checkbox-label"
                  id="demo-multiple-checkbox"
                  multiple
                  value={props.table.columnHeaders.filter(c=>c.selected)}
                  onChange={handleChange}
                  input={<OutlinedInput label="Column" />}
                  renderValue={(selected) => selected.map(s => s.name + ",")}
                  MenuProps={MenuProps}
                >
                  {props.table.columnHeaders.map((c) => (
                      <MenuItem key={c.name} value={c}>
                        <Checkbox checked={c.selected} />
                        <ListItemText primary={c.name} />
                      </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCancel}>Cancel</Button>
              <Button onClick={handleClose}>Add Columns</Button>
            </DialogActions>
          </Dialog>
          
        </div>
    );

    function setTableColumnHeaders(selected, table){
        let ids = selected.map(s => s.id);
        let newColumnHeaders = {columnHeaders:  table.columnHeaders.map(c => {
            if(ids.includes(c.id)){
                c.selected = true;
                return c;
            }else {
                c.selected = false;
                return c;
            }
        })};
        let newTable = {...table, ...newColumnHeaders};
        return newTable;
    }
}
