import React, { useState, useCallback, useEffect } from 'react';
import PlayCircleFilledWhiteTwoToneIcon from '@mui/icons-material/PlayCircleFilledWhiteTwoTone';
import PauseCircleOutlineTwoToneIcon from '@mui/icons-material/PauseCircleOutlineTwoTone';
import StopCircleTwoToneIcon from '@mui/icons-material/StopCircleTwoTone';
import CancelTwoToneIcon from '@mui/icons-material/CancelTwoTone';
import RestartAltTwoToneIcon from '@mui/icons-material/RestartAltTwoTone';
import ButtonGroup from '@mui/material/ButtonGroup';
import IconButton from '@mui/material/IconButton';
import axios from 'axios';
import Tooltip from '@mui/material/Tooltip';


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
          <Tooltip title="Resume">
            <IconButton  color="primary" aria-label="resume" onClick={(e)=>sendCommand(topologyId, "resume")}>
              <PlayCircleFilledWhiteTwoToneIcon/>
            </IconButton>
          </Tooltip>
          <Tooltip title="Pause">
            <IconButton color="secondary" aria-label="pause">
              <PauseCircleOutlineTwoToneIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Stop operation">
            <IconButton color="warning" aria-label="stop">
              <StopCircleTwoToneIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Stop topology">
            <IconButton color="error" aria-label="cancel">
              <CancelTwoToneIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Reboot">
            <IconButton color="error" aria-label="reload">
              <RestartAltTwoToneIcon />
            </IconButton>
          </Tooltip>
        </ButtonGroup>
    );

}
