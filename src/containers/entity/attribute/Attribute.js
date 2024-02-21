import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

import AppBar from '../../../PimsAppBar.js';
import AttributeView from '../../../views/entity/attribute/Attribute';

export default function Attribute() {
    const {
        id
    } = useParams();

    const [data, setData] = useState([[], []]);
    
    useEffect(() => {
        axios.get('/user-management/auth-operations/' + id)
            .then(res => setData(res.data))
            .catch(e => console.log(e));
    }, [id]);

    return <>
        <AppBar menus={['Attributes']} />
        <AttributeView
            data={data}
            breadcrumbs={['Attributes', id]} />
    </>;
};
