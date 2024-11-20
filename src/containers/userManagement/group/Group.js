import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import GroupView from '../../../views/userManagement/group/./Group.js';
import PimsAppBar from '../../.././PimsAppBar.js';

import MENUS from '../../../navigation/menus';

const Group = () => {
    const id = (window.location.pathname.split('/')[2]);

    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.get("/user-management/groups/" + id)
            .then(res => {
                let groupData = res.data;
                setState(groupData);
            }).catch(e => console.log(e));
    }, [id]);

    return <div >
        <PimsAppBar menus={MENUS.USER.children} />
        <GroupView groupData={state} breadcrumbs={["Groups", id]} />
    </div>;
};

export default Group;
