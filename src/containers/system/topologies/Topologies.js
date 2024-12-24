import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import TopologiesView from '../../../views/system/topologies/Topologies.js';
import PimsAppBar from '../../../views/common/appBar/AppBar';

import MENUS from '../../../navigation/menus';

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

    return (
        <div>
            <PimsAppBar menu={MENUS.SYSTEM} />
            <TopologiesView topologiesData={state} breadcrumbs={["Topologies"]} />
        </div>
    );
}

export default TopologiesContainer;
