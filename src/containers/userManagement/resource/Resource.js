import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import ResourceView from '../../../views/userManagement/resource/./Resource.js';
import PimsAppBar from '../../../views/common/appBar/AppBar';

import useDocumentTitle from '../../hooks/useDocumentTitle';

import {
    USER as MENU
} from '../../../navigation/menus';

const Resource = () => {
    const id = (window.location.pathname.split('/')[2]);
    
    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.get("/user-management/resources/" + id)
            .then(res => {
                let resourceData = res.data;
                setState(resourceData);
            }).catch(e => console.log(e));
    }, [id]);

    useDocumentTitle(() => `RS - ${state.resource?.name || id}`, [state.resource?.name, id]);

    return <div>
        <PimsAppBar menu={MENU} />
        <ResourceView resourceData={state} breadcrumbs={["Resources", id]} />
    </div>;
};

export default Resource;
