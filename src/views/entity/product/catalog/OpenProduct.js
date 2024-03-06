import * as React from 'react';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import OpenInBrowserIcon from '@mui/icons-material/OpenInBrowser';
import OpenInFullIcon from '@mui/icons-material/OpenInFull';
import { useNavigate } from 'react-router-dom'; // version 5.2.0

export default function OpenProduct(props) {
    let history = useNavigate();
    const openProduct =() =>{
        console.log("its me");
        console.log(props.uuid);
        history("/products/" + props.uuid);
        
    };
    return (
        <Stack direction="row" spacing={1}>
          <IconButton aria-label="delete" onClick={openProduct}>
            <OpenInFullIcon />
          </IconButton>
          
        </Stack>
    );
}
