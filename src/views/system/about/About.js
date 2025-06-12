import {
	useMemo
} from 'react';

import DataList, {
	utils as dataListUtils
} from '../../container/DataList';

const createColumns = () => {
	return [
		{
			field: 'name',
			headerName: 'Component',
			minWidth: 150
		},
		{
			field: 'version',
			headerName: 'Version',
			width: 200
		},
		{
			type: dataListUtils.column.TYPES.DATE,
			field: 'timestamp',
			headerName: 'Build data',
			width: 200
		}
	];
};

export default function About({
	title = 'About',
    menu,
    loading = false,
    components = []
}) {
    const columns = useMemo(() => createColumns(), []);

    return <DataList
        title={title}
        menu={menu}
        loading={loading}
        columns={columns}
        rows={components} />;
};
