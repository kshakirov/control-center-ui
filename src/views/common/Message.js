import * as React from 'react';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
export default function PimsMessage(props){
    let message = props.message;
    let {updateFlagFun} = props; 
    const [messageState, setMessageState] = React.useState(()=>{
        let m = {};
        Object.keys(props.messageState).forEach(k => m[k] = props.messageState[k]);
        console.log("its me");
        console.log(m)
        return m;
    });
    console.log(messageState);
    function undoMsg(messageState){
        console.log(messageState);
        console.log(updateFlagFun);
        if(updateFlagFun){
            updateFlagFun();
        }
        Object.keys(messageState).forEach(k =>
                                          {  let m = {};
                                             m[k] = false;
                                             setMessageState(m);
                                          });
        console.log("Hi");
    }

    
    return (

	<Stack sx={{ width: '100%' }} spacing={2}>
	  { messageState.errorMessage && <Alert  severity="error" onClose={(e)=>undoMsg(messageState)}>{message}</Alert>}
	  { messageState.warningMessage && <Alert severity="warning" onClose={(e)=>undoMsg(messageState)}>{message}</Alert>}
	  { messageState.infoMessage && <Alert severity="info" onClose={(e)=>undoMsg(messageState)}>{message}</Alert>}
	  { messageState.successMessage &&  <Alert severity="success" onClose={(e)=>undoMsg(messageState)}>{message}</Alert>}
	</Stack>
          );
       
}

   
