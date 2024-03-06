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
import axios from 'axios';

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
    const [addedColumns, setAddedColumns] = React.useState(props.table.attributes.filter(c=> c.selected));
    let ac = props.table.attributes.filter(c=> c.selected);
    const url = "/entity/products";
    const [open, setOpen] = React.useState(false);
    
    const updateTableWithAddedColumns = (selected) => {
        let body = {...setTableColumnHeadersAttributes(selected, props.table), rows:[]};
        props.setLoadingFunc(true);
        axios.post(url, body)
	    .then(res => {
                let newTable = {...res.data};
                props.setTableFunc(newTable);
                props.setLoadingFunc(false);
                setOpen(false);
	    }).catch(e => console.log(e));
       
    };
    const handleClickOpen = () => {
        setOpen(true);
    };
    const handleCancel = () => {
        setOpen(false);
    };
    const handleChange = (event) => {
        let selected = event.target.value;
        ac = selected.map(s => {
            return {...s, selected: true};
        });
        setAddedColumns(selected.map(s => {
            return {...s, selected: true};
        }));
        return updateTableWithAddedColumns(selected);
    };

    
    return (
        <div>
          <Button textSizeSmall  variant="contained"  fullWidth onClick={handleClickOpen}  >ADD</Button>
          <Dialog open={open}  fullWidth>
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
                  value={ac}
                  onChange={handleChange}
                  input={<OutlinedInput label="Column" />}
                  renderValue={(selected) => selected.map(s => s.name + ",")}
                  MenuProps={MenuProps}
                >
                  {props.table.attributes.map((c) => (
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
            </DialogActions>
          </Dialog>
          
        </div>
    );

    function setTableColumnHeadersAttributes(selected, table){
         console.log("dfdfd");
        let ids = selected.map(s => s.id);
        let newColumnHeaders = {columnHeaders: selected.map(s =>s)};
        let newAttributes  = {attributes:  table.attributes.map(a => {
            if(ids.includes(a.id)){
                a.selected = true;
                return a;
            }else {
                a.selected = false;
                return a;
            }
        })};
        let newTable = {...table, ...newColumnHeaders, ...newAttributes};
        return newTable;
    }
}
