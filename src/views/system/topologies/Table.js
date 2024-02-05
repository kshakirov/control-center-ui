//import * as React from 'react';
import React, { useEffect } from 'react';
import useWebSocket from 'react-use-websocket';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Controls from "./Controls.js";

const updateTableData = (data, update) => {
  return data.map(row => {
    if (row.topologyId === update.topologyId) {
      return update;
    } else {
      return row;
    }
  });
};

export default function BasicTable(props) {
    const [data, setData] = React.useState(props.data); 
    
    const { lastMessage, lastJsonMessage } = useWebSocket('ws://aws-uat:3001');
    
    useEffect(() => {
        if (lastMessage !== null) {
            setData(preData => updateTableData(preData, lastJsonMessage.data));
            console.log(lastJsonMessage);
        }
    }, [lastMessage, lastJsonMessage]);
    
  return (
    <TableContainer>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell align="right">Controls</TableCell>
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
                <Controls topologyId={row.topologyId}/>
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
