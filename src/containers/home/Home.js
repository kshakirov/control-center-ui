import * as React from 'react';

import PimsAppBar from '../../PimsAppBar.js';
import Dashboard from '../../views/home/Dashboard';

import MENUS from '../../navigation/menus';

const MENU = Object.values(MENUS);

const PimsHome = () => <div>
	<PimsAppBar menus={MENU} />
	<Dashboard />
</div>;

export default PimsHome;
