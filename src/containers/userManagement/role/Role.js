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

const Role = () => {
    const id = (window.location.pathname.split('/')[2]);

    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.get("/user-management/roles/" + id)
            .then(res => setState(res.data))
            .catch(e => console.log(e));
    }, [id]);

    useDocumentTitle(() => `Role - ${state.role?.name || id}`, [state.role?.name, id]);

    return <div >
        <PimsAppBar menu={MENU} />
        <RoleView roleData={state} breadcrumbs={["Roles", id]} />
    </div>;
};

export default Role;