import {
    useState,
    useMemo,
    useCallback
} from 'react';

import {
    InputLabel,
    FormControl,
    Select,
    MenuItem
} from '@mui/material';

const TYPES = {
    STRING: {
        id: 'string',
        name: 'String'
    },
    NUMBER: {
        id: 'number',
        name: 'Number'
    }
}

const OPERATORS = {
    CONTAINS: {
        id: 'contains',
        name: 'Contains'
    },
    NOT_CONTAINS: {
        id: 'not_contains',
        name: 'Not Contains'
    },
    EQUALS: {
        id: 'equals',
        name: 'Equals'
    },
    NOT_EQUALS: {
        id: 'not_equals',
        name: 'Not Equals'
    },
    STARTS_WITH: {
        id: 'starts_with',
        name: 'Starts With'
    },
    NOT_STARTS_WITH: {
        id: 'not_starts_with',
        name: 'Not Starts With'
    },
    ENDS_WITH: {
        id: 'ends_with',
        name: 'Ends With'
    },
    NOT_ENDS_WITH: {
        id: 'not_ends_with',
        name: 'Not Ends With'
    }
};

const OPERATORS_BY_TYPE = {
    [TYPES.STRING.id]: [
        OPERATORS.CONTAINS, OPERATORS.EQUALS, OPERATORS.STARTS_WITH, OPERATORS.ENDS_WITH,
        OPERATORS.NOT_CONTAINS, OPERATORS.NOT_EQUALS, OPERATORS.NOT_STARTS_WITH, OPERATORS.NOT_ENDS_WITH,
    ],
    [TYPES.NUMBER.id]: [
        OPERATORS.EQUALS, OPERATORS.NOT_EQUALS
    ]
}

export {
    TYPES,
    OPERATORS,
    OPERATORS_BY_TYPE
};

export default function OperatorSelect({
    type = TYPES.STRING.id,
    operator = '',
    setOperatorFunc = () => {}
}) {
    const availableOperators = useMemo(() => OPERATORS_BY_TYPE[type] || [], [type]);
    const [localOperator, setLocalOperator] = useState(() => operator);

    const handleChange = useCallback(event => {
        setLocalOperator(event.target.value);
        setOperatorFunc(event.target.value);
    }, [setOperatorFunc]);

    return <FormControl fullWidth margin="dense">
        <InputLabel id="operator-select-label" size="small">Operator</InputLabel>
        <Select
            size="small"
            labelId="operator-select-label"
            label="Operator"
            value={localOperator}
            onChange={handleChange}
        >
            {availableOperators.map(availableOperator => <MenuItem
                key={availableOperator.id}
                value={availableOperator.id}
            >{availableOperator.name}</MenuItem>)}
        </Select>
    </FormControl>;
}