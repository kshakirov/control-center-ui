//import * as React from 'react';
import React, { useState, useCallback, useEffect } from 'react';
import useWebSocket, { ReadyState } from 'react-use-websocket';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import ButtonGroup from '@mui/material/ButtonGroup';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import DeleteIcon from '@mui/icons-material/Delete';
import AlarmIcon from '@mui/icons-material/Alarm';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import PlayCircleFilledWhiteTwoToneIcon from '@mui/icons-material/PlayCircleFilledWhiteTwoTone';
import PauseCircleOutlineTwoToneIcon from '@mui/icons-material/PauseCircleOutlineTwoTone';
import StopCircleTwoToneIcon from '@mui/icons-material/StopCircleTwoTone';
import CancelTwoToneIcon from '@mui/icons-material/CancelTwoTone';
import RestartAltTwoToneIcon from '@mui/icons-material/RestartAltTwoTone';


const updateTableData = (data, update) =>{

    return data.map( row => {
        if(row.topologyId==update.topologyId){
            return update;
        }else {
            return row;
        }
    }
                   );
};



export default function BasicTable(props) {
    const [data, setData] = React.useState(props.data); 
    const [socketUrl, setSocketUrl] = useState('ws://aws-uat:3001');
    const [messageHistory, setMessageHistory] = useState([]);
    
    const { sendMessage, lastMessage, readyState, lastJsonMessage } = useWebSocket(socketUrl);
    
    useEffect(() => {
        if (lastMessage !== null) {
            setMessageHistory((prev) => prev.concat(lastMessage));
            setData(updateTableData(data, lastJsonMessage.data));
        }
    }, [lastMessage, setMessageHistory]);
    
    const handleClickChangeSocketUrl = useCallback(
        () => setSocketUrl('ws://aws-uat:3001'),
        []
    );
  return (
    <TableContainer>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Controls</TableCell>
            <TableCell align="right">Topology</TableCell>
            <TableCell align="right">Status</TableCell>
            <TableCell align="right">Operation ID</TableCell>
            <TableCell align="right">Operation Name</TableCell>
            <TableCell align="right">Processed</TableCell>
            <TableCell align="right">LastUpdated</TableCell>
            <TableCell align="right">User</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row) => (
            <TableRow
              key={row.topologyName}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                <ButtonGroup variant="contained" aria-label="outlined primary button group">
                  <IconButton  color="primary" aria-label="resume">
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
              </TableCell>
              <TableCell align="right">{row.topologyName}</TableCell>
              <TableCell align="right">{row.status}</TableCell>
              <TableCell align="right">{row.operationId}</TableCell>
              <TableCell align="right">{row.operationName}</TableCell>
              <TableCell align="right">{row.processed}</TableCell>
              <TableCell align="right">{row.lastUpdated}</TableCell>
              <TableCell align="right">{row.user}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
