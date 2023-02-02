import * as React from 'react';
import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import DirectionsIcon from '@mui/icons-material/Directions';
import AddIcon from '@mui/icons-material/Add';
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle';

export  function ParameterName(props) {
    const [value, setValue] = React.useState();
    let placeholder = props.placeholder,
        defaultValue = props.defaultValue,
        index  = props.index,
        changeValueFunction = props.changeValueFunction,
        addFunction = props.addFunction,
        removeFunction = props.removeFunction;
    const onChange =(e) =>{
        setValue(e.target.value);
        changeValueFunction(e.target.value);
    };
    
    return (
        <Paper
          component="form"
          sx={{ p: '2px 4px', display: 'flex', alignItems: 'center' }}
          key={`${index}_paper`}
        >
          <IconButton sx={{ p: '10px' }} color="primary"  aria-label="menu" onClick={addFunction} key={`${index}_add`}>
            <AddIcon key={`${index}_add_icon`}/>
          </IconButton>
          <InputBase defaultValue={defaultValue} key={`${index}_input`}
            sx={{ ml: 1, flex: 1 }}
            placeholder="Parameter Name"
                     inputProps={{ 'aria-label': 'search google maps' }}
                     onChange={onChange}
          /> 
        
          <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical"  key={`${index}_divider`} />
          <IconButton color="primary" sx={{ p: '10px' }} aria-label="directions" onClick={e => removeFunction(index,e )} key={`${index}_remove`}>
            <RemoveCircleIcon key={`${index}_rem_circle`} />
          </IconButton>
        </Paper>
    );
}

export default function AddRemoveParameters(props){
    const [parameterKeys, setParameterKeys] = React.useState(props.parameterKeys),
          changeParameterKeysParentFunction = props.changeParameterKeysParentFunction;
    return (
        <div key={"arp"}>
          {
              parameterKeys.map((key,index) =>  {
                                  return   <ParameterName
                                             defaultValue = {key}
                                             index = {index}
                                             placeholder={"Parameter Name"}              
                                             addFunction={v=> {
                                                 setParameterKeys([...parameterKeys, "new Id" ]);
                                                 changeParameterKeysParentFunction([...parameterKeys, "new Id" ]);
                                             }}
                                             removeFunction = {(v, e) =>
                                                               {
                                                                   setParameterKeys(parameterKeys.filter((p, i) => i !=v));
                                                                   changeParameterKeysParentFunction(parameterKeys.filter((p, i) => i !=v));
                                                               }}
                                             changeValueFunction = {
                                                 newValue => {
                                                     parameterKeys[index] = newValue;
                                                      setParameterKeys([...parameterKeys]);
                                                     changeParameterKeysParentFunction([...parameterKeys]);
                                                 }
                                             }
                                  />
                              } )
                        }
        </div>);
}
