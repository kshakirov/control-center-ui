import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import RuleView from '../../views/rule/./Rule.js';
import PimsAppBar from '../.././PimsAppBar.js';

export function  getAttributesOptionsIfAvailable(ruleData) {
    let rule = ruleData.rule,
	filters = ruleData.filters;
    if(rule && rule.filters && rule.filters.length > 0 && rule.value && filters && filters.length > 0  && filters[0].attributeId   ){
	let url = filters[0].attributeId.values[0].endpoint;
	let property =  filters[0].attributeId.values[0].property;
	let value = rule.value;
	url = "/user-management" + url.replace("{" + property + "}", value).replace("/security", "");
	return url;
    }else{
	return false;
    }

}



const Rule = () => {
    let id = (window.location.pathname.split('/')[2]);
    const url = "/user-management/rules/"+ id;
    const [state, setState] = useState([[],[]]);
    const [attributesOptions, setAttributeOptions] = useState([[],[]]);
    useEffect(()=>{

	axios.get(url)
	    .then(res => {
		let ruleData = res.data;
		setState(ruleData);
		let attributesOptionsUrl = getAttributesOptionsIfAvailable(ruleData);
		if(attributesOptionsUrl){
		    return axios.get(attributesOptionsUrl)
			.then(r => {
			    setAttributeOptions(r.data);
			}).catch(e => console.log("Cannot get Attribute Options: " + e.message));
		}
	    }).catch(e => console.log(e));
    },[]);

    return (
        <div >
          <PimsAppBar menus = {['Users', 'Groups', 'Roles', 'Resources', "Operations", "Rules"]}/> 
	  <RuleView ruleData ={state}  breadcrumbs={["Rules", id]}/>
        </div>
    );

};

export default Rule;

