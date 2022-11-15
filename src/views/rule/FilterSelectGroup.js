import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import FilterAttributesSelectView from "./FilterAttributesSelect";
import FilterAttributesSelectContainer from "../../containers/rule/./FilterAttributesSelect";

export default function FilterSelectGroup(props) {
    const [filterBy, setFilterBy] = React.useState(props.filterBy ? props.filterBy : '');
    const [filterType, setFilterType] = React.useState(props.filterType);
    const [action, setAction] = React.useState(props.action);
    const [attribute, setAttribute] = React.useState(props.value ? props.value : '');
    let setActionFunction = props.setActionFunction,
        setFilterTypeFunction = props.setFilterTypeFunction,
        attributesOptions = props.attributesOptions ,
        filterByOptions = props.filterByOptions,
        attributesOptonsUrl = props.attributesOptionsUrl,
        setValueFunction = props.setValueFunction,
        setFilterByFunction = props.setFilterByFunction;
    console.log(props.filterBy);

    const handleFilterBy = (event) => {
        let f = filterByOptions.find(e => e.id==event.target.value);
        setFilterByFunction(event.target.value, f.name);
	setFilterBy(event.target.value);
    };
    
    const handleFilterType = (event) => {
	setFilterType(event.target.value);
        setFilterTypeFunction(event.target.value);
    };

    const handleAction = (event) => {
	setAction(event.target.value);
        setActionFunction(event.target.value);
        
    };

   
    
    return (
	<div>
	  <FormControl  sx={{ p: 1 }} fullWidth>
	    <InputLabel id="demo-simple-select-helper-label">Filter By</InputLabel>
	    <Select
	      labelId="demo-simple-select-helper-label"
	      id="demo-simple-select-helper"
	      value={filterBy}
	      label="Filter By"
	      onChange={handleFilterBy}
	    >
              {filterByOptions.map((o) =>  <MenuItem key={o.name} value={o.id}>{o.name}</MenuItem>)}
	    </Select>
	    <FormHelperText>Setting attribute to fileter on Metadata side</FormHelperText>
	  </FormControl>
	  <FormControl  sx={{ p: 1 }} fullWidth>
	    <InputLabel id="demo-simple-select-helper-label">Filter Type</InputLabel>
	    <Select
	      value={filterType}
	      onChange={handleFilterType} 
	      displayEmpty
	      inputProps={{ 'aria-label': 'Without label' }}
	    >
	      <MenuItem key="all" value={"ALL"}>All</MenuItem>
	      <MenuItem key = "specific" value={"SPECIFIC"}>Specific</MenuItem>
	      <MenuItem key="custom" value={"CUSTOM"}>Custom</MenuItem>
	    </Select>
	    <FormHelperText>Choose which attributes to filter</FormHelperText>
	  </FormControl>

	  { filterType=="SPECIFIC"  &&
            <FilterAttributesSelectContainer
              attributeValue={attribute}
              attributesOptions = {attributesOptions}
              attributesOptonsUrl={attributesOptonsUrl}
              setValueFunction = {setValueFunction}/>
	  }


	  <FormControl  sx={{ p: 1 }} fullWidth>
	    <InputLabel id="demo-simple-select-helper-label-1">Action</InputLabel>
	    <Select
	      value={action}
	      onChange={handleAction}
	      displayEmpty
	      inputProps={{ 'aria-label': 'Without label' }}
	    >
	      <MenuItem key="ignore" value={"IGNORE"}>Ignore</MenuItem>
	      <MenuItem key="deny" value={"DENY"}>Deny</MenuItem>
	      <MenuItem key="allow" value={"ALLOW"}>Allow</MenuItem>
	      <MenuItem key="skup" value={"SKIP"}>Skip</MenuItem>
	    </Select>
	    <FormHelperText>Choose which attributes to filter</FormHelperText>
	  </FormControl>
	</div>
    );
}
