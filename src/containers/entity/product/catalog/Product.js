import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import ProductsView from '../../../../views/entity/product/catalog/Product.js';
import PimsAppBar from '../../../../views/common/appBar/AppBar';
import LinearProgress from '@mui/material/LinearProgress';
import Box from '@mui/material/Box';

import useDocumentTitle from '../../../hooks/useDocumentTitle';

import {
    PRODUCT as MENU
} from '../../../../navigation/menus';

export default function PimsGroups(props) {
    const url = "/entity/products";

    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.post(url, {})
            .then(res => {
                let t = JSON.parse(JSON.stringify(res.data));
                t.timestamp = Date.now();
                setState(t);
            }).catch(e => console.log(e));
    }, []);

    useDocumentTitle('Products');

    if (state.hasOwnProperty("rows")) {
        return (
            <div >
                <PimsAppBar menu={MENU} />
                <ProductsView table={state} breadcrumbs={[]} />
            </div>
        );
    } else {
        return (
            <div >
                <PimsAppBar menu={MENU} />
                <Box sx={{ width: '100%' }}>
                    <LinearProgress />
                </Box>
            </div>
        );
    }
}


