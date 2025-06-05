import { useEffect, useState } from "react";
import * as React from 'react';
import axios from 'axios';
import AboutView from '../../../views/system/about/./About.js';
import PimsAppBar from '../../../views/common/appBar/AppBar';

import useDocumentTitle from '../../hooks/useDocumentTitle';

import {
    SYSTEM as MENU
} from '../../../navigation/menus';

const AboutContainer = () => {
    const url = "/system/about";

    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.get(url)
            .then(res => {
                let aboutData = res.data;
                console.log(aboutData);
                setState(aboutData);
            }).catch(e => console.log(e));
    }, []);

    useDocumentTitle('About');

    return (
        <div>
            <PimsAppBar menu={MENU} />
            <AboutView aboutData={state.releases} />
        </div>
    );
}

export default AboutContainer;
