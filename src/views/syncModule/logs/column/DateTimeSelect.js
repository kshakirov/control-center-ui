import {
    useState,
    useCallback
} from 'react';

import {
    DateRangePicker
} from 'react-date-range';

import moment from 'moment';

import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css';

export default function DateTimeSelect({
    setSearchValueFunc = () => {},
    setOperatorFunc = () => {}
}) {
    const [selectionRange, setSelectionRange] = useState({
        startDate: new Date(),
        endDate: new Date(),
        key: 'selection'
    });

    const handleSelect = useCallback(ranges => {
        setSelectionRange({
            startDate: ranges.selection.startDate,
            endDate: ranges.selection.endDate,
            key: 'selection'
        });

        setSearchValueFunc({
            from: moment(ranges.selection.startDate).unix() * 1000,
            to: moment(ranges.selection.endDate).unix() * 1000
        });
        setOperatorFunc('range');
    }, [setSearchValueFunc, setOperatorFunc]);

    return <DateRangePicker
        ranges={[selectionRange]}
        onChange={handleSelect}
    />;
}