import * as React from 'react';
import PimsAppBar from '.././PimsAppBar.js';
import Dashboard from '../views/home/Dashboard';

const PimsHome = () => {
	return <div>
		<PimsAppBar menus={['Products', 'Users', 'Systems', { name: 'Sync Module', url: "converters" }]} />
		<Dashboard />
	</div>;
};

export default PimsHome;
