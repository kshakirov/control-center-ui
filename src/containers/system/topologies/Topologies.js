import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import TopologiesView from '../../../views/system/topologies/Topologies.js';
import PimsAppBar from '../../../views/common/appBar/AppBar';

import useDocumentTitle from '../../hooks/useDocumentTitle';

import {
    SYSTEM as MENU
} from '../../../navigation/menus';

const TopologiesContainer = () => {
    const url = "/system/topologies";

    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.get(url)
            .then(res => {
                let topologiesData = res.data;
                setState(topologiesData);
            }).catch(e => console.log(e));
    }, []);

    useDocumentTitle('Topologies');

    return (
        <div>
            <PimsAppBar menu={MENU} />
            <TopologiesView topologiesData={state} breadcrumbs={["Topologies"]} />
        </div>
    );
}

export default TopologiesContainer;
