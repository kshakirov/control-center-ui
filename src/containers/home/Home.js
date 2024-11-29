import * as React from 'react';

import PimsAppBar from '../../views/common/AppBar';
import Dashboard from '../../views/home/Dashboard';

import MENUS from '../../navigation/menus';

const PimsHome = () => <div>
	<PimsAppBar menu={MENUS.HOME} />
	<Dashboard />
</div>;

export default PimsHome;
