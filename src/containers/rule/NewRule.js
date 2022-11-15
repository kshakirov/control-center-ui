import  { useEffect } from "react";
import  {useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import * as React from 'react';
import axios from 'axios';
import NewRuleView from '../../views/rule/./NewRule.js';



const  addFilters=()=>{
    return  [
	{
	    parameterId: '',
	    parameterName: '',
	    value: '',
	    valueName: '',
	    action: ''
	    
	}
	    ];
}


const NewRule = () => {
    const url = "/user-management/rules/new";
    const [state, setState] = useState([[],[]]);
    useEffect(()=>{
	axios.get(url)
	    .then(res => {
		let  viewData = res.data;
		viewData.rule.filters = addFilters();
		setState(viewData);
	    }).catch(e =>{
		console.log(e);
		setState(e);
	    });
    },[]);
    return (
	<NewRuleView ruleData ={state} breadcrumbs={["Rules", "New"]}/>
    );

};

export default NewRule;
