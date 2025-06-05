import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import GroupView from '../../../views/userManagement/group/./Group.js';
import PimsAppBar from '../../../views/common/appBar/AppBar';

import useDocumentTitle from '../../hooks/useDocumentTitle';

import {
    USER as MENU
} from '../../../navigation/menus';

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

    useDocumentTitle(() => `Group - ${id}`, [id]);

    return <div >
        <PimsAppBar menu={MENU} />
        <GroupView groupData={state} breadcrumbs={["Groups", id]} />
    </div>;
};

export default Group;
