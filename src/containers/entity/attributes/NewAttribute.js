import { useState, useEffect } from 'react';
import axios from 'axios';

import AppBar from '../../../PimsAppBar.js';
import AttributeView from '../../../views/entity/attribute/Attribute';

export default function NewAttribute() {
    const [data, setData] = useState([[], []]);
    
    useEffect(() => {
        axios.get('/user-management/auth-operations/new')
            .then(res => setData(res.data))
            .catch(e => console.log(e));
    }, []);

    return <>
        <AppBar menus={['Attributes']} />
        <AttributeView
            data={data}
            breadcrumbs={['Attributes', 'New']} />
    </>;
};
