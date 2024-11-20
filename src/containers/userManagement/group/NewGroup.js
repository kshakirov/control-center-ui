import * as React from 'react';
import { useEffect, useState } from "react";
import axios from 'axios';
import GroupView from '../../../views/userManagement/group/./Group.js';
import PimsAppBar from '../../.././PimsAppBar.js';

import MENUS from '../../../navigation/menus';

const NewGroup = () => {
    const [state, setState] = useState([[],[]]);
    
    useEffect(() => {
        axios.get("/user-management/groups/new")
            .then(res => {
                let viewData = res.data;
                setState(viewData);
            }).catch(e => console.log(e));
    }, []);
    
    return <div>
        <PimsAppBar menus = {MENUS.USER.children} />
        <GroupView groupData ={state} breadcrumbs={["Groups", "New"]} />
    </div>;
};

export default NewGroup;
