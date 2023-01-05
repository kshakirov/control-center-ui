import React, { useState, useCallback, useEffect } from 'react';
import PlayCircleFilledWhiteTwoToneIcon from '@mui/icons-material/PlayCircleFilledWhiteTwoTone';
import PauseCircleOutlineTwoToneIcon from '@mui/icons-material/PauseCircleOutlineTwoTone';
import StopCircleTwoToneIcon from '@mui/icons-material/StopCircleTwoTone';
import CancelTwoToneIcon from '@mui/icons-material/CancelTwoTone';
import RestartAltTwoToneIcon from '@mui/icons-material/RestartAltTwoTone';
import ButtonGroup from '@mui/material/ButtonGroup';
import IconButton from '@mui/material/IconButton';
import axios from 'axios';


const sendCommand  = (id, segment) =>{
    console.log(id);
    return axios.get(`/system/topologies/control/${segment}/${id}`)
	.then(res => {
	    console.log(res.data);
	}).catch(e => console.log(e));
};

export default function Controls(props) {
    let topologyId=props.topologyId;

    return (
	<ButtonGroup variant="contained" aria-label="outlined primary button group">
          <IconButton  color="primary" aria-label="resume" onClick={(e)=>sendCommand(topologyId, "resume")}>
            <PlayCircleFilledWhiteTwoToneIcon/>
          </IconButton>
          <IconButton color="secondary" aria-label="pause">
            <PauseCircleOutlineTwoToneIcon />
          </IconButton>
          <IconButton color="warning" aria-label="stop">
            <StopCircleTwoToneIcon />
          </IconButton>
          <IconButton color="error" aria-label="cancel">
            <CancelTwoToneIcon />
          </IconButton>
          <IconButton color="error" aria-label="reload">
            <RestartAltTwoToneIcon />
          </IconButton>
        </ButtonGroup>
    );

}
