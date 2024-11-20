import  { useEffect } from "react";
import  {useState } from "react";
import * as React from 'react';
import axios from 'axios';
import SingleSelect  from '../../../views/common/SingleSelect';

const SelectOperation = (props) => {
    const resourceId = props.resourceId;
    
    const [state, setState] = useState([[],[]]);
    
    useEffect(() => {
        axios.get("/user-management/resources/" + resourceId)
            .then(res => {
                let viewData = { operations: res.data.operations };
                setState(viewData);
            }).catch(e => console.log(e));
    }, [resourceId]);

    if (state.hasOwnProperty("operations")) {
        return <SingleSelect  label={"Operation"} defaultValue={''} menuItems={state.operations} onChange={props.onChange} />;
    } else {
        return <div />;
    }
};

export default SelectOperation;
