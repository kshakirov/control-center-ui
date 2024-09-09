import Autocomplete, {
    createClickableTagRenderer
} from '../../../../common/Autocomplete';

const tagRenderer = createClickableTagRenderer(option => `/converters/${option?.id || 'unknown'}`);

export default function Converters({
    id = 'unknown',
    loading = false,
    disabled = false,
    converterIds = [],
    converters = [],
    searchState = false,
    onChange = () => {}
}) {
    return <Autocomplete
        id={`converters-${id}`}
        multiple
        loading={loading}
        disabled={disabled}
        highlight={searchState}
        label="Converters"
        options={converters}
        value={converterIds}
        onChange={onChange}
        tagRenderer={tagRenderer} />;
};