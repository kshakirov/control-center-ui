import {
    Link
} from 'react-router-dom';

import {
    Chip
} from '@mui/material';

import Autocomplete from '../../../../common/Autocomplete';

const tagRenderer = (
    state = {},
    props = {},
    optionId = undefined
) => {
    const {
        onDelete,
        ...otherProps
    } = props;

    return <Chip
        color="primary"
        onDelete={event => {
            event.stopPropagation();
            event.preventDefault();
            onDelete && onDelete(event);
        }}
        {...otherProps}
        label={state.labels.get(optionId)}
        component={Link}
        to={`/converters/${state.options.get(optionId)?.id || 'unknown'}`}
        clickable />;
};

export default function Converters({
    id = 'unknown',
    loading = false,
    disabled = false,
    converterIds = [],
    converters = [],
    onChange = () => {}
}) {
    return <Autocomplete
        id={`converters-${id}`}
        multiple
        loading={loading}
        disabled={disabled}
        label="Converters"
        options={converters}
        value={converterIds}
        onChange={onChange}
        tagRenderer={tagRenderer} />;
};