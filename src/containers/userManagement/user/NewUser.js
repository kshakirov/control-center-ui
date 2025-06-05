import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import UserView from '../../../views/userManagement/user/User.js';
import PimsAppBar from '../../../views/common/appBar/AppBar';

import useDocumentTitle from '../../hooks/useDocumentTitle';

import {
    USER as MENU
} from '../../../navigation/menus';

const NewUser = () => {
    let id = (window.location.pathname.split('/')[2]);
    const url = "/user-management/users/new";
    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.get(url)
            .then(res => {
                let viewData = res.data;
                setState(viewData);
            }).catch(e => console.log(e));
    }, []);

    useDocumentTitle('New user');

    return (
        <div >
            <PimsAppBar menu={MENU} />
            <UserView viewData={state} breadcrumbs={["Users", id]} />
        </div>
    );

};

export default NewUser;
