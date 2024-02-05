import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import RoleView from '../../views/role/./Role.js';
import PimsAppBar from '../.././PimsAppBar.js';

const Role = () => {
    const id = (window.location.pathname.split('/')[2]);

    const [state, setState] = useState([[], []]);
    
    useEffect(() => {
        axios.get("/user-management/roles/" + id)
            .then(res => {
                let roleData = res.data;
                setState(roleData);
            }).catch(e => console.log(e));
    }, [id]);

    return <div >
        <PimsAppBar menus={['Users', 'Groups', 'Roles', 'Resources', "Operations", "Rules"]} />
        <RoleView roleData={state} breadcrumbs={["Roles", id]} />
    </div>;
};

export default Role;
