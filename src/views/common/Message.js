import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
export default function message(props){
    let messageState = props.messageState,
	message = props.message;

    return (

	<Stack sx={{ width: '100%' }} spacing={2}>
	  { messageState.errorMessage && <Alert  severity="error">{message}</Alert>}
	  { messageState.warningMessage && <Alert severity="warning">{message}</Alert>}
	  { messageState.infoMessage && <Alert severity="info">{message}</Alert>}
	  { messageState.successMessage &&  <Alert severity="success">{message}</Alert>}
	</Stack>
    );
}
