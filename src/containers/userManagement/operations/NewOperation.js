import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import OperationView from '../../../views/userManagement/operation/Operation.js';
import PimsAppBar from '../../../views/common/appBar/AppBar';

import useDocumentTitle from '../../hooks/useDocumentTitle';

import {
    USER as MENU
} from '../../../navigation/menus';

const NewOperation = () => {
    const url = "/user-management/auth-operations/new";
    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.get(url)
            .then(res => {
                let viewData = res.data;
                setState(viewData);
            }).catch(e => console.log(e));
    }, []);

    useDocumentTitle('New operation');

    return (
        <div >
            <PimsAppBar menu={MENU} />
            <OperationView operationData={state} breadcrumbs={["Operations", "New"]} />
        </div>
    );

};

export default NewOperation;
