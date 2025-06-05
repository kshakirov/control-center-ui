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

const addParameters = () => {
    return {
        parameters: {
        }
    };
};

const addOperations = () => { return []; };

const NewResource = () => {
    const url = "/user-management/resources/new";
    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.get(url)
            .then(res => {
                let viewData = res.data;
                viewData.resource.template = addParameters();
                viewData.operations = addOperations();
                setState(viewData);
            }).catch(e => console.log(e));
    }, []);

    useDocumentTitle('New resource');

    return (
        <div >
            <PimsAppBar menu={MENU} />
            <ResourceView resourceData={state} breadcrumbs={["Resources", "New"]} />
        </div>
    );

};

export default NewResource;
