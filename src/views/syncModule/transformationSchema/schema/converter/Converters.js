import {
    Link
} from 'react-router-dom';

import {
    Chip
} from '@mui/material';

import Autocomplete from '../../../../common/Autocomplete';

const tagRenderer = (
    tagProps = {},
    option = undefined,
    optionLabel = ''
) => {
    const {
        key,
        onDelete,
        ...otherTagProps
    } = tagProps;

    return <Chip
        color="primary"
        key={key}
        onDelete={event => {
            event.stopPropagation();
            event.preventDefault();
            onDelete && onDelete(event);
        }}
        {...otherTagProps}
        label={optionLabel}
        component={Link}
        to={`/converters/${option.id}`}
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