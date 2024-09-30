import * as React from 'react';
import PimsAppBar from '.././PimsAppBar.js';
import Dashboard from '../views/home/Dashboard';

const MENU = [
	{
		name: 'Entities',
		url: "entities"
	},
	{
		name: 'Sync Module',
		url: "pipes"
	},
	'Products',
	'Users',
	'Systems'
];

const PimsHome = () => {
	return <div>
		<PimsAppBar menus={MENU} />
		<Dashboard />
	</div>;
};

export default PimsHome;
