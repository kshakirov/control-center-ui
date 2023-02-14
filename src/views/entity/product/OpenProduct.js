import * as React from 'react';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import OpenInBrowserIcon from '@mui/icons-material/OpenInBrowser';
import OpenInFullIcon from '@mui/icons-material/OpenInFull';

export default function OpenProduct(props) {
    const openProduct =() =>{
        console.log("its me");
    };
  return (
    <Stack direction="row" spacing={1}>
      <IconButton aria-label="delete" onClick={openProduct}>
        <OpenInFullIcon />
      </IconButton>
      
    </Stack>
  );
}
