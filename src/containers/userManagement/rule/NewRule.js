import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import NewRuleView from '../../../views/userManagement/rule/NewRule.js';

import useDocumentTitle from '../../hooks/useDocumentTitle';

const addFilters = () => {
	return [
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
	const [state, setState] = useState([[], []]);

	useEffect(() => {
		axios.get(url)
			.then(res => {
				let viewData = res.data;
				viewData.rule.filters = addFilters();
				setState(viewData);
			}).catch(e => {
				console.log(e);
				setState(e);
			});
	}, []);

	useDocumentTitle('New rule');

	return (
		<NewRuleView ruleData={state} breadcrumbs={["Rules", "New"]} />
	);

};

export default NewRule;
