import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import UserView from '../../../views/userManagement/user/User.js';
import PimsAppBar from '../../../views/common/appBar/AppBar';

import useDocumentTitle from '../../hooks/useDocumentTitle';

import {
    USER as MENU
} from '../../../navigation/menus';

const createProperties = (properties) => {
	if (properties) {
		if (!properties.hasOwnProperty('generate_password')) {
			properties.generate_password = false;
		}
		if (!properties.hasOwnProperty('must_change_password')) {
			properties.must_change_password = false;
		}
		if (!properties.hasOwnProperty('send_credentials')) {
			properties.send_credentials = false;
		}
		return properties;
	} else {
		return {
			generate_password: false,
			must_change_password: false,
			send_credentials: false
		};
	};
};

const User = () => {
	const id = (window.location.pathname.split('/')[2]);

	const [state, setState] = useState([[], []]);

	useEffect(() => {
		axios.get("/user-management/users/" + id)
			.then(res => {
				//let viewData = {user: res.data};
				let viewData = res.data;
				viewData.user.properties = createProperties(viewData.user.properties);
				setState(viewData);
			}).catch(e => console.log(e));
	}, [id]);

    useDocumentTitle(() => `User - ${state.user?.login || id}`, [state.user?.login, id]);

	return <div>
		<PimsAppBar menu={MENU} />
		<UserView viewData={state} breadcrumbs={["Users", id]} />
	</div>;
};

export default User;
