import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import RuleSelectEntity from "../../../views/userManagement/rule/FormSelectGroup";

const SelectEntity = (props) => {
    const resourceId = props.resourceId;
    
    const [entityTypes, setEntityTypes] = useState([[], []]);
    
    useEffect(() => {
        axios.get("/user-management/resources/" + resourceId + "/items")
            .then(res => {
                let viewData = res.data;
                setEntityTypes(viewData);
            }).catch(e => {
                console.log(e);
            });
    }, [resourceId]);

    if (entityTypes.length > 2) {
        return <RuleSelectEntity
            setPermission={props.setPermission}
            setAuthorizedByParameter={props.setAuthorizedByParameter}
            setParameterValue={props.setParameterValue}
            setType={props.setType}
            defaultValueAuthorizedBy={props.defaultValueAuthorizedBy}
            optionsAuthorizeBy={props.optionsAuthorizeBy}
            defaultValueAllowed={props.defaultValueAllowed}
            defaultValueParameterValue={props.defaultValueParameterValue}
            filterVisibleFunction={props.filterVisibleFunction}
            filterButtonDisabled={props.filterButtonDisabled}
            resourceEntities={entityTypes} />;
    }
};

export default SelectEntity;
