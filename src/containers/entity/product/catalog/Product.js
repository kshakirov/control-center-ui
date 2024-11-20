import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import ProductsView from '../../../../views/entity/product/catalog/Product.js';
import PimsAppBar from '../../../.././PimsAppBar.js';
import LinearProgress from '@mui/material/LinearProgress';
import Box from '@mui/material/Box';

import MENUS from '../../../../navigation/menus';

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

    if (state.hasOwnProperty("rows")) {
        return (
            <div >
                <PimsAppBar menus={MENUS.PRODUCT.children} />
                <ProductsView table={state} breadcrumbs={[]} />
            </div>
        );
    } else {
        return (
            <div >
                <PimsAppBar menus={MENUS.PRODUCT.children} />
                <Box sx={{ width: '100%' }}>
                    <LinearProgress />
                </Box>
            </div>
        );
    }
}


