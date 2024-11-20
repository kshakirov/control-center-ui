import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import FilterAttributesSelectView from '../../../views/userManagement/rule/FilterAttributesSelect';

export default function FilterAttributesSelect(props) {
    let attributeValue = props.attributeValue,
        attributesOptonsUrl = props.attributesOptonsUrl,
        setValueFunction = props.setValueFunction;

    const [state, setState] = useState([[], []]);

    useEffect(() => {
        axios.get(attributesOptonsUrl)
            .then(res => {
                let options = res.data;
                setState(options);
            }).catch(e => console.log(e));
    }, [attributesOptonsUrl]);

    return (
        <FilterAttributesSelectView
            attributeValue={attributeValue}
            attributesOptions={state}
            setValueFunction={setValueFunction} />
    );
}
