import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';

export default function ResourceSelect(props){
    let {resources: {resources}} = props;
    //const [resource, setResource] = React.useState(defaultValueType);

    return (  <FormControl sx={{ p: 1 }} fullWidth>
                <InputLabel id="">Resource</InputLabel>
                <Select
                  labelId=""
                  id="resource-select"
                  fullWidth
                  value="Entity"
                  label="Resource"
                  
                > {resources.map((r) => <MenuItem id = {r.id} value={r.name}  key={r.name + "_key"}>{r.name}</MenuItem>)}
                  
                </Select>
                <FormHelperText>Select Resource</FormHelperText>
              </FormControl>
	   )
}
