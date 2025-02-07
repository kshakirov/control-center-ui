import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import OperationView from '../../../views/userManagement/operation/Operation.js';
import PimsAppBar from '../../../views/common/appBar/AppBar';

import {
    USER as MENU
} from '../../../navigation/menus';

const Operation = () => {
    const id = (window.location.pathname.split('/')[2]);

    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.get("/user-management/auth-operations/" + id)
            .then(res => {
                let viewData = res.data;
                setState(viewData);
            }).catch(e => console.log(e));
    }, [id]);

    return (
        <div >
            <PimsAppBar menu={MENU} />
            <OperationView operationData={state} breadcrumbs={["Operations", id]} />
        </div>
    );
};

export default Operation;
