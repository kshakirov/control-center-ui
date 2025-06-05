import * as React from 'react';
import { useEffect, useState } from "react";
import axios from 'axios';
import GroupView from '../../../views/userManagement/group/./Group.js';
import PimsAppBar from '../../../views/common/appBar/AppBar';

import useDocumentTitle from '../../hooks/useDocumentTitle';

import {
    USER as MENU
} from '../../../navigation/menus';

const NewGroup = () => {
    const [state, setState] = useState([[],[]]);
    
    useEffect(() => {
        axios.get("/user-management/groups/new")
            .then(res => {
                let viewData = res.data;
                setState(viewData);
            }).catch(e => console.log(e));
    }, []);

    useDocumentTitle('New group');
    
    return <div>
        <PimsAppBar menu = {MENU} />
        <GroupView groupData ={state} breadcrumbs={["Groups", "New"]} />
    </div>;
};

export default NewGroup;
