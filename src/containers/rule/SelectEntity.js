import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import RuleSelectEntity from "../../views/rule/./FormSelectGroup";


const getResource = (id, resources) =>{
    return     resources.find(r => r.resource.id == id);
};

const getAuthorizeByParameters = (id, resources) =>{
    let  r = getResource(id, resources);
    if(r.hasOwnProperty("template")){
        if(r.template.hasOwnProperty("parameters")){
            return Object.keys(r.template.parameters).map(k => {
                return {
                    id:  r.template.parameters[k]["id"],
                    name: k
                };
            }
                                                       );
                                                        
        }
    }
    return [];
};



const SelectEntity = (props) => {
    
    const resourceId = props.resourceId,
          resources = props.resources,
          optionsAuthorizeBy =getAuthorizeByParameters(resourceId,resources );
    //http://aws-uat:3001/user-management/resources/:resourceId/items
    const url = "/user-management/resources/" + resourceId + "/items";
    const [entityTypes, setEntityTypes] = useState([[],[]]);
    useEffect(()=>{
    	axios.get(url)
    	    .then(res => {
    		let  viewData = res.data;
    		setEntityTypes(viewData);
    	    }).catch(e =>{
    		console.log(e);
    	    });
    },[resourceId]);
    if(entityTypes.length > 2){
   
    return (
	<RuleSelectEntity
          setPermission = {props.setPermission}
	  setAuthorizedByParameter = {props.setAuthorizedByParameter}
          setParameterValue= {props.setParameterValue}
	  setType = {props.setType}
          defaultValueAuthorizedBy = {props.defaultValueAuthorizedBy}
          optionsAuthorizeBy= {props.optionsAuthorizeBy}
	  defaultValueAllowed={props.defaultValueAllowed}
	  defaultValueParameterValue={props.defaultValueParameterValue}
	  filterVisibleFunction = {props.filterVisibleFunction }
          filterButtonDisabled = { props.filterButtonDisabled}
	  resourceEntities = {entityTypes} />

    );}
};

export default SelectEntity;
