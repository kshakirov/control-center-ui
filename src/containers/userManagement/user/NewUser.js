import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import UserView from '../../../views/userManagement/user/User.js';
import PimsAppBar from '../../../views/common/appBar/AppBar';

import MENUS from '../../../navigation/menus';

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
    return (
        <div >
            <PimsAppBar menu={MENUS.USER} />
            <UserView viewData={state} breadcrumbs={["Users", id]} />
        </div>
    );

};

export default NewUser;
