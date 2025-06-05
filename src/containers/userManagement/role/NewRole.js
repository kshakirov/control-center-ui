import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import RoleView from '../../../views/userManagement/role/Role.js';
import PimsAppBar from '../../../views/common/appBar/AppBar';

import useDocumentTitle from '../../hooks/useDocumentTitle';

import {
    USER as MENU
} from '../../../navigation/menus';

const NewRole = () => {
    const url = "/user-management/roles/new";
    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.get(url)
            .then(res => {
                let viewData = res.data;
                setState(viewData);
            }).catch(e => console.log(e));
    }, []);

    useDocumentTitle('New role');

    return (
        <div >
            <PimsAppBar menu={MENU} />
            <RoleView roleData={state} breadcrumbs={["Roles", "New"]} />
        </div>
    );

};

export default NewRole;
