import * as React from 'react';
import Box from '@mui/material/Box';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Checkbox from '@mui/material/Checkbox';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';
import Button from '@mui/material/Button';

export default function FormSelectGroup(props) {

    let setPermission = props.setPermission,
	setParameterValue = props.setParameterValue,
	setParameterType = props.setType,
	defaultValueAllowed= props.defaultValueAllowed,
	defaultValueType = props.defaultValueType,
	defaultValueParameterValue = props.defaultValueParameterValue,
	defaultValueAuthorizedBy = props.defaultValueAuthorizedBy,
	setAuthorizedByParameter = props.setAuthorizedByParameter,
	filterVisibleFunction = props.filterVisibleFunction,
        filterButtonDisabled = props.filterButtonDisabled,
	resourceEntities = props.resourceEntities,
	parametersOptions = props.optionsAuthorizeBy;
    const [type, setType] = React.useState(defaultValueType);
    const [allowed, setAllowed] = React.useState(defaultValueAllowed);
    const [authorizedBy, setAuthorizedBy] = React.useState(defaultValueAuthorizedBy);
    const [specificValue, setSpecificValue] = React.useState(defaultValueParameterValue);

    const handleAuthorizedBy = (event) => {
	setAuthorizedByParameter(event.target.value);
	setAuthorizedBy(event.target.value);
    };


    const handleAllowed = (event) => {
	setPermission(event.target.value);
	setAllowed(event.target.value);
    };

    const handleType  = (event) => {
	setParameterType(event.target.value);
	setType(event.target.value);
    };

    const handleSpecificValue  = (event) => {
	setParameterValue(event.target.value);
	setSpecificValue(event.target.value);
    };

    

    return (
	<div>
	  <FormControl  sx={{ p: 1 }} fullWidth >
	    <InputLabel id="demo-">Authorize By</InputLabel>
	    <Select fullWidth value={authorizedBy}      onChange={handleAuthorizedBy}>
	      {parametersOptions.map((e) =>  <MenuItem value={e.id} key={e.name + "_key"}> {e.name}</MenuItem> )} 
	    </Select>
	    <FormHelperText></FormHelperText>
	  </FormControl>

	  <FormControl  sx={{ p: 1 }} fullWidth>
	    <InputLabel id="demo-">Apply To</InputLabel>
	    <Select  fullWidth defaultValue={defaultValueType}	  value={type}	  onChange={handleType}	      >
	      <MenuItem key="all" value={"ALL"}>All </MenuItem>
	      <MenuItem key="specific" value={"SPECIFIC"}>Specific</MenuItem>
	      <MenuItem key="custom" value={"custom"}>Custom </MenuItem>
	    </Select>
	    <FormHelperText></FormHelperText>
	  </FormControl>

	  {type == "SPECIFIC" && 
	   <FormControl sx={{ p: 1 }} fullWidth>
	     <Select  fullWidth       value={specificValue}       onChange={handleSpecificValue}       >
	       {resourceEntities.map((e) =>  <MenuItem value={e.id} key={e.name + "_key"}> {e.name}</MenuItem> )}
	     </Select>
	     <FormHelperText>Choose specific item</FormHelperText>
	   </FormControl>
	  }
	  <FormControl sx={{ p: 1 }} fullWidth>
	    <InputLabel id="demo-">Permission</InputLabel>
	    <Select fullWidth
	            value={allowed}
	            onChange={handleAllowed}
	    >
	      <MenuItem key="allow" value={true}>Allow</MenuItem>
	      <MenuItem key="deny" value={false}>Deny</MenuItem>
	    </Select>
            <FormHelperText>Specifies the rule</FormHelperText>
	  </FormControl>
	  <FormControl sx={{ p: 1 }} fullWidth>
	    <Button variant="outlined" onClick={filterVisibleFunction} disabled={filterButtonDisabled}>Filter</Button>
	  </FormControl>
	</div>
    );
}
